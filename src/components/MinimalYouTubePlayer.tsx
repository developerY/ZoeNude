import React, { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';

interface MinimalYouTubePlayerProps {
  videoId: string;
  title: string;
  enableEnglishCaptions?: boolean;
  className?: string;
}

export const MinimalYouTubePlayer: React.FC<MinimalYouTubePlayerProps> = ({
  videoId,
  title,
  enableEnglishCaptions = true,
  className,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const iframeLoadedRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const revealTimeoutRef = useRef<number | null>(null);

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

  const scheduleRevealFallback = () => {
    clearRevealTimeout();
    revealTimeoutRef.current = window.setTimeout(() => {
      setIsVideoVisible(true);
    }, 550);
  };

  const applyCaptionPreference = () => {
    if (enableEnglishCaptions) {
      postCommand('loadModule', ['captions']);
      postCommand('setOption', ['captions', 'track', { languageCode: 'en' }]);
      postCommand('setOption', ['cc', 'track', { languageCode: 'en' }]);
    } else {
      postCommand('unloadModule', ['captions']);
      postCommand('setOption', ['captions', 'track', {}]);
    }
  };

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
        postCommand('playVideo');
        scheduleRevealFallback();
      }
    }
  };

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!iframeRef.current || e.source !== iframeRef.current.contentWindow) {
        return;
      }
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (data?.event === 'infoDelivery' && data.info) {
          if (typeof data.info.playerState === 'number') {
            if (data.info.playerState === 1) {
              clearRevealTimeout();
              setIsPlaying(true);
              setIsVideoVisible(true);
              applyCaptionPreference();
            } else if (
              data.info.playerState === 0 ||
              data.info.playerState === 2 ||
              data.info.playerState === 5
            ) {
              clearRevealTimeout();
              setIsPlaying(false);
              setIsVideoVisible(false);
            }
          }
        }
      } catch {
        // Ignore non-JSON postMessage payloads
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      clearRevealTimeout();
      window.removeEventListener('message', handleMessage);
    };
  }, [enableEnglishCaptions]);

  const handlePlay = () => {
    setIsPlaying(true);
    if (iframeLoadedRef.current) {
      applyCaptionPreference();
      postCommand('unMute');
      postCommand('setVolume', [100]);
      postCommand('playVideo');
      scheduleRevealFallback();
    } else {
      pendingPlayRef.current = true;
    }
  };

  const handleStop = () => {
    pendingPlayRef.current = false;
    clearRevealTimeout();
    postCommand('stopVideo');
    postCommand('seekTo', [0, true]);
    postCommand('pauseVideo');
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
