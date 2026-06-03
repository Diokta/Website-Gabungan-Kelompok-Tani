"use client";

import React, { useState } from 'react';
import SuperSidebar from '@/components/admin/SuperSidebar';
import { User, Bell, Menu } from 'lucide-react';

export default function SuperLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-bg-light relative">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Hidden on small screens, shown on md and above */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
         <SuperSidebar />
      </div>

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Admin Header */}
        <header className="bg-white border-b border-border-color h-16 flex items-center justify-between px-4 sm:px-6 shadow-sm">
           <div className="flex items-center gap-3">
              <button
                className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                onClick={() => setSidebarOpen(true)}
              >
                 <Menu size={24} />
              </button>
              <div className="font-bold text-primary md:hidden hidden sm:block">Super Admin</div>
              <div className="hidden md:block font-semibold text-text-dark">Gapoktan Pusat Dashboard</div>
           </div>

           <div className="flex items-center gap-4">
              <button className="text-gray-500 hover:text-accent relative">
                 <Bell size={20} />
                 <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">5</span>
              </button>
              <div className="flex items-center gap-2 cursor-pointer">
                 <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center">
                    <User size={16} />
                 </div>
                 <span className="text-sm font-medium hidden sm:block">Admin Pusat</span>
              </div>
           </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-bg-light p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
