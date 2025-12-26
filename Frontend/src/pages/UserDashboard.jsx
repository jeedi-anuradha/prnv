import { useState } from "react";
import CategorySelector from "../components/CategorySelector";
import TechnicianList from "../components/TechnicianList";
import Calender from "../components/Calender";

export default function UserDashboard() {
  const [categories, setCategories] = useState([]);
  const [selectedTechnician, setSelectedTechnician] = useState(null)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Select Categories</h2>

      <CategorySelector
        selectedCategories={categories}
        setSelectedCategories={setCategories}
      />

      <TechnicianList categories={categories} setSelectedTechnician={setSelectedTechnician} />

      {selectedTechnician && (
        <div className="mt-6">
          <h3 className="text-xl font-bold mb-2">
            Available Slots for {selectedTechnician.name}
          </h3>
          <Calender technicianId={selectedTechnician._id} />
        </div>
      )}
    </div>
  );
}
