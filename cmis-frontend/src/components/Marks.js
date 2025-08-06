import React, { useEffect, useState } from 'react';

const Marks = () => {
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    import('../data/marks.json').then(data => setMarks(data.default || data));
  }, []);

  return (
    <div className="table-container">
      <h2>Student Marks</h2>
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {marks.map((item, idx) => (
            <tr key={idx}>
              <td>{item.subject}</td>
              <td>{item.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Marks;
