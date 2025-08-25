import { Wallet, Bus, CheckCircle } from "lucide-react";

export default function ReverseAuctionSection() {
  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-blue-50 py-16">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 flex items-center justify-center gap-2">
          <span className="text-3xl">💼</span>
          Why Choose Our Reverse Auction Platform?
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Unlock transparency, savings, and efficiency in transport procurement — whether you're a buyer or a transporter.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          {/* Card 1 */}
          <div className="p-6 rounded-xl shadow-md bg-blue-50 hover:shadow-lg transition">
            <div className="font-vibes text-2xl text-gray-900 ">February</div>
            <h3 className="mt-4 font-semibold text-blue-700 text-lg">💰 Cost Savings</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Buyers receive the best market rates through real-time competitive bidding.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-xl shadow-md bg-orange-50 hover:shadow-lg transition">
            <div className="text-3xl">🚌</div>
            <h3 className="mt-4 font-semibold text-orange-600 text-lg">⚖️ Fair Competition</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Transporters bid transparently with equal opportunity to win loads.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-xl shadow-md bg-green-50 hover:shadow-lg transition">
            <div className="text-3xl">✅</div>
            <h3 className="mt-4 font-semibold text-green-600 text-lg">📊 Smart Decisions</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Access insights and data to improve sourcing strategy and performance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
