import React, { useState } from 'react';

const AttendanceTracker = () => {
  const students = ['Alice', 'Bob', 'Charlie', 'David', 'Eva'];
  const [presentStudents, setPresentStudents] = useState([]);

  const handleCheckboxChange = (student) => {
    setPresentStudents((prev) =>
      prev.includes(student)
        ? prev.filter((name) => name !== student)
        : [...prev, student]
    );
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>Attendance Tracker</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map((student) => (
          <li key={student}>
            <label>
              <input
                type="checkbox"
                checked={presentStudents.includes(student)}
                onChange={() => handleCheckboxChange(student)}
              />
              {` ${student}`}
            </label>
          </li>
        ))}
      </ul>
      <h3>Total Present: {presentStudents.length}</h3>
    </div>
  );
};