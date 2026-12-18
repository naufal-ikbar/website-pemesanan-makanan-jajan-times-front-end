import { useState } from 'react';

export default function Sidebar({
  activeMenu,
  setActiveMenu,
  onLogout,
  adminName = 'Nurul Azkia',
  role = 'Admin',
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(
    ['products', 'stocks', 'categories'].includes(activeMenu),
  );
  const isAdmin = role === 'Admin Toko';
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      id: 'pos',
      label: 'Kasir (Catat Order)',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      id: 'active_orders',
      label: 'Order Aktif',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 'completed_orders',
      label: 'Order Selesai',
      badge: 'Selesai',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 'products',
      label: 'Kelola Menu Produk',
      children: [
        { id: 'products', label: 'Produk' },
        ...(isAdmin
          ? [
              { id: 'stocks', label: 'Stok' },
              { id: 'categories', label: 'Kategori' },
            ]
          : []),
      ],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-full shrink-0 border-b border-gray-200 bg-white shadow-sm md:flex md:min-h-screen md:w-64 md:flex-col md:justify-between md:border-b-0 md:border-r">
      <div className="flex items-center justify-between border-b border-gray-100 bg-[#FAF8F5] p-4 md:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B1B1E] text-xl font-black text-[#FBBF24] shadow-md">
            JT
          </div>
          <div>
            <h2 className="text-lg font-black leading-tight text-gray-900">
              JAJAN <span className="text-[#9B1B1E]">TIMES</span>
            </h2>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Admin Panel
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="admin-sidebar-menu"
          aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          className="rounded-lg p-2 text-gray-600 hover:bg-white md:hidden"
        >
          {isMobileMenuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      <div
        id="admin-sidebar-menu"
        className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:flex md:flex-1 md:flex-col`}
      >
        <div className="md:flex-1">
          <div className="flex items-center gap-3 border-b border-gray-100 bg-red-50/50 px-6 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9B1B1E] text-sm font-bold text-white">
              {adminName.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="truncate text-sm font-bold text-gray-800">{adminName}</p>
              <span className="inline-block rounded-md bg-[#9B1B1E] px-2 py-0.5 text-[10px] font-semibold text-white">
                {role}
              </span>
            </div>
          </div>

          <nav className="space-y-1.5 p-4">
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
              Menu Utama
            </p>

            {menuItems.map((item) => {
              const isProductGroup = Boolean(item.children);
              const isActive = isProductGroup
                ? item.children.some((child) => child.id === activeMenu)
                : activeMenu === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (isProductGroup) {
                        setIsProductMenuOpen((isOpen) => !isOpen);
                        return;
                      }
                      setActiveMenu(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    aria-expanded={isProductGroup ? isProductMenuOpen : undefined}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-150 ${
                      isActive
                        ? 'bg-[#9B1B1E] text-white shadow-md shadow-red-900/20'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={isActive ? 'text-[#FBBF24]' : 'text-gray-400'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>

                    {item.badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isActive ? 'bg-[#FBBF24] text-[#9B1B1E]' : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {isProductGroup && (
                      <svg
                        className={`h-4 w-4 transition-transform ${isProductMenuOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9 6 6 6-6" />
                      </svg>
                    )}
                  </button>
                  {isProductGroup && isProductMenuOpen && (
                    <div className="ml-5 mt-1 space-y-1 border-l border-gray-200 pl-4">
                      {item.children.map((child) => {
                        const isChildActive = activeMenu === child.id;
                        return (
                          <button
                            key={child.id}
                            type="button"
                            onClick={() => {
                              setActiveMenu(child.id);
                              setIsProductMenuOpen(true);
                              setIsMobileMenuOpen(false);
                            }}
                            aria-current={isChildActive ? 'page' : undefined}
                            className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
                              isChildActive
                                ? 'bg-red-50 text-[#9B1B1E]'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                          >
                            {child.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-gray-100 p-4">
          <button
            type="button"
            onClick={() => onLogout()}
            className="group flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold text-red-600 transition duration-150 hover:bg-red-50 hover:text-red-700"
          >
            <svg
              className="h-5 w-5 text-red-500 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Keluar (Logout)</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
