const categories = ["cat 1", "cat 2", "cat 3"];

export default function CategorySelector({ selectedCategories, setSelectedCategories }) {
  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  return (
    <div className="flex gap-3 mb-6">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => toggleCategory(cat)}
          className={`px-4 py-2 rounded border font-medium
            ${selectedCategories.includes(cat)
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
