import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  title = 'Page not found',
  description = 'The atelier destination you requested may have moved or does not exist.',
}) => {
  return (
    <div className="bg-[#FCF9F3] min-h-[72vh] flex items-center justify-center px-4 py-20 text-[#2B211E]">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#85513f]">
            404 · ZOE Atelier Directory
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight">
            {title}
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#5C4D47] font-light max-w-lg mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left pt-2">
          {[
            {
              title: 'Atelier Home',
              desc: 'Return to the ZOE Nude flagship experience',
              to: '/',
            },
            {
              title: 'Shop Formulations',
              desc: 'Explore Complexion Veil, Lip Cashmere & essentials',
              to: '/shop',
            },
            {
              title: 'Complexion Studio',
              desc: '24 living shades, undertone matrix & transformations',
              to: '/studio',
            },
            {
              title: 'The ZOE Editorial',
              desc: 'Articles, 12 Beauty Rules, INCI Codex & Science Blog',
              to: '/editorial',
            },
          ].map((dest) => (
            <Link
              key={dest.to}
              to={dest.to}
              className="p-5 rounded-2xl bg-white border border-[#E8DDD2] hover:border-[#85513f] transition-colors group flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="font-serif text-lg text-[#2B211E] group-hover:text-[#85513f]">
                  {dest.title}
                </div>
                <p className="font-sans text-xs text-[#6E625D]">{dest.desc}</p>
              </div>
              <ArrowRight
                size={15}
                className="text-[#85513f] shrink-0 group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
