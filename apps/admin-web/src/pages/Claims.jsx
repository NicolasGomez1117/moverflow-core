import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

const Claims = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    type: '',
    search: '',
  });
  const [showDetails, setShowDetails] = useState(null);
  const [showNewClaimForm, setShowNewClaimForm] = useState(false);
  const [newClaim, setNewClaim] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    type: 'damage',
    status: 'pending',
    dateSubmitted: new Date().toISOString().split('T')[0],
    description: '',
    applianceId: '',
    photos: []
  });

  // Handle ESC key to close modals
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        if (showDetails) setShowDetails(null);
        if (showNewClaimForm) setShowNewClaimForm(false);
      }
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [showDetails, showNewClaimForm]);

  const claimTypes = ['damage', 'lost-item', 'refund', 'other'];
  const statuses = ['pending', 'in-progress', 'resolved', 'denied'];

  useEffect(() => {
    // In a real app, this would fetch actual data from Supabase
    // For now, we'll simulate loading and set some example claims
    const fetchClaims = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Example claims - in a real app, these would come from Supabase
        setClaims([
          {
            id: 1,
            claimNumber: 'C-2023-001',
            customerName: 'John Smith',
            customerEmail: 'john.smith@example.com',
            customerPhone: '555-123-4567',
            type: 'damage',
            status: 'pending',
            dateSubmitted: '2023-08-10',
            description: 'Fridge arrived with a dent on the right side.',
            applianceId: 'F12345',
            photos: ['photo1.jpg', 'photo2.jpg'],
          },
          {
            id: 2,
            claimNumber: 'C-2023-002',
            customerName: 'Jane Doe',
            customerEmail: 'jane.doe@example.com',
            customerPhone: '555-987-6543',
            type: 'lost-item',
            status: 'in-progress',
            dateSubmitted: '2023-08-12',
            description: 'Left my laptop charger in the microwave when it was picked up.',
            applianceId: 'M67890',
            photos: [],
          },
          {
            id: 3,
            claimNumber: 'C-2023-003',
            customerName: 'Bob Johnson',
            customerEmail: 'bob.johnson@example.com',
            customerPhone: '555-456-7890',
            type: 'refund',
            status: 'resolved',
            dateSubmitted: '2023-08-05',
            description: 'Requesting refund for unused rental period.',
            applianceId: 'C54321',
            photos: [],
          },
          {
            id: 4,
            claimNumber: 'C-2023-004',
            customerName: 'Alice Williams',
            customerEmail: 'alice.williams@example.com',
            customerPhone: '555-789-0123',
            type: 'damage',
            status: 'denied',
            dateSubmitted: '2023-08-01',
            description: 'Microwave not working properly.',
            applianceId: 'M12345',
            photos: ['photo3.jpg'],
          },
          {
            id: 5,
            claimNumber: 'C-2023-005',
            customerName: 'Charlie Brown',
            customerEmail: 'charlie.brown@example.com',
            customerPhone: '555-369-1470',
            type: 'other',
            status: 'pending',
            dateSubmitted: '2023-08-15',
            description: 'Need to discuss delivery options for next semester.',
            applianceId: 'S97531',
            photos: [],
          },
        ]);
      } catch (error) {
        console.error('Error fetching claims:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateClaim = () => {
    // Validate form
    if (!newClaim.customerName || !newClaim.customerEmail || !newClaim.description || !newClaim.applianceId) {
      alert('Please fill in all required fields');
      return;
    }

    // Create a new claim with a unique ID and claim number
    const claimNumber = `C-${new Date().getFullYear()}-${String(claims.length + 1).padStart(3, '0')}`;
    const claim = {
      ...newClaim,
      id: claims.length > 0 ? Math.max(...claims.map(c => c.id)) + 1 : 1,
      claimNumber,
    };

    // Add to claims array
    setClaims([...claims, claim]);

    // In a real app, you would save to Supabase here
    // await supabase.from('claims').insert(claim);

    // Reset form and close modal
    setNewClaim({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      type: 'damage',
      status: 'pending',
      dateSubmitted: new Date().toISOString().split('T')[0],
      description: '',
      applianceId: '',
      photos: []
    });
    setShowNewClaimForm(false);
  };

  const handleClaimInputChange = (e) => {
    const { name, value } = e.target;
    setNewClaim({
      ...newClaim,
      [name]: value,
    });
  };

  const filteredClaims = claims.filter((claim) => {
    const matchesStatus = filters.status === '' || claim.status === filters.status;
    const matchesType = filters.type === '' || claim.type === filters.type;
    const matchesSearch =
      filters.search === '' ||
      claim.customerName.toLowerCase().includes(filters.search.toLowerCase()) ||
      claim.claimNumber.toLowerCase().includes(filters.search.toLowerCase()) ||
      claim.applianceId.toLowerCase().includes(filters.search.toLowerCase());

    return matchesStatus && matchesType && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'denied':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'damage':
        return 'bg-orange-100 text-orange-800';
      case 'lost-item':
        return 'bg-purple-100 text-purple-800';
      case 'refund':
        return 'bg-blue-100 text-blue-800';
      case 'other':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Claims & Lost Items</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage customer claims and track lost items
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            type="button"
            onClick={() => setShowNewClaimForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Create New Claim
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
        <div className="md:grid md:grid-cols-4 md:gap-6">
          <div className="md:col-span-1">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Filters</h3>
          </div>
          <div className="mt-5 md:mt-0 md:col-span-3">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-3">
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={filters.status}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="">All Statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                  Claim Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="">All Types</option>
                  {claimTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                  Search
                </label>
                <input
                  type="text"
                  name="search"
                  id="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                  placeholder="Name, Claim #, or Appliance ID"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Claims Table */}
      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
              ) : filteredClaims.length === 0 ? (
                <div className="bg-white px-4 py-12 text-center">
                  <p className="text-gray-500">No claims found matching your filters.</p>
                </div>
              ) : (
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Claim #
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Customer
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Type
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
                        Date Submitted
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Appliance ID
                      </th>
                      <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredClaims.map((claim) => (
                      <tr key={claim.id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {claim.claimNumber}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {claim.customerName}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span
                            className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getTypeColor(
                              claim.type
                            )}`}
                          >
                            {claim.type.charAt(0).toUpperCase() + claim.type.slice(1).replace('-', ' ')}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span
                            className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(
                              claim.status
                            )}`}
                          >
                            {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {claim.dateSubmitted}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {claim.applianceId}
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <button
                            onClick={() => setShowDetails(claim.id)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            View<span className="sr-only">, {claim.claimNumber}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Claim Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Claim Details
                  </h3>
                  <div className="mt-4">
                    {claims
                      .filter((claim) => claim.id === showDetails)
                      .map((claim) => (
                        <div key={claim.id} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Claim Number</h4>
                              <p className="mt-1 text-sm text-gray-900">{claim.claimNumber}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Status</h4>
                              <p className="mt-1 text-sm">
                                <span
                                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(
                                    claim.status
                                  )}`}
                                >
                                  {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-500">Customer</h4>
                            <p className="mt-1 text-sm text-gray-900">{claim.customerName}</p>
                            <p className="mt-1 text-sm text-gray-500">{claim.customerEmail}</p>
                            <p className="mt-1 text-sm text-gray-500">{claim.customerPhone}</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-500">Description</h4>
                            <p className="mt-1 text-sm text-gray-900">{claim.description}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Appliance ID</h4>
                              <p className="mt-1 text-sm text-gray-900">{claim.applianceId}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Date Submitted</h4>
                              <p className="mt-1 text-sm text-gray-900">{claim.dateSubmitted}</p>
                            </div>
                          </div>
                          {claim.photos.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Photos</h4>
                              <div className="mt-1 flex space-x-2">
                                {claim.photos.map((photo, index) => (
                                  <div
                                    key={index}
                                    className="h-20 w-20 bg-gray-200 rounded flex items-center justify-center text-gray-500"
                                  >
                                    Photo {index + 1}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={() => setShowDetails(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create New Claim Modal */}
      {showNewClaimForm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Create New Claim
                  </h3>
                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">
                          Customer Name *
                        </label>
                        <input
                          type="text"
                          name="customerName"
                          id="customerName"
                          value={newClaim.customerName}
                          onChange={handleClaimInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700">
                          Customer Email *
                        </label>
                        <input
                          type="email"
                          name="customerEmail"
                          id="customerEmail"
                          value={newClaim.customerEmail}
                          onChange={handleClaimInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="customerPhone" className="block text-sm font-medium text-gray-700">
                        Customer Phone
                      </label>
                      <input
                        type="tel"
                        name="customerPhone"
                        id="customerPhone"
                        value={newClaim.customerPhone}
                        onChange={handleClaimInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                          Claim Type *
                        </label>
                        <select
                          name="type"
                          id="type"
                          value={newClaim.type}
                          onChange={handleClaimInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          required
                        >
                          {claimTypes.map((type) => (
                            <option key={type} value={type}>
                              {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="applianceId" className="block text-sm font-medium text-gray-700">
                          Appliance ID *
                        </label>
                        <input
                          type="text"
                          name="applianceId"
                          id="applianceId"
                          value={newClaim.applianceId}
                          onChange={handleClaimInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <textarea
                        name="description"
                        id="description"
                        rows={3}
                        value={newClaim.description}
                        onChange={handleClaimInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="photos" className="block text-sm font-medium text-gray-700">
                        Photos
                      </label>
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                          <svg
                            className="mx-auto h-12 w-12 text-gray-400"
                            stroke="currentColor"
                            fill="none"
                            viewBox="0 0 48 48"
                            aria-hidden="true"
                          >
                            <path
                              d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <div className="flex text-sm text-gray-600">
                            <label
                              htmlFor="file-upload"
                              className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                            >
                              <span>Upload files</span>
                              <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                          </div>
                          <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-gray-500">
                      * Required fields
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={handleCreateClaim}
              >
                Create Claim
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={() => setShowNewClaimForm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Claims;
