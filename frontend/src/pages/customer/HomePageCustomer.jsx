import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../component/common/Header';
import Footer from '../../component/common/Footer';

const HomePageCustomer = () => {
  const navigate = useNavigate();

  const handleBookTableClick = () => {
    navigate('/booking');
  };

  const handleViewMenuClick = () => {
    navigate('/menu');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="relative h-[80vh] bg-cover bg-center flex items-center justify-center text-white"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight animate-fade-in-up">
              Taste the Extraordinary
            </h1>
            <p className="mt-4 text-lg md:text-xl font-medium text-gray-200 animate-fade-in-up delay-200">
              Discover a culinary journey unlike any other.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={handleViewMenuClick}
                className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-700 transition-colors transform hover:scale-105"
              >
                View Menu
              </button>
              <button 
                onClick={handleBookTableClick}
                className="bg-white text-orange-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
              >
                Book a Table
              </button>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section className="py-20 px-4 md:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-white p-8 rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300">
                <div className="text-orange-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c1.657 0 3 1.343 3 3v4a3 3 0 01-6 0v-4c0-1.657 1.343-3 3-3z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 01-8 0" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Exquisite Dishes</h3>
                <p className="mt-2 text-gray-600">
                  Our chefs craft each meal with passion, using the finest and freshest ingredients.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300">
                <div className="text-orange-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.16-2.268m-6.32 2.268L12 14l-6.16-3.422m-6.32-2.268a12.083 12.083 0 01.16 2.268m6.32-2.268L12 14" />
                    <path d="M12 16a2 2 0 100-4 2 2 0 000 4z" />
                    <path d="M12 14v10M4 14v6M20 14v6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Unmatched Ambiance</h3>
                <p className="mt-2 text-gray-600">
                  A perfect blend of modern elegance and cozy comfort for an unforgettable dining experience.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300">
                <div className="text-orange-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 9l-5 5-5-5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 110-18 9 9 0 010 18z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Seamless Service</h3>
                <p className="mt-2 text-gray-600">
                  Our dedicated staff provides attentive service, ensuring your visit is flawless from start to finish.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePageCustomer;