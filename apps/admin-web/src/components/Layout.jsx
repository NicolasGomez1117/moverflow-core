import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { TruckIcon, HomeIcon, ClipboardDocumentListIcon, CalendarIcon, ArchiveBoxIcon, Cog6ToothIcon, MapIcon, ChartBarIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import UTruckingLogoInverted from './UTruckingLogoInverted';
import { useAuth } from '../contexts/AuthContext';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Appliance Management', href: '/appliances', icon: TruckIcon },
    { name: 'Claims & Lost Items', href: '/claims', icon: ClipboardDocumentListIcon },
    { name: 'Warehouse Zones', href: '/warehouse', icon: ArchiveBoxIcon },
    { name: 'Shift Planner', href: '/shift-planner', icon: CalendarIcon },
    { name: 'Warehouse Layout Editor', href: '/layout-editor', icon: MapIcon },
    { name: 'Analytics & Reporting', href: '/analytics', icon: ChartBarIcon },
    { name: 'Logo Showcase', href: '/logo', icon: TruckIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile menu */}
      <div className="lg:hidden">
        <div className="fixed inset-0 flex z-40">
          <div
            className={`fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity ease-in-out duration-300 ${
              isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          <div
            className={`relative flex-1 flex flex-col max-w-xs w-full bg-blue-800 transition ease-in-out duration-300 transform ${
              isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="sr-only">Close sidebar</span>
                <svg
                  className="h-6 w-6 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 px-4 flex items-center">
                <div className="w-14 h-14 mr-2">
                  <UTruckingLogoInverted />
                </div>
                <span className="text-white font-bold text-xl">UTrucking</span>
              </div>
              <nav className="mt-5 px-2 space-y-1">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `group flex items-center px-2 py-2 text-base font-medium rounded-md ${
                        isActive
                          ? 'bg-blue-900 text-white'
                          : 'text-blue-100 hover:bg-blue-700'
                      }`
                    }
                  >
                    <item.icon
                      className="mr-4 h-6 w-6 text-blue-300"
                      aria-hidden="true"
                    />
                    {item.name}
                  </NavLink>
                ))}
              </nav>
            </div>
            <div className="flex-shrink-0 flex flex-col border-t border-blue-900 p-4 space-y-4">
              <div className="flex items-center">
                <div>
                  <Cog6ToothIcon className="h-6 w-6 text-blue-300" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-base font-medium text-white">Settings</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center w-full px-2 py-2 text-base font-medium rounded-md text-blue-100 hover:bg-blue-700"
              >
                <ArrowRightOnRectangleIcon className="mr-4 h-6 w-6 text-blue-300" aria-hidden="true" />
                Sign Out
              </button>

              {user && (
                <div className="pt-2 border-t border-blue-900">
                  <p className="text-sm text-blue-300">Signed in as:</p>
                  <p className="text-sm font-medium text-white truncate">
                    {user.email || 'Admin User'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Static sidebar for desktop */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 bg-blue-800">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 px-4 flex items-center">
              <div className="w-14 h-14 mr-2">
                <UTruckingLogoInverted />
              </div>
              <span className="text-white font-bold text-xl">UTrucking</span>
            </div>
            <nav className="mt-5 flex-1 px-2 space-y-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                      isActive
                        ? 'bg-blue-900 text-white'
                        : 'text-blue-100 hover:bg-blue-700'
                    }`
                  }
                >
                  <item.icon
                    className="mr-3 h-6 w-6 text-blue-300"
                    aria-hidden="true"
                  />
                  {item.name}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex-shrink-0 flex flex-col border-t border-blue-900 p-4 space-y-4">
            <div className="flex items-center">
              <div>
                <Cog6ToothIcon className="h-6 w-6 text-blue-300" aria-hidden="true" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-white">Settings</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center w-full px-2 py-2 text-sm font-medium rounded-md text-blue-100 hover:bg-blue-700"
            >
              <ArrowRightOnRectangleIcon className="mr-3 h-6 w-6 text-blue-300" aria-hidden="true" />
              Sign Out
            </button>

            {user && (
              <div className="pt-2 border-t border-blue-900">
                <p className="text-xs text-blue-300">Signed in as:</p>
                <p className="text-sm font-medium text-white truncate">
                  {user.email || 'Admin User'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        <div className="sticky top-0 z-10 lg:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-gray-100">
          <button
            type="button"
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
        <main className="flex-1 pb-8">
          <div className="px-4 sm:px-6 lg:px-8 pt-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
