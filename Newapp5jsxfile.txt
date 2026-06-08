import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(function() {
    fetchUsers();
  }, []);

  function fetchUsers() {
    fetch('http://localhost:3000/api/users')
      .then(function(response) {
        return response.json();
      })
      .then(function(data) {
        setUsers(data);
      });
  }

  function addUser() {
    if (name === '' || email === '' || password === '') {
      alert('Please fill in all fields!');
      return;
    }

    fetch('http://localhost:3000/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    })
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      alert(data.message);
      setName('');
      setEmail('');
      setPassword('');
      fetchUsers();
    });
  }

  function deleteUser(id) {
    fetch('http://localhost:3000/api/users/' + id, {
      method: 'DELETE'
    })
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      alert(data.message);
      fetchUsers();
    });
  }

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: '800px', margin: '50px auto', padding: '20px' }}>
      <h1 style={{ color: 'darkblue', textAlign: 'center' }}>User Management System</h1>

      <div style={{ background: '#f0f0f0', padding: '20px', borderRadius: '10px', marginBottom: '30px' }}>
        <h2 style={{ color: 'darkblue' }}>Add New User</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          style={{ width: '100%', padding: '10px', marginBottom: '10px', 
                  borderRadius: '5px', border: '2px solid #ccc', fontSize: '16px' }}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ width: '100%', padding: '10px', marginBottom: '10px', 
                  borderRadius: '5px', border: '2px solid #ccc', fontSize: '16px' }}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          style={{ width: '100%', padding: '10px', marginBottom: '10px', 
                  borderRadius: '5px', border: '2px solid #ccc', fontSize: '16px' }}
        />
        <button
          onClick={addUser}
          style={{ width: '100%', padding: '10px', background: 'darkblue', 
                  color: 'white', border: 'none', borderRadius: '5px', 
                  fontSize: '18px', cursor: 'pointer' }}>
          Add User
        </button>
      </div>

      <h2 style={{ color: 'darkblue' }}>Users List</h2>
      {users.map(function(user) {
        return (
          <div key={user.id} style={{ background: '#f0f0f0', padding: '20px', 
                                      borderRadius: '10px', marginBottom: '15px',
                                      display: 'flex', justifyContent: 'space-between',
                                      alignItems: 'center' }}>
            <div>
              <h3 style={{ color: 'darkblue', margin: 0 }}>{user.name}</h3>
              <p style={{ margin: '5px 0 0 0' }}>Email: {user.email}</p>
            </div>
            <button
              onClick={() => deleteUser(user.id)}
              style={{ padding: '10px 20px', background: 'red', 
                      color: 'white', border: 'none', borderRadius: '5px', 
                      cursor: 'pointer' }}>
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default App;
