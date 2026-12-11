
import React, { useEffect, useState } from "react";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function loadStudents() {
    const response = await fetch("/api/students");
    setStudents(await response.json());
  }

  async function addStudent(e) {
    e.preventDefault();

    const response = await fetch("/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email })
    });

    if (response.ok) {
      setName("");
      setEmail("");
      loadStudents();
    } else {
      alert("Unable to add student");
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>
        <input
          placeholder="Student Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <button type="submit">Add Student</button>
      </form>

      <h2>Students List</h2>

      {students.map(student => (
        <p key={student.id}>
          {student.name} - {student.email}
        </p>
      ))}
    </div>
  );
}
