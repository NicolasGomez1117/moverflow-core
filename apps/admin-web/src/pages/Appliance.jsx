import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

const Appliance = () => {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    applianceType: '',
    status: '',
    search: '',
  });
  const [showDetails, setShowDetails] = useState(null);

  const applianceTypes = ['fridge', 'microwave', 'combo', 'safes'];
  const statuses = ['delivered', 'canceled', 'moved-in-early'];

  useEffect(() => {
    // In a real app, this would fetch actual data from Supabase
    // For now, we'll simulate loading and set some example appliances
    const fetchAppliances = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        // Example appliances - in a real app, these would come from Supabase
        setAppliances([
          {
            id: 1,
            customerName: 'John Smith',
            customerEmail: 'john.smith@example.com',
            customerPhone: '555-123-4567',
            applianceType: 'fridge',
            applianceId: 'F12345',
            status: 'delivered',
            deliveryDate: '2023-08-15',
            dorm: 'Eliot B',
            room: '203',
            specialInstructions: 'Please deliver after 2pm',
          },
          {
            id: 2,
            customerName: 'Jane Doe',
            customerEmail: 'jane.doe@example.com',
            customerPhone: '555-987-6543',
            applianceType: 'microwave',
            applianceId: 'M67890',
            status: 'delivered',
            deliveryDate: '2023-08-14',
            dorm: 'Koenig',
            room: '105',
            specialInstructions: '',
          },
          {
            id: 3,
            customerName: 'Bob Johnson',
            customerEmail: 'bob.johnson@example.com',
            customerPhone: '555-555-5555',
            applianceType: 'combo',
            applianceId: 'C13579',
            status: 'canceled',
            deliveryDate: null,
            dorm: 'Delaney',
            room: '310',
            specialInstructions: 'Canceled due to room change',
          },
          {
            id: 4,
            customerName: 'Alice Williams',
            customerEmail: 'alice.williams@example.com',
            customerPhone: '555-246-8101',
            applianceType: 'fridge',
            applianceId: 'F24680',
            status: 'moved-in-early',
            deliveryDate: '2023-08-10',
            dorm: 'North',
            room: '422',
            specialInstructions: 'Student arrived early for orientation',
          },
          {
            id: 5,
            customerName: 'Charlie Brown',
            customerEmail: 'charlie.brown@example.com',
            customerPhone: '555-369-1470',
            applianceType: 'safes',
            applianceId: 'S97531',
            status: 'delivered',
            deliveryDate: '2023-08-12',
            dorm: 'South',
            room: '115',
            specialInstructions: '',
          },
        ]);
      } catch (error) {
        console.error('Error fetching appliances:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppliances();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleExportCSV = () => {
    // In a real app, this would generate a CSV file for download
    alert('CSV export functionality would be implemented here');
  };

  const filteredAppliances = appliances.filter((appliance) => {
    if (
      filters.search &&
      !appliance.customerName.toLowerCase().includes(filters.search.toLowerCase()) &&
      !appliance.applianceId.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.applianceType && appliance.applianceType !== filters.applianceType) return false;
    if (filters.status && appliance.status !== filters.status) return false;
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'canceled':
        return 'bg-red-100 text-red-800';
      case 'moved-in-early':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getApplianceTypeColor = (type) => {
    switch (type) {
      case 'fridge':
        return 'bg-blue-100 text-blue-800';
      case 'microwave':
        return 'bg-purple-100 text-purple-800';
      case 'combo':
        return 'bg-green-100 text-green-800';
      case 'safes':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Appliance Management</h1>
          <p className="mt-2 text-sm text-gray-700">
            Track rented appliances and manage customer information
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Export CSV
          </button>
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add Appliance
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-4 sm:mt-6 bg-white p-4 shadow rounded-lg">
        <div className="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-3">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
              Search
            </label>
            <div className="mt-1">
              <input
                type="text"
                name="search"
                id="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Name or Appliance ID"
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              />
            </div>
          </div>

          <div>
            <label htmlFor="applianceType" className="block text-sm font-medium text-gray-700">
              Appliance Type
            </label>
            <div className="mt-1">
              <select
                id="applianceType"
                name="applianceType"
                value={filters.applianceType}
                onChange={handleFilterChange}
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              >
                <option value="">All Types</option>
                {applianceTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <div className="mt-1">
              <select
                id="status"
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              >
                <option value="">All Statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Appliances List */}
      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                    >
                      Customer
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Appliance
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Dorm/Room
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Delivery Date
                    </th>
                    <th
                      scope="col"
                      className="relative py-3.5 pl-3 pr-4 sm:pr-6"
                    >
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={i}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                          <div className="animate-pulse h-4 bg-gray-200 rounded w-3/4"></div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <div className="animate-pulse h-4 bg-gray-200 rounded w-1/4"></div>
                        </td>
                      </tr>
                    ))
                  ) : filteredAppliances.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center"
                      >
                        No appliances found
                      </td>
                    </tr>
                  ) : (
                    filteredAppliances.map((appliance) => (
                      <tr key={appliance.id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                          <div className="flex items-center">
                            <div>
                              <div className="font-medium text-gray-900">
                                {appliance.customerName}
                              </div>
                              <div className="text-gray-500">{appliance.customerEmail}</div>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <div>
                            <span
                              className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getApplianceTypeColor(
                                appliance.applianceType
                              )}`}
                            >
                              {appliance.applianceType.charAt(0).toUpperCase() +
                                appliance.applianceType.slice(1)}
                            </span>
                          </div>
                          <div className="text-gray-500 mt-1">{appliance.applianceId}</div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span
                            className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(
                              appliance.status
                            )}`}
                          >
                            {appliance.status.charAt(0).toUpperCase() + appliance.status.slice(1)}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {appliance.dorm} - {appliance.room}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {appliance.deliveryDate || 'N/A'}
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <button
                            type="button"
                            onClick={() => setShowDetails(appliance.id === showDetails ? null : appliance.id)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            {appliance.id === showDetails ? 'Hide' : 'Details'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Appliance Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Appliance Details
                  </h3>
                  <div className="mt-4">
                    {appliances
                      .filter((appliance) => appliance.id === showDetails)
                      .map((appliance) => (
                        <div key={appliance.id} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Customer</h4>
                              <p className="mt-1 text-sm text-gray-900">{appliance.customerName}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Contact</h4>
                              <p className="mt-1 text-sm text-gray-900">{appliance.customerEmail}</p>
                              <p className="text-sm text-gray-900">{appliance.customerPhone}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Appliance Type</h4>
                              <p className="mt-1 text-sm text-gray-900">
                                {appliance.applianceType.charAt(0).toUpperCase() +
                                  appliance.applianceType.slice(1)}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Appliance ID</h4>
                              <p className="mt-1 text-sm text-gray-900">{appliance.applianceId}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Status</h4>
                              <p className="mt-1 text-sm text-gray-900">
                                {appliance.status.charAt(0).toUpperCase() + appliance.status.slice(1)}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Delivery Date</h4>
                              <p className="mt-1 text-sm text-gray-900">
                                {appliance.deliveryDate || 'N/A'}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Dorm</h4>
                              <p className="mt-1 text-sm text-gray-900">{appliance.dorm}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Room</h4>
                              <p className="mt-1 text-sm text-gray-900">{appliance.room}</p>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-medium text-gray-500">Special Instructions</h4>
                            <p className="mt-1 text-sm text-gray-900">
                              {appliance.specialInstructions || 'None'}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                onClick={() => setShowDetails(null)}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appliance;
