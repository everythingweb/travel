import React from 'react';
import flight from '../assets/emirateHero.png'

const HeroSection = () => {
  return (
    <section className="relative bg-white pb-16">
      {/* Navbar */}
      <nav className="relative container mx-auto px-6 py-4 flex items-center justify-between z-20">
        <div className="flex items-center">
          <a href="#" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-800">FliVain</span>
            <span className="text-sm text-gray-600">Flight Booking Agency</span>
          </a>
          <div className="hidden md:flex ml-10 space-x-8">
            <a href="#" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">Home</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">About</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Offers</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Seats</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Destinations</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="text-gray-600 hover:text-blue-600 hidden sm:block">Support</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 hidden sm:block">Language</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 hidden sm:block">Sign In</a>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Sign Up</button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hidden md:block">Contact</button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative container mx-auto px-6 pt-16 flex flex-col items-center justify-center text-center z-10">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Find And Book
        </h1>
        <h2 className="text-5xl font-bold text-gray-800 mb-8">
          A Great Experience
        </h2>

        {/* Airplane Image */}
        <div className="relative w-full max-w-4xl mx-auto mt-10 rounded-3xl overflow-hidden shadow-xl">
          <img
            src={flight} // Replace with your airplane image URL
            alt="Airplane flying in the sky"
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black opacity-10"></div>
        </div>
      </div>

      {/* Booking Form Tabs (simplified for hero section) */}
      <div className="absolute bottom-[-50px] left-1/2 transform -translate-x-1/2 w-full max-w-3xl bg-white p-2 rounded-xl shadow-lg flex justify-around items-center space-x-4 z-30">
        <button className="px-6 py-2 text-gray-600 rounded-lg hover:bg-gray-100">Economy</button>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md">Business Class</button>
        <button className="px-6 py-2 text-gray-600 rounded-lg hover:bg-gray-100">Fast Class</button>
      </div>
    </section>
  );
};

export default HeroSection;