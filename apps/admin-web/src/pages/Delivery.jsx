import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

const Delivery = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    date: '',
    search: '',
  });
  const [showDetails, setShowDetails] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [view, setView] = useState('calendar'); // 'calendar' or 'list'
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [newDelivery, setNewDelivery] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    applianceType: 'fridge',
    applianceId: '',
    deliveryDate: new Date().toISOString().split('T')[0],
    deliveryTime: '10:00 AM - 12:00 PM',
    dorm: '',
    room: '',
    specialInstructions: '',
  });

  // Handle ESC key to close modals
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        if (showDetails) setShowDetails(null);
        if (showScheduleForm) setShowScheduleForm(false);
      }
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [showDetails, showScheduleForm]);

  const statuses = ['scheduled', 'in-transit', 'delivered', 'canceled'];

  useEffect(() => {
    // In a real app, this would fetch actual data from Supabase
    // For now, we'll simulate loading and set some example deliveries
    const fetchDeliveries = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Example deliveries - in a real app, these would come from Supabase
        setDeliveries([
          {
            id: 1,
            customerName: 'John Smith',
            customerEmail: 'john.smith@example.com',
            customerPhone: '555-123-4567',
            applianceType: 'fridge',
            applianceId: 'F12345',
            status: 'scheduled',
            deliveryDate: '2023-08-20',
            deliveryTime: '10:00 AM - 12:00 PM',
            dorm: 'Eliot B',
            room: '203',
            specialInstructions: 'Please deliver after 10am',
            assignedDriver: 'Mike Johnson',
          },
          {
            id: 2,
            customerName: 'Jane Doe',
            customerEmail: 'jane.doe@example.com',
            customerPhone: '555-987-6543',
            applianceType: 'microwave',
            applianceId: 'M67890',
            status: 'in-transit',
            deliveryDate: '2023-08-20',
            deliveryTime: '1:00 PM - 3:00 PM',
            dorm: 'Koenig',
            room: '105',
            specialInstructions: '',
            assignedDriver: 'Sarah Williams',
          },
          {
            id: 3,
            customerName: 'Bob Johnson',
            customerEmail: 'bob.johnson@example.com',
            customerPhone: '555-456-7890',
            applianceType: 'combo',
            applianceId: 'C54321',
            status: 'delivered',
            deliveryDate: '2023-08-19',
            deliveryTime: '9:00 AM - 11:00 AM',
            dorm: 'North',
            room: '302',
            specialInstructions: 'Call upon arrival',
            assignedDriver: 'Mike Johnson',
          },
          {
            id: 4,
            customerName: 'Alice Williams',
            customerEmail: 'alice.williams@example.com',
            customerPhone: '555-789-0123',
            applianceType: 'microwave',
            applianceId: 'M12345',
            status: 'canceled',
            deliveryDate: '2023-08-19',
            deliveryTime: '3:00 PM - 5:00 PM',
            dorm: 'West',
            room: '415',
            specialInstructions: '',
            assignedDriver: 'Sarah Williams',
          },
          {
            id: 5,
            customerName: 'Charlie Brown',
            customerEmail: 'charlie.brown@example.com',
            customerPhone: '555-369-1470',
            applianceType: 'safes',
            applianceId: 'S97531',
            status: 'scheduled',
            deliveryDate: '2023-08-21',
            deliveryTime: '11:00 AM - 1:00 PM',
            dorm: 'South',
            room: '115',
            specialInstructions: '',
            assignedDriver: 'Mike Johnson',
          },
        ]);
      } catch (error) {
        console.error('Error fetching deliveries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeliveries();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const filteredDeliveries = deliveries.filter((delivery) => {
    const matchesStatus = filters.status === '' || delivery.status === filters.status;
    const matchesDate = filters.date === '' || delivery.deliveryDate === filters.date;
    const matchesSearch =
      filters.search === '' ||
      delivery.customerName.toLowerCase().includes(filters.search.toLowerCase()) ||
      delivery.applianceId.toLowerCase().includes(filters.search.toLowerCase()) ||
      delivery.dorm.toLowerCase().includes(filters.search.toLowerCase());

    return matchesStatus && matchesDate && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-transit':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'canceled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getApplianceTypeColor = (type) => {
    switch (type) {
      case 'fridge':
        return 'bg-blue-100 text-blue-800';
      case 'microwave':
        return 'bg-green-100 text-green-800';
      case 'combo':
        return 'bg-purple-100 text-purple-800';
      case 'safes':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleScheduleDelivery = () => {
    // Validate form
    if (!newDelivery.customerName || !newDelivery.customerEmail || !newDelivery.applianceId ||
        !newDelivery.dorm || !newDelivery.room) {
      alert('Please fill in all required fields');
      return;
    }

    // Create a new delivery with a unique ID
    const delivery = {
      ...newDelivery,
      id: deliveries.length > 0 ? Math.max(...deliveries.map(d => d.id)) + 1 : 1,
      status: 'scheduled',
      assignedDriver: 'Unassigned', // This would be assigned later
    };

    // Add to deliveries array
    setDeliveries([...deliveries, delivery]);

    // In a real app, you would save to Supabase here
    // await supabase.from('deliveries').insert(delivery);

    // Reset form and close modal
    setNewDelivery({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      applianceType: 'fridge',
      applianceId: '',
      deliveryDate: new Date().toISOString().split('T')[0],
      deliveryTime: '10:00 AM - 12:00 PM',
      dorm: '',
      room: '',
      specialInstructions: '',
    });
    setShowScheduleForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewDelivery({
      ...newDelivery,
      [name]: value,
    });
  };

  // Group deliveries by date and time slot for calendar view
  const groupedDeliveries = deliveries.reduce((acc, delivery) => {
    if (!acc[delivery.deliveryDate]) {
      acc[delivery.deliveryDate] = {};
    }

    if (!acc[delivery.deliveryDate][delivery.deliveryTime]) {
      acc[delivery.deliveryDate][delivery.deliveryTime] = [];
    }

    acc[delivery.deliveryDate][delivery.deliveryTime].push(delivery);
    return acc;
  }, {});

  // Get unique dates for the date filter
  const uniqueDates = [...new Set(deliveries.map(d => d.deliveryDate))].sort();

  // Get unique time slots for the calendar view
  const timeSlots = [...new Set(deliveries.map(d => d.deliveryTime))].sort();

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Delivery Scheduler</h1>
          <p className="mt-2 text-sm text-gray-700">
            Schedule and manage appliance deliveries
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            type="button"
            onClick={() => setView('calendar')}
            className={`inline-flex items-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium ${
              view === 'calendar'
                ? 'border-blue-600 text-white bg-blue-600'
                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
          >
            Calendar View
          </button>
          <button
            type="button"
            onClick={() => setView('list')}
            className={`inline-flex items-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium ${
              view === 'list'
                ? 'border-blue-600 text-white bg-blue-600'
                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
          >
            List View
          </button>
          <button
            type="button"
            onClick={() => setShowScheduleForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Schedule Delivery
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
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                  Delivery Date
                </label>
                <select
                  id="date"
                  name="date"
                  value={filters.date}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="">All Dates</option>
                  {uniqueDates.map((date) => (
                    <option key={date} value={date}>
                      {date}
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
                  placeholder="Name, Appliance ID, or Dorm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar View */}
      {view === 'calendar' && (
        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <button
              type="button"
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              onClick={() => {
                const date = new Date(selectedDate);
                date.setDate(date.getDate() - 1);
                setSelectedDate(date.toISOString().split('T')[0]);
              }}
            >
              Previous Day
            </button>
            <div>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button
              type="button"
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              onClick={() => {
                const date = new Date(selectedDate);
                date.setDate(date.getDate() + 1);
                setSelectedDate(date.toISOString().split('T')[0]);
              }}
            >
              Next Day
            </button>
          </div>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Deliveries for {selectedDate}
              </h3>

              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
              ) : !groupedDeliveries[selectedDate] ? (
                <div className="py-12 text-center">
                  <p className="text-gray-500">No deliveries scheduled for this date.</p>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-y-6">
                  {timeSlots.map((timeSlot) => {
                    const deliveriesInSlot = groupedDeliveries[selectedDate]?.[timeSlot] || [];
                    if (deliveriesInSlot.length === 0) return null;

                    return (
                      <div key={timeSlot} className="border border-gray-200 rounded-md overflow-hidden">
                        <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                          <h4 className="text-sm font-medium text-gray-700">{timeSlot}</h4>
                        </div>
                        <ul className="divide-y divide-gray-200">
                          {deliveriesInSlot.map((delivery) => (
                            <li key={delivery.id} className="px-4 py-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="flex items-center">
                                    <span
                                      className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(
                                        delivery.status
                                      )} mr-2`}
                                    >
                                      {delivery.status.charAt(0).toUpperCase() + delivery.status.slice(1)}
                                    </span>
                                    <span
                                      className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getApplianceTypeColor(
                                        delivery.applianceType
                                      )}`}
                                    >
                                      {delivery.applianceType.charAt(0).toUpperCase() + delivery.applianceType.slice(1)}
                                    </span>
                                  </div>
                                  <p className="text-sm font-medium text-gray-900 mt-1">
                                    {delivery.customerName}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    {delivery.dorm} - Room {delivery.room}
                                  </p>
                                </div>
                                <div>
                                  <button
                                    onClick={() => setShowDetails(delivery.id)}
                                    className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                                  >
                                    View Details
                                  </button>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="mt-8 flex flex-col">
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                {loading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  </div>
                ) : filteredDeliveries.length === 0 ? (
                  <div className="bg-white px-4 py-12 text-center">
                    <p className="text-gray-500">No deliveries found matching your filters.</p>
                  </div>
                ) : (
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
                          Delivery Date
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          Time
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          Location
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          Driver
                        </th>
                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {filteredDeliveries.map((delivery) => (
                        <tr key={delivery.id}>
                          <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                            {delivery.customerName}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            <div>
                              <span
                                className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getApplianceTypeColor(
                                  delivery.applianceType
                                )}`}
                              >
                                {delivery.applianceType.charAt(0).toUpperCase() +
                                  delivery.applianceType.slice(1)}
                              </span>
                            </div>
                            <div className="text-gray-500 mt-1">{delivery.applianceId}</div>
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            <span
                              className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(
                                delivery.status
                              )}`}
                            >
                              {delivery.status.charAt(0).toUpperCase() + delivery.status.slice(1)}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            {delivery.deliveryDate}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            {delivery.deliveryTime}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            {delivery.dorm} - {delivery.room}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            {delivery.assignedDriver}
                          </td>
                          <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                            <button
                              onClick={() => setShowDetails(delivery.id)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              View<span className="sr-only">, {delivery.customerName}</span>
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
      )}

      {/* Delivery Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Delivery Details
                  </h3>
                  <div className="mt-4">
                    {deliveries
                      .filter((delivery) => delivery.id === showDetails)
                      .map((delivery) => (
                        <div key={delivery.id} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Status</h4>
                              <p className="mt-1 text-sm">
                                <span
                                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(
                                    delivery.status
                                  )}`}
                                >
                                  {delivery.status.charAt(0).toUpperCase() + delivery.status.slice(1)}
                                </span>
                              </p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Appliance</h4>
                              <p className="mt-1 text-sm">
                                <span
                                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getApplianceTypeColor(
                                    delivery.applianceType
                                  )}`}
                                >
                                  {delivery.applianceType.charAt(0).toUpperCase() +
                                    delivery.applianceType.slice(1)}
                                </span>
                                <span className="ml-2 text-gray-500">{delivery.applianceId}</span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-500">Customer</h4>
                            <p className="mt-1 text-sm text-gray-900">{delivery.customerName}</p>
                            <p className="mt-1 text-sm text-gray-500">{delivery.customerEmail}</p>
                            <p className="mt-1 text-sm text-gray-500">{delivery.customerPhone}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Delivery Date</h4>
                              <p className="mt-1 text-sm text-gray-900">{delivery.deliveryDate}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Delivery Time</h4>
                              <p className="mt-1 text-sm text-gray-900">{delivery.deliveryTime}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-500">Location</h4>
                            <p className="mt-1 text-sm text-gray-900">
                              {delivery.dorm} - Room {delivery.room}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-500">Assigned Driver</h4>
                            <p className="mt-1 text-sm text-gray-900">{delivery.assignedDriver}</p>
                          </div>
                          {delivery.specialInstructions && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Special Instructions</h4>
                              <p className="mt-1 text-sm text-gray-900">{delivery.specialInstructions}</p>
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

      {/* Schedule Delivery Modal */}
      {showScheduleForm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Schedule New Delivery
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
                          value={newDelivery.customerName}
                          onChange={handleInputChange}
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
                          value={newDelivery.customerEmail}
                          onChange={handleInputChange}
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
                        value={newDelivery.customerPhone}
                        onChange={handleInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="applianceType" className="block text-sm font-medium text-gray-700">
                          Appliance Type *
                        </label>
                        <select
                          name="applianceType"
                          id="applianceType"
                          value={newDelivery.applianceType}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          required
                        >
                          <option value="fridge">Fridge</option>
                          <option value="microwave">Microwave</option>
                          <option value="combo">Combo</option>
                          <option value="safes">Safes</option>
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
                          value={newDelivery.applianceId}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700">
                          Delivery Date *
                        </label>
                        <input
                          type="date"
                          name="deliveryDate"
                          id="deliveryDate"
                          value={newDelivery.deliveryDate}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="deliveryTime" className="block text-sm font-medium text-gray-700">
                          Delivery Time *
                        </label>
                        <select
                          name="deliveryTime"
                          id="deliveryTime"
                          value={newDelivery.deliveryTime}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          required
                        >
                          <option value="9:00 AM - 11:00 AM">9:00 AM - 11:00 AM</option>
                          <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                          <option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</option>
                          <option value="1:00 PM - 3:00 PM">1:00 PM - 3:00 PM</option>
                          <option value="3:00 PM - 5:00 PM">3:00 PM - 5:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="dorm" className="block text-sm font-medium text-gray-700">
                          Dorm *
                        </label>
                        <input
                          type="text"
                          name="dorm"
                          id="dorm"
                          value={newDelivery.dorm}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="room" className="block text-sm font-medium text-gray-700">
                          Room *
                        </label>
                        <input
                          type="text"
                          name="room"
                          id="room"
                          value={newDelivery.room}
                          onChange={handleInputChange}
                          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="specialInstructions" className="block text-sm font-medium text-gray-700">
                        Special Instructions
                      </label>
                      <textarea
                        name="specialInstructions"
                        id="specialInstructions"
                        rows={3}
                        value={newDelivery.specialInstructions}
                        onChange={handleInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      />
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
                onClick={handleScheduleDelivery}
              >
                Schedule
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={() => setShowScheduleForm(false)}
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

export default Delivery;
