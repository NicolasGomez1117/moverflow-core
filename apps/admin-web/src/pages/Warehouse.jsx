import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

const Warehouse = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState(null);
  const [showZoneDetails, setShowZoneDetails] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingZone, setEditingZone] = useState(null);
  const [showAddZoneForm, setShowAddZoneForm] = useState(false);
  const [newZone, setNewZone] = useState({
    name: '',
    description: '',
    capacity: 50,
    currentOccupancy: 0,
    applianceTypes: [],
    items: []
  });

  // Handle ESC key to close modals
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        if (showZoneDetails) setShowZoneDetails(null);
        if (showAddZoneForm) setShowAddZoneForm(false);
        if (isEditing) {
          setIsEditing(false);
          setEditingZone(null);
        }
      }
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [showZoneDetails, showAddZoneForm, isEditing]);

  useEffect(() => {
    // In a real app, this would fetch actual data from Supabase
    // For now, we'll simulate loading and set some example zones
    const fetchZones = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Example zones - in a real app, these would come from Supabase
        setZones([
          {
            id: 1,
            name: 'Zone A',
            description: 'Main storage area for fridges',
            capacity: 50,
            currentOccupancy: 35,
            applianceTypes: ['fridge'],
            items: [
              { id: 'F12345', type: 'fridge', status: 'in-stock' },
              { id: 'F12346', type: 'fridge', status: 'in-stock' },
              { id: 'F12347', type: 'fridge', status: 'reserved' },
              // ... more items
            ],
          },
          {
            id: 2,
            name: 'Zone B',
            description: 'Storage for microwaves and small appliances',
            capacity: 100,
            currentOccupancy: 72,
            applianceTypes: ['microwave', 'combo'],
            items: [
              { id: 'M67890', type: 'microwave', status: 'in-stock' },
              { id: 'M67891', type: 'microwave', status: 'reserved' },
              { id: 'C54321', type: 'combo', status: 'in-stock' },
              // ... more items
            ],
          },
          {
            id: 3,
            name: 'Zone C',
            description: 'Secure storage for safes',
            capacity: 30,
            currentOccupancy: 12,
            applianceTypes: ['safes'],
            items: [
              { id: 'S97531', type: 'safes', status: 'in-stock' },
              { id: 'S97532', type: 'safes', status: 'in-stock' },
              // ... more items
            ],
          },
          {
            id: 4,
            name: 'Zone D',
            description: 'Overflow storage and returns',
            capacity: 40,
            currentOccupancy: 15,
            applianceTypes: ['fridge', 'microwave', 'combo', 'safes'],
            items: [
              { id: 'F12348', type: 'fridge', status: 'returned' },
              { id: 'M67892', type: 'microwave', status: 'returned' },
              // ... more items
            ],
          },
        ]);
      } catch (error) {
        console.error('Error fetching zones:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchZones();
  }, []);

  const getZoneCapacityColor = (zone) => {
    const occupancyPercentage = (zone.currentOccupancy / zone.capacity) * 100;
    if (occupancyPercentage < 50) {
      return 'bg-green-100 text-green-800';
    } else if (occupancyPercentage < 80) {
      return 'bg-yellow-100 text-yellow-800';
    } else {
      return 'bg-red-100 text-red-800';
    }
  };

  const getZoneCapacityBarColor = (zone) => {
    const occupancyPercentage = (zone.currentOccupancy / zone.capacity) * 100;
    if (occupancyPercentage < 50) {
      return 'bg-green-500';
    } else if (occupancyPercentage < 80) {
      return 'bg-yellow-500';
    } else {
      return 'bg-red-500';
    }
  };

  const getItemStatusColor = (status) => {
    switch (status) {
      case 'in-stock':
        return 'bg-green-100 text-green-800';
      case 'reserved':
        return 'bg-blue-100 text-blue-800';
      case 'returned':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEditZone = (zoneId) => {
    const zoneToEdit = zones.find(zone => zone.id === zoneId);
    if (zoneToEdit) {
      setEditingZone({...zoneToEdit});
      setIsEditing(true);
    }
  };

  const handleSaveZone = () => {
    if (editingZone) {
      // Update the zone in the zones array
      const updatedZones = zones.map(zone =>
        zone.id === editingZone.id ? editingZone : zone
      );
      setZones(updatedZones);

      // In a real app, you would save to Supabase here
      // await supabase.from('zones').update(editingZone).eq('id', editingZone.id);

      setIsEditing(false);
      setEditingZone(null);
    }
  };

  const handleAddZone = () => {
    // Validate form
    if (!newZone.name || !newZone.description || newZone.capacity <= 0) {
      alert('Please fill in all required fields with valid values');
      return;
    }

    // Create a new zone with a unique ID
    const zone = {
      ...newZone,
      id: zones.length > 0 ? Math.max(...zones.map(z => z.id)) + 1 : 1,
    };

    // Add to zones array
    setZones([...zones, zone]);

    // In a real app, you would save to Supabase here
    // await supabase.from('zones').insert(zone);

    // Reset form and close modal
    setNewZone({
      name: '',
      description: '',
      capacity: 50,
      currentOccupancy: 0,
      applianceTypes: [],
      items: []
    });
    setShowAddZoneForm(false);
  };

  const handleZoneInputChange = (e) => {
    const { name, value } = e.target;
    setNewZone({
      ...newZone,
      [name]: name === 'capacity' ? parseInt(value) : value,
    });
  };

  const handleZoneTypeChange = (type) => {
    setNewZone(prev => {
      if (prev.applianceTypes.includes(type)) {
        return {
          ...prev,
          applianceTypes: prev.applianceTypes.filter(t => t !== type)
        };
      } else {
        return {
          ...prev,
          applianceTypes: [...prev.applianceTypes, type]
        };
      }
    });
  };

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Warehouse Zone Tracker</h1>
          <p className="mt-2 text-sm text-gray-700">
            Track inventory across warehouse zones
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            type="button"
            onClick={() => setShowAddZoneForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add New Zone
          </button>
        </div>
      </div>

      {/* Warehouse Layout */}
      <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Warehouse Layout</h3>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {zones.map((zone) => (
                <div
                  key={zone.id}
                  className={`bg-white overflow-hidden shadow rounded-lg border-2 ${
                    selectedZone === zone.id ? 'border-blue-500' : 'border-transparent'
                  } cursor-pointer hover:shadow-md transition-shadow duration-300`}
                  onClick={() => setSelectedZone(zone.id)}
                >
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between">
                      <h3 className="text-lg font-medium text-gray-900">{zone.name}</h3>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getZoneCapacityColor(
                          zone
                        )}`}
                      >
                        {zone.currentOccupancy}/{zone.capacity}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">{zone.description}</p>
                    <div className="mt-4">
                      <div className="relative pt-1">
                        <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200">
                          <div
                            style={{ width: `${(zone.currentOccupancy / zone.capacity) * 100}%` }}
                            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${getZoneCapacityBarColor(
                              zone
                            )}`}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1">
                      {zone.applianceTypes.map((type) => (
                        <span
                          key={type}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowZoneDetails(zone.id);
                        }}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Selected Zone Details */}
      {selectedZone && (
        <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            {zones
              .filter((zone) => zone.id === selectedZone)
              .map((zone) => (
                <div key={zone.id}>
                  <div className="sm:flex sm:items-center sm:justify-between">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      {zone.name} - Inventory
                    </h3>
                    <div className="mt-3 sm:mt-0 sm:ml-4">
                      <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Add Item
                      </button>
                      <button
                        type="button"
                        className="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Move Items
                      </button>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-col">
                      <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                            <table className="min-w-full divide-y divide-gray-200">
                              <thead className="bg-gray-50">
                                <tr>
                                  <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                  >
                                    ID
                                  </th>
                                  <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                  >
                                    Type
                                  </th>
                                  <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                  >
                                    Status
                                  </th>
                                  <th scope="col" className="relative px-6 py-3">
                                    <span className="sr-only">Actions</span>
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                {zone.items.map((item) => (
                                  <tr key={item.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                      {item.id}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      <span
                                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getItemStatusColor(
                                          item.status
                                        )}`}
                                      >
                                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <button className="text-blue-600 hover:text-blue-900">
                                        Edit
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Zone Details Modal */}
      {showZoneDetails && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  {zones
                    .filter((zone) => zone.id === showZoneDetails)
                    .map((zone) => (
                      <div key={zone.id}>
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                          {zone.name} Details
                        </h3>
                        {isEditing && editingZone?.id === zone.id ? (
                          <div className="mt-4 space-y-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Name</h4>
                              <input
                                type="text"
                                value={editingZone.name}
                                onChange={(e) => setEditingZone({...editingZone, name: e.target.value})}
                                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                              />
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Description</h4>
                              <textarea
                                value={editingZone.description}
                                onChange={(e) => setEditingZone({...editingZone, description: e.target.value})}
                                rows={3}
                                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                              />
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Capacity</h4>
                              <input
                                type="number"
                                value={editingZone.capacity}
                                onChange={(e) => setEditingZone({...editingZone, capacity: parseInt(e.target.value)})}
                                min={editingZone.currentOccupancy}
                                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                              />
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Appliance Types</h4>
                              <div className="mt-1 space-y-2">
                                {['fridge', 'microwave', 'combo', 'safes'].map((type) => (
                                  <div key={type} className="flex items-center">
                                    <input
                                      id={`type-${type}`}
                                      type="checkbox"
                                      checked={editingZone.applianceTypes.includes(type)}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setEditingZone({
                                            ...editingZone,
                                            applianceTypes: [...editingZone.applianceTypes, type]
                                          });
                                        } else {
                                          setEditingZone({
                                            ...editingZone,
                                            applianceTypes: editingZone.applianceTypes.filter(t => t !== type)
                                          });
                                        }
                                      }}
                                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor={`type-${type}`} className="ml-2 block text-sm text-gray-900">
                                      {type.charAt(0).toUpperCase() + type.slice(1)}
                                    </label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-4 space-y-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Description</h4>
                              <p className="mt-1 text-sm text-gray-900">{zone.description}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Capacity</h4>
                              <div className="mt-1 flex items-center">
                                <span
                                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getZoneCapacityColor(
                                    zone
                                  )} mr-2`}
                                >
                                  {zone.currentOccupancy}/{zone.capacity}
                                </span>
                                <span className="text-sm text-gray-500">
                                  ({((zone.currentOccupancy / zone.capacity) * 100).toFixed(0)}% full)
                                </span>
                              </div>
                              <div className="mt-2 relative pt-1">
                                <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200">
                                  <div
                                    style={{ width: `${(zone.currentOccupancy / zone.capacity) * 100}%` }}
                                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${getZoneCapacityBarColor(
                                      zone
                                    )}`}
                                  ></div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Appliance Types</h4>
                              <div className="mt-1 flex flex-wrap gap-1">
                                {zone.applianceTypes.map((type) => (
                                  <span
                                    key={type}
                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                                  >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-500">Inventory Summary</h4>
                              <ul className="mt-1 text-sm text-gray-900 space-y-1">
                                <li>
                                  Total Items: {zone.items.length}
                                </li>
                                <li>
                                  In Stock: {zone.items.filter(item => item.status === 'in-stock').length}
                                </li>
                                <li>
                                  Reserved: {zone.items.filter(item => item.status === 'reserved').length}
                                </li>
                                <li>
                                  Returned: {zone.items.filter(item => item.status === 'returned').length}
                                </li>
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              {isEditing ? (
                <>
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={handleSaveZone}
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => {
                      setIsEditing(false);
                      setEditingZone(null);
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => setShowZoneDetails(null)}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => handleEditZone(showZoneDetails)}
                  >
                    Edit Zone
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add New Zone Modal */}
      {showAddZoneForm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Add New Zone
                  </h3>
                  <div className="mt-4 space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Zone Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={newZone.name}
                        onChange={handleZoneInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <textarea
                        name="description"
                        id="description"
                        rows={3}
                        value={newZone.description}
                        onChange={handleZoneInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">
                        Capacity *
                      </label>
                      <input
                        type="number"
                        name="capacity"
                        id="capacity"
                        min="1"
                        value={newZone.capacity}
                        onChange={handleZoneInputChange}
                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Appliance Types
                      </label>
                      <div className="mt-2 space-y-2">
                        {['fridge', 'microwave', 'combo', 'safes'].map((type) => (
                          <div key={type} className="flex items-center">
                            <input
                              id={`new-type-${type}`}
                              type="checkbox"
                              checked={newZone.applianceTypes.includes(type)}
                              onChange={() => handleZoneTypeChange(type)}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor={`new-type-${type}`} className="ml-2 block text-sm text-gray-900">
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </label>
                          </div>
                        ))}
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
                onClick={handleAddZone}
              >
                Add Zone
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={() => setShowAddZoneForm(false)}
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

export default Warehouse;
