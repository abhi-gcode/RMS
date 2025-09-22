import React, { useState } from "react";

const categories = ["Starters", "Main Course", "Desserts", "Beverages"];

const items = {
  Starters: [
    { id: 1, name: "Spring Rolls", price: 120 },
    { id: 2, name: "Garlic Bread", price: 90 },
  ],
  "Main Course": [
    { id: 3, name: "Paneer Butter Masala", price: 250 },
    { id: 4, name: "Veg Biryani", price: 220 },
  ],
  Desserts: [
    { id: 5, name: "Gulab Jamun", price: 100 },
    { id: 6, name: "Ice Cream", price: 80 },
  ],
  Beverages: [
    { id: 7, name: "Cold Coffee", price: 150 },
    { id: 8, name: "Lemonade", price: 70 },
  ],
};

const MenuDisplay = () => {
  const [selectedCategory, setSelectedCategory] = useState("Starters");

  return (
    <div className="flex">
      {/* Sidebar categories */}
      <div className="w-48 border-r pr-4">
        <h2 className="font-semibold text-lg mb-2 text-gray-700">Categories</h2>
        <ul>
          {categories.map((cat) => (
            <li
              key={cat}
              className={`cursor-pointer py-2 px-3 rounded-md mb-1 ${
                selectedCategory === cat
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Items grid */}
      <div className="flex-1 pl-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          {selectedCategory}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {items[selectedCategory].map((item) => (
            <div
              key={item.id}
              className="p-4 bg-white shadow rounded-lg border hover:shadow-md"
            >
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-gray-600">₹{item.price}</p>
              <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuDisplay;
