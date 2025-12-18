import { useState, useEffect } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { fetchShiftsForAdmin } from '@moverflow/api';
import { getShiftStalenessMinutes, isShiftLate } from '@moverflow/core';
import {
  getMovers,
  addShift,
  updateShift as updateShiftInDb,
  deleteShift as deleteShiftFromDb
} from '../utils/mockDatabase';
import { supabase } from '../supabase';

const ShiftPlanner = () => {
  // State for shifts, movers, and UI
  const [shifts, setShifts] = useState([]);
  const [movers, setMovers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentWeek, setCurrentWeek] = useState(getWeekDates(new Date()));
  const [selectedMover, setSelectedMover] = useState(null);
  const [showShiftForm, setShowShiftForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedShift, setSelectedShift] = useState(null);
  const [newShift, setNewShift] = useState({
    moverId: '',
    date: '',
    startTime: '09:00',
    endTime: '17:00',
  });

  // Fetch shifts and movers on component mount and when refreshData changes
  useEffect(() => {
    fetchMovers();
  }, []);

  useEffect(() => {
    fetchShifts();
  }, [currentWeek, movers]);

  // Function to manually refresh data
  const refreshData = () => {
    fetchMovers();
    fetchShifts();
  };

  // Function to fetch movers from mock database
  const fetchMovers = async () => {
    try {
      const moversData = await getMovers();
      console.log('Movers from database:', moversData);

      // Filter only movers with role 'mover'
      const filteredMovers = moversData.filter(mover => mover.role === 'mover');
      console.log('Filtered movers:', filteredMovers);

      setMovers(filteredMovers);
    } catch (error) {
      console.error('Error fetching movers:', error);
      // In a real app, you would show a user-friendly error message
    }
  };

  // Function to fetch shifts for the current week
  const fetchShifts = async () => {
    try {
      setLoading(true);

      // Get start and end dates for the current week
      const startDate = currentWeek[0].toISOString().split('T')[0];
      const endDate = currentWeek[6].toISOString().split('T')[0];

      const shiftsData = await fetchShiftsForAdmin(supabase);

      const filteredShifts = shiftsData.filter(shift => {
        const plannedDate = shift.planned_start_at.split('T')[0];
        return plannedDate >= startDate && plannedDate <= endDate;
      });

      const moverMap = new Map(movers.map(mover => [mover.id, mover]));

      const shiftsWithMovers = filteredShifts.map(shift => {
        const plannedStart = shift.planned_start_at
          ? new Date(shift.planned_start_at)
          : null;
        const plannedEnd = shift.planned_end_at
          ? new Date(shift.planned_end_at)
          : null;

        return {
          ...shift,
          profiles: moverMap.get(shift.moverId) || null,
          date: shift.planned_start_at?.split('T')[0] || '',
          startTime: plannedStart
            ? plannedStart.toISOString().split('T')[1].slice(0, 5)
            : '',
          endTime: plannedEnd
            ? plannedEnd.toISOString().split('T')[1].slice(0, 5)
            : ''
        };
      });

      setShifts(shiftsWithMovers);
    } catch (error) {
      console.error('Error fetching shifts:', error);
      // In a real app, you would show a user-friendly error message
    } finally {
      setLoading(false);
    }
  };

  // Function to create a new shift
  const createShift = async () => {
    try {
      // Validate form
      if (!newShift.moverId || !newShift.date || !newShift.startTime || !newShift.endTime) {
        alert('Please fill in all required fields');
        return;
      }

      await addShift({
        mover_id: newShift.moverId,
        date: newShift.date,
        start_time: newShift.startTime,
        end_time: newShift.endTime
      });
      await fetchShifts();

      // Reset form and close modal
      resetForm();
    } catch (error) {
      console.error('Error creating shift:', error);
      alert('Failed to create shift. Please try again.');
    }
  };

  // Function to update an existing shift
  const updateShift = async () => {
    try {
      if (!selectedShift) return;

      // Validate form
      if (!newShift.moverId || !newShift.date || !newShift.startTime || !newShift.endTime) {
        alert('Please fill in all required fields');
        return;
      }

      const updatedShiftData = await updateShiftInDb(selectedShift.id, {
        mover_id: newShift.moverId,
        date: newShift.date,
        start_time: newShift.startTime,
        end_time: newShift.endTime
      });

      if (!updatedShiftData) {
        throw new Error('Failed to update shift');
      }

      await fetchShifts();

      // Reset form and close modal
      resetForm();
    } catch (error) {
      console.error('Error updating shift:', error);
      alert('Failed to update shift. Please try again.');
    }
  };

  // Function to delete a shift
  const deleteShift = async () => {
    try {
      if (!selectedShift) return;

      // Confirm deletion
      if (!confirm('Are you sure you want to delete this shift?')) return;

      // Delete shift from mock database
      const success = await deleteShiftFromDb(selectedShift.id);

      if (!success) {
        throw new Error('Failed to delete shift');
      }

      await fetchShifts();

      // Reset form and close modal
      resetForm();
    } catch (error) {
      console.error('Error deleting shift:', error);
      alert('Failed to delete shift. Please try again.');
    }
  };

  // Function to handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewShift({
      ...newShift,
      [name]: value,
    });
  };

  // Function to reset the form
  const resetForm = () => {
    setNewShift({
      moverId: '',
      date: '',
      startTime: '09:00',
      endTime: '17:00',
    });
    setSelectedShift(null);
    setShowShiftForm(false);
  };

  // Function to handle adding a new shift
  const handleAddShift = (date) => {
    setSelectedDate(date);
    setNewShift({
      ...newShift,
      date: date.toISOString().split('T')[0],
      moverId: selectedMover ? selectedMover.id : '',
    });
    setShowShiftForm(true);
  };

  // Function to handle editing a shift
  const handleEditShift = (shift) => {
    setSelectedShift(shift);
    const plannedDate = shift.planned_start_at
      ? shift.planned_start_at.split('T')[0]
      : shift.date;
    const plannedStartTime = shift.planned_start_at
      ? new Date(shift.planned_start_at).toISOString().split('T')[1].slice(0, 5)
      : shift.start_time || shift.startTime;
    const plannedEndTime = shift.planned_end_at
      ? new Date(shift.planned_end_at).toISOString().split('T')[1].slice(0, 5)
      : shift.end_time || shift.endTime;
    setNewShift({
      moverId: shift.mover_id || shift.moverId,
      date: plannedDate,
      startTime: plannedStartTime,
      endTime: plannedEndTime,
    });
    setShowShiftForm(true);
  };

  // Function to save a shift (create or update)
  const handleSaveShift = () => {
    if (selectedShift) {
      updateShift();
    } else {
      createShift();
    }
  };

  // Function to navigate to the previous week
  const goToPreviousWeek = () => {
    const firstDayOfPrevWeek = new Date(currentWeek[0]);
    firstDayOfPrevWeek.setDate(firstDayOfPrevWeek.getDate() - 7);
    setCurrentWeek(getWeekDates(firstDayOfPrevWeek));
  };

  // Function to navigate to the next week
  const goToNextWeek = () => {
    const firstDayOfNextWeek = new Date(currentWeek[0]);
    firstDayOfNextWeek.setDate(firstDayOfNextWeek.getDate() + 7);
    setCurrentWeek(getWeekDates(firstDayOfNextWeek));
  };

  // Function to get the dates for a week given a date
  function getWeekDates(date) {
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1); // Adjust for Sunday

    const monday = new Date(date);
    monday.setDate(diff);

    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const nextDate = new Date(monday);
      nextDate.setDate(monday.getDate() + i);
      weekDates.push(nextDate);
    }

    return weekDates;
  }

  // Function to format a date as "Mon, Jan 1"
  function formatDate(date) {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  // Function to get shifts for a specific date
  function getShiftsForDate(date) {
    const dateString = date.toISOString().split('T')[0];
    return shifts.filter(shift => shift.date === dateString);
  }

  // Function to get shifts for a specific mover and date
  function getShiftsForMoverAndDate(moverId, date) {
    const dateString = date.toISOString().split('T')[0];
    return shifts.filter(shift => (shift.mover_id === moverId || shift.moverId === moverId) && shift.date === dateString);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shift Planner</h1>

      {/* Week navigation */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={goToPreviousWeek}
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
        >
          Previous Week
        </button>

        <h2 className="text-xl font-semibold">
          {formatDate(currentWeek[0])} - {formatDate(currentWeek[6])}
        </h2>

        <button
          onClick={goToNextWeek}
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
        >
          Next Week
        </button>
      </div>

      {/* Mover selector */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Select Mover (optional)
          </label>
          <div className="flex space-x-4">
            <button
              onClick={refreshData}
              className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
              title="Refresh movers list"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="ml-1">Refresh</span>
            </button>
            <a
              href="/add-movers"
              className="text-sm text-blue-500 hover:text-blue-700 flex items-center"
            >
              <span className="mr-1">{movers.length === 0 ? 'Add Placeholder Movers' : 'Add More Movers'}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </a>
          </div>
        </div>
        <select
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          value={selectedMover ? selectedMover.id : ''}
          onChange={(e) => {
            const moverId = e.target.value;
            const mover = movers.find(m => m.id === moverId);
            setSelectedMover(mover || null);
          }}
        >
          <option value="">All Movers</option>
          {movers.length > 0 ? (
            movers.map((mover) => (
              <option key={mover.id} value={mover.id}>
                {mover.first_name} {mover.last_name}
              </option>
            ))
          ) : (
            <option value="" disabled>No movers available</option>
          )}
        </select>
        {movers.length === 0 && (
          <p className="mt-2 text-sm text-red-500">
            No movers available. Please add placeholder movers first.
          </p>
        )}
      </div>

      {/* Weekly calendar */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-4">
          {/* Day headers */}
          {currentWeek.map((date) => (
            <div key={date.toISOString()} className="text-center">
              <div className="font-semibold mb-2">{formatDate(date)}</div>

              {/* Shifts for this day */}
              <div className="bg-gray-100 rounded-md p-4 min-h-[200px]">
                {selectedMover ? (
                  // Show shifts for selected mover
                  getShiftsForMoverAndDate(selectedMover.id, date).map((shift) => (
                  <div
                      key={shift.id}
                      className="bg-blue-500 text-white rounded-md p-2 mb-2 cursor-pointer"
                      onClick={() => handleEditShift(shift)}
                    >
                      <div className="font-semibold">{shift.profiles?.first_name} {shift.profiles?.last_name}</div>
                      <div className="text-sm">{shift.startTime} - {shift.endTime}</div>
                      <div className="text-xs text-blue-100">Status: {shift.status}</div>
                      <div className={`text-[11px] ${isShiftLate(shift) ? 'text-red-100' : 'text-blue-100'}`}>
                        {isShiftLate(shift) ? 'Late' : `Updated ${Math.round(getShiftStalenessMinutes(shift))}m ago`}
                      </div>
                    </div>
                  ))
                ) : (
                  // Show all shifts for this day
                  getShiftsForDate(date).map((shift) => (
                    <div
                      key={shift.id}
                      className="bg-blue-500 text-white rounded-md p-2 mb-2 cursor-pointer"
                      onClick={() => handleEditShift(shift)}
                    >
                      <div className="font-semibold">{shift.profiles?.first_name} {shift.profiles?.last_name}</div>
                      <div className="text-sm">{shift.startTime} - {shift.endTime}</div>
                      <div className="text-xs text-blue-100">Status: {shift.status}</div>
                      <div className={`text-[11px] ${isShiftLate(shift) ? 'text-red-100' : 'text-blue-100'}`}>
                        {isShiftLate(shift) ? 'Late' : `Updated ${Math.round(getShiftStalenessMinutes(shift))}m ago`}
                      </div>
                    </div>
                  ))
                )}

                {/* Add shift button */}
                <button
                  className="w-full mt-2 px-2 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors flex items-center justify-center"
                  onClick={() => handleAddShift(date)}
                >
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  Add Shift
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Shift form modal */}
      {showShiftForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold mb-4">
              {selectedShift ? 'Edit Shift' : 'Add New Shift'}
            </h2>

            <div className="space-y-4">
              {/* Mover selection */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Mover
                  </label>
                  {movers.length === 0 && (
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={refreshData}
                        className="text-xs text-gray-500 hover:text-gray-700 flex items-center"
                        title="Refresh movers list"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span className="ml-1">Refresh</span>
                      </button>
                      <a
                        href="/add-movers"
                        target="_blank"
                        className="text-xs text-blue-500 hover:text-blue-700 flex items-center"
                      >
                        <span className="mr-1">Add Movers</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
                <select
                  name="moverId"
                  value={newShift.moverId}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select a mover</option>
                  {movers.length > 0 ? (
                    movers.map((mover) => (
                      <option key={mover.id} value={mover.id}>
                        {mover.first_name} {mover.last_name}
                      </option>
                    ))
                  ) : (
                    <option value="" disabled>No movers available</option>
                  )}
                </select>
                {movers.length === 0 && (
                  <p className="mt-1 text-xs text-red-500">
                    No movers available. Please add placeholder movers first.
                  </p>
                )}
              </div>

              {/* Date selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={newShift.date}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              {/* Start time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  name="startTime"
                  value={newShift.startTime}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              {/* End time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Time
                </label>
                <input
                  type="time"
                  name="endTime"
                  value={newShift.endTime}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            {/* Form actions */}
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>

              {selectedShift && (
                <button
                  type="button"
                  onClick={deleteShift}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              )}

              <button
                type="button"
                onClick={handleSaveShift}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                {selectedShift ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiftPlanner;
