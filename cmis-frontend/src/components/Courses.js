import React, { useEffect, useState } from 'react';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    import('../data/courses.json').then(data => setCourses(data.default || data));
  }, []);

  return (
    <div className="table-container">
      <h2>Course Details</h2>
      <table>
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((item, idx) => (
            <tr key={idx}>
              <td>{item.name}</td>
              <td>{item.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Courses;
