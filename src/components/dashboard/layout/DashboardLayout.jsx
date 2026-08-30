import React from 'react';
import Header from '../header/Header';
import MobileBottomNav from './MobileBottomNav';
import FloatingStoreLauncher from '../common/FloatingStoreLauncher';

/**
 * DashboardLayout Component
 * - Desktop: Top navbar with center floating pill tabs
 * - Mobile: Fixed bottom navigation bar for seamless touch navigation
 * - Global Moveable / Draggable Expandable Floating Store Launcher Widget
 * - Light theme (#F8FAFC) with deep navy & chalk accents
 */
export default function DashboardLayout({ 
  children, 
  activeTab = 'overview', 
  setActiveTab, 
  onNavigateToHome,
  onAddProduct,
  storeHandle = 'tobi'
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col selection:bg-[#FFFF99] selection:text-[#000066]">
      
      {/* Top Navbar Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNavigateToHome={onNavigateToHome}
        storeHandle={storeHandle}
      />

      {/* Main Content Canvas Area (Extra bottom padding on mobile for Bottom Nav) */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto pb-24 md:pb-8">
        {children}
      </main>

      {/* Moveable / Draggable Expandable Store Launcher Button */}
      <FloatingStoreLauncher
        storeHandle={storeHandle}
        onAddProduct={onAddProduct}
        onNavigateTab={setActiveTab}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

    </div>
  );
}
