import { useState,useEffect } from "react";
import { fetchAPI } from "../api/api";

export default function TechnicianList({ categories, setSelectedTechnician }) {
  const [technicians, setTechnicians] = useState([])

  useEffect(() => {
    if (categories.length > 0) {
      const query = categories.join(",");
      fetchAPI(`/get/technician?category=${query}`).then(data =>
        setTechnicians(data)
      );
    } else {
      setTechnicians([]);
    }
  }, [categories]);

  if (categories.length === 0) return <p>Select categories to see technicians.</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {technicians.map(tech => (
        <div key={tech._id} className="p-4 border rounded shadow-sm">
          <p className="font-semibold">{tech.name}</p>
          <p className="text-sm text-gray-500">{tech.email}</p>
          <p className="text-sm text-gray-700">{tech.category}</p>
          <button
            className="btn mt-3 border rounded text-sm p-1"
            onClick={() => setSelectedTechnician(tech)}
          >
            View Slots
          </button>
        </div>
      ))}
    </div>
  );
}
