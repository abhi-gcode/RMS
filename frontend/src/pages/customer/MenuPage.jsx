import React from "react";
import MenuDisplay from "../../component/customer/MenuDisplay";
import OrderCart from "../../component/customer/OrderCart";

const MenuPage = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left section: menu items */}
      <div className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">Our Menu</h1>
        <MenuDisplay />
      </div>

      {/* Right section: order cart */}
      <div className="w-96 border-l bg-white shadow-lg p-6">
        <OrderCart />
      </div>
    </div>
  );
};

export default MenuPage;
