import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface TechSubNavProps {
  active: 'overview' | 'packaging' | 'packaging-engineering' | 'distribution';
}

export const TechSubNav: React.FC<TechSubNavProps> = ({ active }) => {
  const tabs = [
    { id: 'overview' as const, label: 'Tech Overview', to: '/about/tech' },
    { id: 'packaging' as const, label: 'Packaging Innovation', to: '/about/tech/packaging' },
    { id: 'packaging-engineering' as const, label: 'Materials & Manufacturing', to: '/about/tech/packaging/engineering' },
    { id: 'distribution' as const, label: 'Distribution Architecture', to: '/about/tech/distribution' },
  ];

  const activeLabel =
    active === 'packaging'
      ? 'Packaging'
      : active === 'distribution'
      ? 'Distribution'
      : null;

  return (
    <div className="bg-gradient-to-r from-[#EEF7F2] via-[#F4F7FB] to-[#F5F0FA] border-b border-[#E3DCE8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Clean Editorial Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs font-sans text-[#6B5B66]">
          <Link to="/" className="hover:text-[#261E24] transition-colors whitespace-nowrap shrink-0">
            Home
          </Link>
          <ChevronRight size={13} className="text-[#A89AA4] shrink-0" aria-hidden="true" />
          <Link to="/about" className="hover:text-[#261E24] transition-colors whitespace-nowrap shrink-0">
            About
          </Link>
          <ChevronRight size={13} className="text-[#A89AA4] shrink-0" aria-hidden="true" />
          <Link
            to="/about/tech"
            className={`transition-colors whitespace-nowrap shrink-0 ${
              active === 'overview' ? 'text-[#261E24] font-semibold' : 'hover:text-[#261E24]'
            }`}
          >
            Tech
          </Link>
          {active === 'packaging-engineering' ? (
            <>
              <ChevronRight size={13} className="text-[#A89AA4] shrink-0" aria-hidden="true" />
              <Link
                to="/about/tech/packaging"
                className="hover:text-[#261E24] transition-colors whitespace-nowrap shrink-0"
              >
                Packaging
              </Link>
              <ChevronRight size={13} className="text-[#A89AA4] shrink-0" aria-hidden="true" />
              <span className="text-[#261E24] font-semibold whitespace-nowrap shrink-0">
                Materials &amp; Manufacturing
              </span>
            </>
          ) : (
            activeLabel && (
              <>
                <ChevronRight size={13} className="text-[#A89AA4] shrink-0" aria-hidden="true" />
                <span className="text-[#261E24] font-semibold whitespace-nowrap shrink-0">
                  {activeLabel}
                </span>
              </>
            )
          )}
        </nav>

        {/* Segmented Sub-Page Navigation */}
        <div className="flex items-center space-x-1 p-1 bg-white/75 border border-[#E5DCE8] rounded-lg overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = active === tab.id;
            return (
              <Link
                key={tab.id}
                to={tab.to}
                className={`px-3.5 py-1.5 text-xs font-sans font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#3A2B35] text-[#FDF7FA] shadow-2xs font-semibold'
                    : 'text-[#5C4D57] hover:text-[#261E24] hover:bg-[#FAF0F4]'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
