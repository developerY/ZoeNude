import React, { useEffect, useId, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import {
  isTrackAlreadyEnglish,
  resolveCaptionModules,
  selectEnglishCaptionTrack,
  type YouTubeCaptionTrack,
  type YouTubeTranslationLanguage,
} from '../utils/youtubeCaptions';

interface MinimalYouTubePlayerProps {
  videoId: string;
  title: string;
  enableEnglishCaptions?: boolean;
  className?: string;
}

interface YTPlayerInstance {
  playVideo?: () => void;
  pauseVideo?: () => void;
  stopVideo?: () => void;
  seekTo?: (seconds: number, allowSeekAhead?: boolean) => void;
  unMute?: () => void;
  setVolume?: (volume: number) => void;
  loadModule?: (moduleName: string) => void;
  unloadModule?: (moduleName: string) => void;
  getOptions?: (moduleName?: string) => string[];
  getOption?: (moduleName: string, option: string) => unknown;
  setOption?: (moduleName: string, option: string, value: unknown) => void;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      host?: string;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { target: YTPlayerInstance; data: number }) => void;
        onApiChange?: (event: { target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace | null> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    const timeoutId = window.setTimeout(() => {
      resolve(window.YT?.Player ? window.YT : null);
    }, 6000);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      if (typeof previousCallback === 'function') {
        previousCallback();
      }
      resolve(window.YT?.Player ? window.YT : null);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        resolve(null);
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export const MinimalYouTubePlayer: React.FC<MinimalYouTubePlayerProps> = ({
  videoId,
  title,
  enableEnglishCaptions = true,
  className,
}) => {
  const reactId = useId().replace(/:/g, '');
  const iframeId = `minimal-yt-${reactId}`;

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const playerReadyRef = useRef(false);
  const iframeLoadedRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const revealTimeoutRef = useRef<number | null>(null);
  const captionRetryTimeoutsRef = useRef<number[]>([]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [posterUrl, setPosterUrl] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );

  useEffect(() => {
    setPosterUrl(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);
  }, [videoId]);

  const originParam =
    typeof window !== 'undefined' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';
  const captionParams = enableEnglishCaptions
    ? 'cc_load_policy=1&cc_lang_pref=en&hl=en'
    : 'cc_load_policy=0&hl=en';

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&autoplay=0&mute=0&playsinline=1&controls=0&disablekb=1&fs=0&modestbranding=1&rel=0&iv_load_policy=3&${captionParams}${originParam}`;

  const postCommand = (func: string, args: unknown[] = []) => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*'
      );
    }
  };

  const clearRevealTimeout = () => {
    if (revealTimeoutRef.current !== null) {
      window.clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }
  };

  const clearCaptionRetries = () => {
    for (const id of captionRetryTimeoutsRef.current) {
      window.clearTimeout(id);
    }
    captionRetryTimeoutsRef.current = [];
  };

  const scheduleRevealFallback = () => {
    clearRevealTimeout();
    revealTimeoutRef.current = window.setTimeout(() => {
      setIsVideoVisible(true);
    }, 550);
  };

  const applyCaptionPreference = (playerOverride?: YTPlayerInstance | null): boolean => {
    const player = playerOverride ?? playerRef.current;

    if (!enableEnglishCaptions) {
      if (player) {
        try {
          player.unloadModule?.('captions');
          player.setOption?.('captions', 'track', {});
        } catch {
          // Ignore YouTube module errors
        }
      } else {
        postCommand('unloadModule', ['captions']);
        postCommand('setOption', ['captions', 'track', {}]);
      }
      return true;
    }

    if (player && playerReadyRef.current) {
      try {
        const availableModules = player.getOptions?.();
        const captionModules = resolveCaptionModules(availableModules);
        let englishConfirmed = false;

        for (const mod of captionModules) {
          player.loadModule?.(mod);

          const currentTrack = player.getOption?.(mod, 'track') as
            | YouTubeCaptionTrack
            | undefined;
          if (isTrackAlreadyEnglish(currentTrack)) {
            englishConfirmed = true;
            continue;
          }

          const tracklist = player.getOption?.(mod, 'tracklist') as
            | YouTubeCaptionTrack[]
            | undefined;
          const translationLanguages = player.getOption?.(mod, 'translationLanguages') as
            | YouTubeTranslationLanguage[]
            | undefined;

          const targetTrack = selectEnglishCaptionTrack(
            tracklist,
            translationLanguages,
            currentTrack
          );
          player.setOption?.(mod, 'track', targetTrack);

          const updatedTrack = player.getOption?.(mod, 'track') as
            | YouTubeCaptionTrack
            | undefined;
          if (isTrackAlreadyEnglish(updatedTrack)) {
            englishConfirmed = true;
          }
        }

        return englishConfirmed;
      } catch {
        // Fall through to postMessage fallback
      }
    }

    postCommand('loadModule', ['captions']);
    postCommand('setOption', [
      'captions',
      'track',
      {
        languageCode: 'en',
        translationLanguage: { languageCode: 'en', languageName: 'English' },
      },
    ]);
    return false;
  };

  const scheduleCaptionSyncRetries = (playerOverride?: YTPlayerInstance | null) => {
    clearCaptionRetries();
    if (!enableEnglishCaptions) {
      return;
    }

    const delays = [350, 950, 2000, 3500];
    for (const delay of delays) {
      const id = window.setTimeout(() => {
        if (applyCaptionPreference(playerOverride)) {
          clearCaptionRetries();
        }
      }, delay);
      captionRetryTimeoutsRef.current.push(id);
    }
  };

  const handleStateUpdate = (state: number, player?: YTPlayerInstance | null) => {
    if (state === 1) {
      clearRevealTimeout();
      setIsPlaying(true);
      setIsVideoVisible(true);
      if (!applyCaptionPreference(player)) {
        scheduleCaptionSyncRetries(player);
      }
    } else if (state === 3) {
      applyCaptionPreference(player);
    } else if (state === 0 || state === 2 || state === 5) {
      clearRevealTimeout();
      clearCaptionRetries();
      setIsPlaying(false);
      setIsVideoVisible(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    loadYouTubeIframeApi().then((YT) => {
      if (cancelled || !YT?.Player || !iframeRef.current) {
        return;
      }

      try {
        playerRef.current = new YT.Player(iframeRef.current, {
          host: 'https://www.youtube-nocookie.com',
          events: {
            onReady: ({ target }) => {
              if (cancelled) return;
              playerRef.current = target;
              playerReadyRef.current = true;
              applyCaptionPreference(target);
              target.unMute?.();
              target.setVolume?.(100);

              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                target.playVideo?.();
                scheduleRevealFallback();
                scheduleCaptionSyncRetries(target);
              }
            },
            onApiChange: ({ target }) => {
              if (cancelled) return;
              playerRef.current = target;
              applyCaptionPreference(target);
            },
            onStateChange: ({ target, data }) => {
              if (cancelled) return;
              playerRef.current = target;
              handleStateUpdate(data, target);
            },
          },
        });
      } catch {
        // Fallback postMessage transport remains active
      }
    });

    const handleMessage = (e: MessageEvent) => {
      if (!iframeRef.current || e.source !== iframeRef.current.contentWindow) {
        return;
      }
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (data?.event === 'infoDelivery' && data.info) {
          if (typeof data.info.playerState === 'number') {
            handleStateUpdate(data.info.playerState, playerRef.current);
          }
        }
      } catch {
        // Ignore non-JSON postMessage payloads
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      cancelled = true;
      clearRevealTimeout();
      clearCaptionRetries();
      window.removeEventListener('message', handleMessage);
      playerReadyRef.current = false;
      playerRef.current = null;
    };
  }, [enableEnglishCaptions, videoId]);

  const handleIframeLoad = () => {
    iframeLoadedRef.current = true;
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'listening' }),
        '*'
      );
      applyCaptionPreference();
      postCommand('unMute');
      postCommand('setVolume', [100]);

      if (pendingPlayRef.current) {
        pendingPlayRef.current = false;
        if (playerRef.current && playerReadyRef.current) {
          playerRef.current.playVideo?.();
        } else {
          postCommand('playVideo');
        }
        scheduleRevealFallback();
        scheduleCaptionSyncRetries();
      }
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
    if (playerRef.current && playerReadyRef.current) {
      applyCaptionPreference(playerRef.current);
      playerRef.current.unMute?.();
      playerRef.current.setVolume?.(100);
      playerRef.current.playVideo?.();
      scheduleRevealFallback();
      scheduleCaptionSyncRetries(playerRef.current);
    } else if (iframeLoadedRef.current) {
      applyCaptionPreference();
      postCommand('unMute');
      postCommand('setVolume', [100]);
      postCommand('playVideo');
      scheduleRevealFallback();
      scheduleCaptionSyncRetries();
    } else {
      pendingPlayRef.current = true;
    }
  };

  const handleStop = () => {
    pendingPlayRef.current = false;
    clearRevealTimeout();
    clearCaptionRetries();
    if (playerRef.current && playerReadyRef.current) {
      playerRef.current.stopVideo?.();
      playerRef.current.seekTo?.(0, true);
      playerRef.current.pauseVideo?.();
    } else {
      postCommand('stopVideo');
      postCommand('seekTo', [0, true]);
      postCommand('pauseVideo');
    }
    setIsPlaying(false);
    setIsVideoVisible(false);
  };

  const handleToggle = () => {
    if (isPlaying) {
      handleStop();
    } else {
      handlePlay();
    }
  };

  return (
    <div
      className={
        className ??
        'relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1E191C] border border-[#E5D8E5] shadow-sm'
      }
    >
      <iframe
        id={iframeId}
        ref={iframeRef}
        src={embedUrl}
        title={title}
        className="absolute inset-0 w-full h-full border-0 pointer-events-none select-none"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={handleIframeLoad}
      />

      {/* Clean cover frame hides all YouTube UI chrome when stopped */}
      <img
        src={posterUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => {
          const fallback = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
          if (posterUrl !== fallback) {
            setPosterUrl(fallback);
          }
        }}
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-10 transition-opacity duration-300 ${
          isVideoVisible ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Single Minimal Play / Stop Control */}
      <div className="absolute bottom-3.5 left-3.5 z-20">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? 'Stop video' : 'Play video'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#261E24]/82 hover:bg-[#3A2B35] text-[#FDF7FA] text-xs font-sans font-semibold tracking-wider uppercase backdrop-blur-md border border-white/20 shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          {isPlaying ? (
            <>
              <Square size={11} className="fill-current" aria-hidden="true" />
              <span>Stop</span>
            </>
          ) : (
            <>
              <Play size={12} className="fill-current ml-0.5" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
