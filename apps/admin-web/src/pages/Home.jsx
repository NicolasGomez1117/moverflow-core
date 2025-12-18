import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TruckIcon, ClipboardDocumentListIcon, CalendarIcon, ArchiveBoxIcon } from '@heroicons/react/24/outline';

const Home = () => {
  const [stats, setStats] = useState({
    appliances: 0,
    claims: 0,
    deliveries: 0,
    zones: 0,
  });

  useEffect(() => {
    // In a real app, this would fetch actual data from Supabase
    // For now, we'll simulate loading and set some example stats
    const fetchStats = async () => {
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        // Example stats - in a real app, these would come from Supabase
        setStats({
          appliances: 128,
          claims: 12,
          deliveries: 45,
          zones: 8,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  const modules = [
    {
      name: 'Appliance Management',
      description: 'Track and manage rented appliances and customer information',
      icon: TruckIcon,
      href: '/appliances',
      color: 'bg-blue-500',
    },
    {
      name: 'Claims & Lost Items',
      description: 'Process customer claims and track lost items',
      icon: ClipboardDocumentListIcon,
      href: '/claims',
      color: 'bg-indigo-500',
    },
    {
      name: 'Delivery Scheduler',
      description: 'Schedule and manage appliance deliveries',
      icon: CalendarIcon,
      href: '/delivery',
      color: 'bg-purple-500',
    },
    {
      name: 'Warehouse Zones',
      description: 'Track inventory across warehouse zones',
      icon: ArchiveBoxIcon,
      href: '/warehouse',
      color: 'bg-pink-500',
    },
  ];

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        
        {/* Stats */}
        <div className="mt-6">
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Total Appliances</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.appliances}</dd>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Active Claims</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.claims}</dd>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Pending Deliveries</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.deliveries}</dd>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Warehouse Zones</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.zones}</dd>
              </div>
            </div>
          </dl>
        </div>
        
        {/* Modules */}
        <div className="mt-8">
          <h2 className="text-lg font-medium text-gray-900">Modules</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((module) => (
              <Link
                key={module.name}
                to={module.href}
                className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-300"
              >
                <div className="px-4 py-5 sm:p-6">
                  <div className={`inline-flex items-center justify-center rounded-md p-3 ${module.color}`}>
                    <module.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-medium text-gray-900">{module.name}</h3>
                    <p className="mt-2 text-sm text-gray-500">{module.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="mt-8">
          <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
          <div className="mt-4 bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              <li>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-blue-600 truncate">New appliance delivery</p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Completed
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        Fridge - F12345
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <p>
                        Today at 2:30 PM
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-blue-600 truncate">New claim filed</p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        Pending
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        Claim #C-2023-089
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <p>
                        Yesterday at 10:15 AM
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-blue-600 truncate">Warehouse zone updated</p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        Info
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        Zone B - Capacity increased
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <p>
                        2 days ago
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
