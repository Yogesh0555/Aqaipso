

const Features = () => {
  return (
    <section className="py-8 md:py-12 bg-gradient-to-b from-white to-blue-50">
     

      {/* Steps Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto px-4">
        {/* Step 1 */}
        <div className="bg-blue-100 rounded-lg p-4 md:p-6 flex flex-col items-center shadow">
          <div className="flex items-center justify-center w-10 h-12 md:w-12 md:h-12 rounded-full bg-blue-500 text-white text-4xl leading-none">+</div>
          <div className="font-bold text-blue-900 text-base md:text-lg mb-1 mt-2 md:mt-0 text-center">Post Load Requirement</div>
          <p className="text-gray-700 text-xs md:text-sm text-center">
            Raise requisitions for carriers via Email, SMS, or WhatsApp. Reach empaneled transporters instantly.
          </p>
        </div>
        {/* Step 2 */}
        <div className="bg-purple-100 rounded-lg p-4 md:p-6 flex flex-col items-center shadow">
          <div className="text-3xl md:text-4xl mb-2">🗄️</div>
          <div className="font-bold text-purple-700 text-base md:text-lg mb-1 text-center">Reverse Auction</div>
          <p className="text-gray-700 text-xs md:text-sm text-center">
            AI-based reverse auctions enable cost savings through live competition and smart automation.
          </p>
        </div>
        {/* Step 3 */}
        <div className="bg-orange-100 rounded-lg p-4 md:p-6 flex flex-col items-center shadow">
          <div className="text-3xl md:text-4xl mb-2">⭐</div>
          <div className="font-bold text-orange-600 text-base md:text-lg mb-1 text-center">Receive Bids</div>
          <p className="text-gray-700 text-xs md:text-sm text-center">
            Carriers submit spot bids online. Transparent bidding with audit logs and vendor analytics.
          </p>
        </div>
        {/* Step 4 */}
        <div className="bg-green-100 rounded-lg p-4 md:p-6 flex flex-col items-center shadow">
          <div className="text-3xl md:text-4xl mb-2">📊</div>
          <div className="font-bold text-green-700 text-base md:text-lg mb-1 text-center">Make Informed Decisions</div>
          <p className="text-gray-700 text-xs md:text-sm text-center">
            Access reports, bid history, and trends to assign the best transporter confidently and quickly.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;