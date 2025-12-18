import { v4 as uuidv4 } from 'uuid';
import { getMovers, addMovers } from './mockDatabase';

// Placeholder movers data
const placeholderMovers = [
  {
    id: uuidv4(),
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@utrucking.com',
    phone: '555-123-4567',
    role: 'mover',
    avatar_url: null
  },
  {
    id: uuidv4(),
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@utrucking.com',
    phone: '555-987-6543',
    role: 'mover',
    avatar_url: null
  },
  {
    id: uuidv4(),
    first_name: 'Michael',
    last_name: 'Johnson',
    email: 'michael.johnson@utrucking.com',
    phone: '555-456-7890',
    role: 'mover',
    avatar_url: null
  },
  {
    id: uuidv4(),
    first_name: 'Emily',
    last_name: 'Williams',
    email: 'emily.williams@utrucking.com',
    phone: '555-789-0123',
    role: 'mover',
    avatar_url: null
  },
  {
    id: uuidv4(),
    first_name: 'David',
    last_name: 'Brown',
    email: 'david.brown@utrucking.com',
    phone: '555-234-5678',
    role: 'mover',
    avatar_url: null
  }
];

// Function to add placeholder movers to the database
export const addPlaceholderMovers = async () => {
  try {
    // Get existing movers
    const existingMovers = await getMovers();

    // Filter out movers that already exist
    const existingEmails = existingMovers.map(mover => mover.email);
    const newMovers = placeholderMovers.filter(mover => !existingEmails.includes(mover.email));

    if (newMovers.length === 0 && existingMovers.length > 0) {
      console.log('No new movers to add. Placeholder movers already exist.');
      return { success: true, message: 'No new movers to add. Placeholder movers already exist.' };
    }

    // Add new movers
    const addedMovers = await addMovers(newMovers);

    console.log(`Successfully added ${addedMovers.length} placeholder movers.`);
    return {
      success: true,
      data: addedMovers,
      message: `Successfully added ${addedMovers.length} placeholder movers.`
    };
  } catch (error) {
    console.error('Error adding placeholder movers:', error);
    return { success: false, error, message: `Error adding placeholder movers: ${error.message}` };
  }
};

// Export the placeholder movers for testing
export { placeholderMovers };
