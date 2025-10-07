import React, { useState } from "react";

export default function App() {
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  // Array to store all submitted entries
  const [entries, setEntries] = useState([]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.course) {
      alert("Please fill all fields!");
      return;
    }

    setEntries((prev) => [...prev, formData]); // Add entry
    setFormData({ name: "", email: "", course: "" }); // Reset form
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-blue-400">
        React Form with Table
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-6 rounded-lg shadow-md space-y-4"
      >
        <div>
          <label className="block mb-1 font-semibold">Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border border-gray-700 rounded bg-gray-800 text-gray-200"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border border-gray-700 rounded bg-gray-800 text-gray-200"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Course:</label>
          <input
            type="text"
            name="course"
            value={formData.course}
            onChange={handleChange}
            className="w-full p-2 border border-gray-700 rounded bg-gray-800 text-gray-200"
            placeholder="Enter course"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>

      {/* Table */}
      {entries.length > 0 && (
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full border border-gray-700">
            <thead className="bg-gray-800">
              <tr>
                <th className="border px-4 py-2">#</th>
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Email</th>
                <th className="border px-4 py-2">Course</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={index} className="text-center odd:bg-gray-900 even:bg-gray-800">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{entry.name}</td>
                  <td className="border px-4 py-2">{entry.email}</td>
                  <td className="border px-4 py-2">{entry.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
