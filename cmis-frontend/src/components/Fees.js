import React, { useEffect, useState } from 'react';

const Fees = () => {
  const [fees, setFees] = useState([]);

  useEffect(() => {
    import('../data/fees.json').then(data => setFees(data.default || data));
  }, []);

  return (
    <div className="table-container">
      <h2>Fee Details</h2>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Paid</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          {fees.map((item, idx) => (
            <tr key={idx}>
              <td>{item.name}</td>
              <td>{item.paid}</td>
              <td>{item.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Fees;
