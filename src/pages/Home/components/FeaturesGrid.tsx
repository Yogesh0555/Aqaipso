import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-400 py-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
        {/* Left Side Content */}
        <div className="md:w-1/2 text-white space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Ready to Transform Your <br /> Procurement Process?
          </h1>
          <p className="text-lg opacity-90">
            Take the first step towards smarter, more efficient strategic
            sourcing and capex management.
          </p>
          <button className="px-6 py-3 bg-blue-800 hover:bg-blue-900 rounded-lg shadow-lg font-semibold transition">
            Book A Demo
          </button>
        </div>

        {/* Right Side Images */}
        <div className="md:w-1/2 relative mt-12 md:mt-0 flex justify-center">
          {/* Background Cards */}
          <div className="hidden md:block absolute top-6 right-10 bg-white shadow-xl rounded-xl p-4 w-60">
            <h3 className="font-semibold text-gray-800">Team Members</h3>
            <div className="flex mt-2 -space-x-2">
              <img
                src="https://randomuser.me/api/portraits/women/1.jpg"
                alt="user1"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://randomuser.me/api/portraits/men/2.jpg"
                alt="user2"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://randomuser.me/api/portraits/men/3.jpg"
                alt="user3"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            </div>
          </div>

          <div className="hidden md:block absolute top-32 left-2 bg-white shadow-xl rounded-xl p-4 w-64">
            <h3 className="font-semibold text-gray-700">Dashboard</h3>
            <ul className="text-gray-600 mt-2 space-y-1 text-sm">
              <li>📊 Projects</li>
              <li>👥 My Team</li>
            </ul>
          </div>

          <div className="hidden md:block absolute bottom-10 right-0 bg-white shadow-xl rounded-xl p-4 w-72">
            <h3 className="font-semibold text-gray-700">AI Recommendations</h3>
            <p className="text-gray-600 text-sm mt-2">
              Tender Summary for Cafe-Paris
            </p>
            <div className="flex justify-between items-center mt-2">
              <span className="font-semibold text-gray-800">Cafe-Paris</span>
              <span className="text-red-500 font-bold">High Risk</span>
            </div>
            <button className="mt-3 bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600">
              Send
            </button>
          </div>

          {/* Chart Image (replace with real chart image if you have one) */}
          <img
            src="https://quickchart.io/chart?c={type:'doughnut',data:{labels:['Fire Services','Electric'],datasets:[{data:[17.4,27.8]}]}}"
            alt="Chart"
            className="w-48 md:w-64 rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
