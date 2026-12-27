import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Breadcrumbs, BreadcrumbItem } from './Breadcrumbs';
import { SectionNavItem } from '../../utils/navigation';

interface SectionSubNavProps {
  breadcrumbs: BreadcrumbItem[];
  items: SectionNavItem[];
  ariaLabel: string;
  rightSlot?: React.ReactNode;
}

export const SectionSubNav: React.FC<SectionSubNavProps> = ({
  breadcrumbs,
  items,
  ariaLabel,
  rightSlot,
}) => {
  const { pathname } = useLocation();

  return (
    <div className="bg-gradient-to-r from-[#FAF0F4] via-[#F9F5FB] to-[#F1F8F3] border-b border-[#E7DAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <Breadcrumbs items={breadcrumbs} />

          <div className="flex items-center justify-between lg:justify-end gap-4 min-w-0">
            <nav
              aria-label={ariaLabel}
              className="flex items-center gap-1 overflow-x-auto pb-0.5 -mb-0.5 scrollbar-none"
            >
              {items.map((item) => {
                const matchesPrefix =
                  !!item.activePrefix && pathname.startsWith(item.activePrefix);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => {
                      const active = isActive || matchesPrefix;
                      return `px-3 py-1.5 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#3A2B35] text-[#FDF7FA] font-medium'
                          : 'text-[#564A52] hover:text-[#261E24] hover:bg-white/80'
                      }`;
                    }}
                  >
                    {({ isActive }) => {
                      const active = isActive || matchesPrefix;
                      return (
                        <>
                          <span>{item.label}</span>
                          {item.meta && (
                            <span
                              className={`font-mono text-[10px] tabular-nums ${
                                active ? 'text-[#EBBBC9]' : 'text-[#84747E]'
                              }`}
                            >
                              {item.meta}
                            </span>
                          )}
                        </>
                      );
                    }}
                  </NavLink>
                );
              })}
            </nav>
            {rightSlot}
          </div>
        </div>
      </div>
    </div>
  );
};
