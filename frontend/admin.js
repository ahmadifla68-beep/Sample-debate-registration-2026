import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Admin() {
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/participants')
      .then(res => setList(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Participant List ({list.length} / 150)</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {list.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;