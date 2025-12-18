import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ShiftPlanner from '../pages/ShiftPlanner';
import { supabase } from '../supabase';

// Mock Supabase
jest.mock('../supabase', () => ({
  supabase: {
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    gte: jest.fn().mockReturnThis(),
    lte: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    delete: jest.fn().mockReturnThis(),
  },
}));

// Mock data
const mockMovers = [
  { 
    id: '1', 
    firstName: 'John', 
    lastName: 'Doe', 
    email: 'john@example.com', 
    role: 'mover' 
  },
  { 
    id: '2', 
    firstName: 'Jane', 
    lastName: 'Smith', 
    email: 'jane@example.com', 
    role: 'mover' 
  },
];

const mockShifts = [
  {
    id: '1',
    moverId: '1',
    date: '2023-08-01',
    startTime: '09:00',
    endTime: '17:00',
    profiles: mockMovers[0],
  },
  {
    id: '2',
    moverId: '2',
    date: '2023-08-02',
    startTime: '10:00',
    endTime: '18:00',
    profiles: mockMovers[1],
  },
];

describe('ShiftPlanner Component', () => {
  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Mock Supabase responses
    supabase.from.mockImplementation((table) => {
      if (table === 'profiles') {
        return {
          select: jest.fn().mockReturnThis(),
          eq: jest.fn().mockReturnValue({ data: mockMovers, error: null }),
        };
      }
      if (table === 'shifts') {
        return {
          select: jest.fn().mockReturnThis(),
          gte: jest.fn().mockReturnThis(),
          lte: jest.fn().mockReturnValue({ data: mockShifts, error: null }),
          insert: jest.fn().mockReturnValue({ 
            data: [{ ...mockShifts[0], id: '3' }], 
            error: null,
            select: jest.fn().mockReturnThis(),
          }),
          update: jest.fn().mockReturnValue({ 
            data: [{ ...mockShifts[0], startTime: '10:00' }], 
            error: null,
            select: jest.fn().mockReturnThis(),
          }),
          delete: jest.fn().mockReturnValue({ error: null }),
          eq: jest.fn().mockReturnThis(),
        };
      }
      return {
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
      };
    });
  });

  test('renders the Shift Planner page', async () => {
    render(
      <BrowserRouter>
        <ShiftPlanner />
      </BrowserRouter>
    );
    
    // Check that the page title is rendered
    expect(screen.getByText('Shift Planner')).toBeInTheDocument();
    
    // Check that the week navigation is rendered
    expect(screen.getByText('Previous Week')).toBeInTheDocument();
    expect(screen.getByText('Next Week')).toBeInTheDocument();
    
    // Check that the mover selector is rendered
    expect(screen.getByText('Select Mover (optional)')).toBeInTheDocument();
    
    // Wait for the shifts to be loaded
    await waitFor(() => {
      expect(supabase.from).toHaveBeenCalledWith('shifts');
    });
  });

  test('allows adding a new shift', async () => {
    render(
      <BrowserRouter>
        <ShiftPlanner />
      </BrowserRouter>
    );
    
    // Wait for the shifts to be loaded
    await waitFor(() => {
      expect(supabase.from).toHaveBeenCalledWith('shifts');
    });
    
    // Find and click an "Add Shift" button
    const addButtons = screen.getAllByText('Add Shift');
    fireEvent.click(addButtons[0]);
    
    // Check that the shift form is displayed
    expect(screen.getByText('Add New Shift')).toBeInTheDocument();
    
    // Fill out the form
    fireEvent.change(screen.getByLabelText('Mover'), { 
      target: { value: '1' } 
    });
    
    fireEvent.change(screen.getByLabelText('Start Time'), { 
      target: { value: '09:00' } 
    });
    
    fireEvent.change(screen.getByLabelText('End Time'), { 
      target: { value: '17:00' } 
    });
    
    // Submit the form
    fireEvent.click(screen.getByText('Create'));
    
    // Check that the shift was created
    await waitFor(() => {
      expect(supabase.from).toHaveBeenCalledWith('shifts');
      expect(supabase.insert).toHaveBeenCalled();
    });
  });

  // Add more tests as needed for editing and deleting shifts
});
