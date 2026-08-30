import React, { useState } from 'react';
import DashboardLayout from '../components/dashboard/layout/DashboardLayout';
import OverviewView from '../components/dashboard/overview/OverviewView';
import ProductsView from '../components/dashboard/products/ProductsView';
import StorefrontView from '../components/dashboard/storefront/StorefrontView';
import PayoutsView from '../components/dashboard/payouts/PayoutsView';
import SettingsView from '../components/dashboard/settings/SettingsView';
import ProfileView from '../components/dashboard/profile/ProfileView';
import AddProductModal from '../components/dashboard/products/AddProductModal';

/**
 * DashboardPage Container
 * - Coordinates tabs and modals across the dashboard
 */
export default function DashboardPage({ onNavigateToHome }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [currency, setCurrency] = useState('NGN');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <DashboardLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onNavigateToHome={onNavigateToHome}
      onAddProduct={() => setIsAddModalOpen(true)}
      currency={currency}
      setCurrency={setCurrency}
      storeHandle="tobi"
    >
      {activeTab === 'overview' && (
        <OverviewView
          onAddProduct={() => setIsAddModalOpen(true)}
          onNavigateTab={(tab) => setActiveTab(tab)}
          currency={currency}
        />
      )}

      {activeTab === 'products' && <ProductsView />}

      {activeTab === 'storefront' && <StorefrontView />}

      {activeTab === 'payouts' && <PayoutsView />}

      {activeTab === 'calendar' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4">
          <h3 className="text-xl font-bold text-[#000066]">1-on-1 Coaching Calendar</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Synced directly with Google Calendar. 2 upcoming sessions scheduled for this week.
          </p>
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4">
          <h3 className="text-xl font-bold text-[#000066]">Customers & CRM</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Export customer emails, send broadcast updates, and manage VIP Telegram invites.
          </p>
        </div>
      )}

      {activeTab === 'settings' && <SettingsView />}
      {activeTab === 'profile' && <ProfileView onNavigateToStorefront={() => setActiveTab('storefront')} />}

      {/* Global Add Product Modal */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSaveProduct={(prod) => {
          console.log('Saved product:', prod);
          setIsAddModalOpen(false);
          setActiveTab('products');
        }}
      />
    </DashboardLayout>
  );
}
