import { useEffect, useState } from 'react';

function App() {
  // step 1 : fetching the data
  //  step 2: Add Loading and Error Handling
  // step 3: Creating table layout and fetching data using (.map)

  // create state to store users

  const [users, setUsers] = useState([]); // store users
  const [loading, setLoading] = useState(true); // Track Loading
  const [error, setError] = useState(null); // track errors

  // fetch the data when component mounts

  useEffect(() => {
    fetchUsers();
  }, []);

  // create function to fetch data
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users/'
      );
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();

      // store data in state
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  console.log(users);
  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: 'red' }}>{error}</h2>;

  return (
    <div style={{ padding: '20px' }}>
      {/* <h1>{users}</h1> data fetched */}
      <h2>User Data Table </h2>
      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: 'collapse', width: '100%' }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.company.name}</td>
              <td>{user.address.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default App;
