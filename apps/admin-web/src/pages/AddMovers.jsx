import { useState, useEffect } from 'react';
import { addPlaceholderMovers, placeholderMovers } from '../utils/addPlaceholderMovers';
import { getMovers } from '../utils/mockDatabase';

const AddMovers = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [moversExist, setMoversExist] = useState(false);

  // Check if movers already exist on component mount
  useEffect(() => {
    const checkMovers = () => {
      getMovers()
        .then((existingMovers) => {
          if (existingMovers.length > 0) {
            setMoversExist(true);
          }
        })
        .catch((error) => {
          console.error('Error checking movers', error);
        });
    };

    checkMovers();
  }, []);

  const handleAddMovers = async () => {
    setLoading(true);
    try {
      console.log('Adding placeholder movers...');
      const addResult = await addPlaceholderMovers();
      console.log('Result from adding movers:', addResult);

      // Check if movers were added successfully
      if (addResult.success && addResult.data && addResult.data.length > 0) {
        setMoversExist(true);
      }

      setResult(addResult);

      const currentMovers = await getMovers();
      console.log('Current movers in database after adding:', currentMovers);
    } catch (error) {
      console.error('Error adding movers:', error);
      setResult({ success: false, message: `Error: ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Add Placeholder Movers</h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Placeholder Movers</h2>

        <div className="mb-6">
          <p className="text-gray-700 mb-4">
            This utility will add the following placeholder movers to the database:
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
              <thead>
                <tr>
                  <th className="py-2 px-4 border-b text-left">Name</th>
                  <th className="py-2 px-4 border-b text-left">Email</th>
                  <th className="py-2 px-4 border-b text-left">Phone</th>
                  <th className="py-2 px-4 border-b text-left">Role</th>
                </tr>
              </thead>
              <tbody>
                {placeholderMovers.map((mover, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="py-2 px-4 border-b">{mover.first_name} {mover.last_name}</td>
                    <td className="py-2 px-4 border-b">{mover.email}</td>
                    <td className="py-2 px-4 border-b">{mover.phone}</td>
                    <td className="py-2 px-4 border-b">{mover.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <button
          onClick={handleAddMovers}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:bg-blue-300"
        >
          {loading ? 'Adding Movers...' : moversExist ? 'Add More Placeholder Movers' : 'Add Placeholder Movers'}
        </button>
      </div>

      {result && (
        <div className={`p-4 rounded-md mb-4 ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <p className="font-medium">{result.message}</p>
          {result.data && (
            <p className="mt-2">
              Added {result.data.length} movers to the database.
            </p>
          )}
        </div>
      )}

      <div className="mt-8">
        <a href="/shift-planner" className="text-blue-500 hover:underline">
          Go to Shift Planner
        </a>
      </div>
    </div>
  );
};

export default AddMovers;
