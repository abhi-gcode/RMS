import React from "react";

const OrderCart = () => {
  // Dummy cart items (later replace with state management)
  const cart = [
    { id: 1, name: "Spring Rolls", qty: 2, price: 120 },
    { id: 3, name: "Paneer Butter Masala", qty: 1, price: 250 },
  ];

  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800">Your Cart</h2>
      <div className="space-y-3">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <h3 className="font-semibold text-gray-700">{item.name}</h3>
              <p className="text-sm text-gray-500">
                Qty: {item.qty} × ₹{item.price}
              </p>
            </div>
            <p className="font-semibold text-gray-800">
              ₹{item.qty * item.price}
            </p>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 border-t pt-4">
        <h3 className="text-lg font-bold text-gray-800">Total: ₹{total}</h3>
        <button className="mt-3 w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
          Place Order
        </button>
      </div>
    </div>
  );
};

export default OrderCart;
