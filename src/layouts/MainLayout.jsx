import React from 'react';
import { NavLink } from 'react-router-dom';
import { Map, GitCompare, Navigation, History, UserCog } from 'lucide-react';
import Navbar from '../components/navigation/Navbar.jsx';
import Sidebar from '../components/navigation/Sidebar.jsx';

const MOBILE_TABS = [
  { to: '/planner', label: 'Planner', icon: Map },
  { to: '/routes', label: 'Routes', icon: GitCompare },
  { to: '/live', label: 'Live', icon: Navigation },
  { to: '/history', label: 'History', icon: History },
  { to: '/profile', label: 'Profile', icon: UserCog },
];

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar isLanding={false} />

      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <main className="flex-1 min-w-0 pb-16 lg:pb-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">{children}</div>
        </main>
      </div>

      {/* Compact bottom navigation bar for mobile/tablet (< 15% viewport height) */}
      <nav
        aria-label="Mobile workspace navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-sm"
      >
        <div className="grid grid-cols-5 h-14">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    isActive ? 'text-slate-900 font-semibold' : 'text-slate-500'
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
