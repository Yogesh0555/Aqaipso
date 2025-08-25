import { Button } from "@/components/ui/button";
import { Truck, Package, Building2, Lock, TrendingUp, Clock, Shield, Star } from "lucide-react";

export default function SmarterAuction() {
  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-6 font-inter">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Truck className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display text-blue-900">
              Power Your Logistics with Smarter Auctions
            </h1>
          </div>
          <p className="text-xl font-subheading text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Join India's leading reverse auction platform designed to simplify and optimize transport procurement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-start">
          {/* Left Card - Transporters */}
          <div className="bg-gradient-to-br from-teal-50 to-emerald-100 rounded-2xl p-8 shadow-xl border border-teal-200 h-full">
            <div className="text-center h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-8 h-8 text-amber-600" />
                </div>
                <h2 className="text-3xl font-heading text-teal-800 mb-4">Transporters</h2>
                <p className="text-gray-700 text-lg font-body mb-8 leading-relaxed">
                  Register today to bid on live freight opportunities and grow your transport business.
                </p>
              </div>
              <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-subheading text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                  <Truck className="w-4 h-4 text-white" />
                </div>
                Transporter Registration
              </button>
            </div>
          </div>

          {/* Middle Card - Auctioneers */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-100 rounded-2xl p-8 shadow-xl border border-orange-200 h-full">
            <div className="text-center h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building2 className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-heading text-orange-800 mb-4">Auctioneers</h2>
                <p className="text-gray-700 text-lg font-body mb-8 leading-relaxed">
                  Login or register to create transport auction requests and unlock competitive vendor pricing.
                </p>
              </div>
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-subheading text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
                <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full flex items-center justify-center">
                  <Lock className="w-4 h-4 text-white" />
                </div>
                Auctioneer Login / Register
              </button>
            </div>
          </div>

          {/* Right Card - Statistics (Smaller) */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 shadow-xl border border-purple-200 h-full">
            <div className="grid grid-cols-2 gap-4 h-full">
              {/* Top Left - Freight Cost Savings */}
              <div className="text-center p-4 bg-white/50 rounded-xl border border-purple-200 flex flex-col justify-center">
                <div className="text-3xl font-heading text-purple-800 mb-2">9%</div>
                <div className="text-xs font-subheading text-orange-600 uppercase tracking-wide">
                  Freight Cost Savings
                </div>
              </div>

              {/* Top Right - Tender Finalization */}
              <div className="text-center p-4 bg-white/50 rounded-xl border border-purple-200 flex flex-col justify-center">
                <div className="text-3xl font-heading text-purple-800 mb-2">25%</div>
                <div className="text-xs font-subheading text-blue-600 uppercase tracking-wide">
                  Tender Finalization
                </div>
              </div>

              {/* Bottom Left - On-time Vehicle Placement */}
              <div className="text-center p-4 bg-white/50 rounded-xl border border-purple-200 flex flex-col justify-center">
                <div className="text-3xl font-heading text-purple-800 mb-2">87%</div>
                <div className="text-xs font-subheading text-blue-600 uppercase tracking-wide">
                  On-time Vehicle Placement
                </div>
              </div>

              {/* Bottom Right - Transparency */}
              <div className="text-center p-4 bg-white/50 rounded-xl border border-purple-200 flex flex-col justify-center">
                <div className="text-3xl font-heading text-purple-800 mb-2">100%</div>
                <div className="text-xs font-subheading text-blue-600 uppercase tracking-wide">
                  Transparency
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
