import React from "react";
import Header from "../component/common/Header";
import Footer from "../component/common/Footer";
import Sidebar from "../component/common/Sidebar";

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 relative">
          {/* Background Image */}
          <div
            className="relative w-full h-[90vh] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
            }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>

            {/* Centered Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
              <h3 className="text-2xl italic text-red-300">The Venue is</h3>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                An Extraordinary Experience
              </h1>
              <p className="max-w-2xl text-lg md:text-xl leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Donec malesuada lorem maximus mauris scelerisque, at rutrum nulla dictum.
                Ut ac ligula sapien. Suspendisse cursus faucibus finibus.
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
