
import React from 'react';

function App() {
  const name = "Laiba";
  const course = "Computer Science";
  const isStudent = true;

  return (
    <>
      <div className="card">
        <h1>Student Profile</h1>

        <img
          src="https://via.placeholder.com/100"
          alt="Profile"
        />

        <h2>Hello, {name}!</h2>
        <p>Course: {course}</p>

        <p>
          Status: {isStudent ? "Active Student" : "Not Enrolled"}
        </p>

        <button className="btn">View Profile</button>
      </div>
    </>
  );
}

export default App;