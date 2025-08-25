import { Button } from "@/components/ui/button";
import { TrendingUp, MapPin, Package, Star, ArrowUp} from "lucide-react";
import warehouseImg from "../../../assets/warehouse img.jpg";
import shopify from "../../../assets/shopify.png";

const HeroSection = () => {
  return (
    <section className="py-20 lg:py-30 bg-white font-inter">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Marketing Content */}
          <div className="text-left">
            <h1 className="text-4xl lg:text-4xl font-display text-teal-600 mb-6 leading-tight">
              E-AUCTION PLATFORM
              <br />
              <span className="text-teal-600">FOR TRANSPORTERS</span>
            </h1>
            <p className="text-xl font-subheading text-gray-700 mb-8 leading-relaxed">
              Cut Your Freight Costs. Boost Your Profits
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" variant="outline" className="border-blue-600 text-black-200 hover:bg-blue-50 text-lg px-8 py-3 font-subheading">
                Get Your Trial
              </Button>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 font-subheading">
                Book a Demo
              </Button>
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-2">
             <div className="flex flex-col items-center gap-2">
  {/* Shopify App Store text */}
<h3 className="text-lg font-semibold flex items-center gap-2">
  <img src={shopify} alt="Shopify" className="w-6 h-6" />
  <span  className="text-lg font-bold">shopify</span> 
  <span className="text-gray-600 font-normal">app store</span>
</h3>

  {/* Stars + Rating ek hi line me */}
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
    ))}
    <span className="text-sm font-medium text-gray-700">5.0</span>
  </div>
</div>
 </div>
              {/* Divider */}
              <div className="hidden sm:block h-15 w-px bg-gray-400"></div>
<div className="flex flex-col items-center gap-2">
  {/* Gartner text */}
  <div >
    <span className="text-lg font-bold">Gartner</span>
  </div>

  {/* Stars + Rating ek hi line me */}
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ))}
    <span className="text-sm font-medium text-gray-700 ml-1">4.5</span>
  </div>
</div>

            </div>
          </div>
          
          {/* Right Side - Dashboard Widgets */}
          <div className="relative">
            {/* Central Warehouse Illustration */}
       <div className="relative w-full h-54 md:h- rounded-2xl border border-blue-200 mb-6 overflow-hidden">
<img src={warehouseImg} alt="Logistics Warehouse" className="w-full h-full object-cover" />
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white">
    <p className="text-lg font-subheading">Logistics Warehouse</p>
    <p className="text-sm font-body">E-Auction Platform</p>
  </div>
</div>


            {/* Top Left Widget - Recent Orders */}
           <div className="hidden md:block absolute top-0 left-0 w-44 bg-blue-600 text-white rounded-lg p-3 shadow-md">
  <div className="flex items-center justify-between mb-2">
    <h3 className="font-subheading text-sm">Recent Orders</h3>
    <TrendingUp className="w-4 h-4" />
  </div>
  <div className="space-y-1.5 mb-2">
    <div className="flex justify-between text-xs font-body">
      <span>Active</span>
      <span className="font-heading">720</span>
    </div>
    <div className="flex justify-between text-xs font-body">
      <span>Pending</span>
      <span className="font-heading">120</span>
    </div>
    <div className="flex justify-between text-xs font-body">
      <span>Accepted</span>
      <span className="font-heading">450</span>
    </div>
  </div>
  <div className="bg-blue-500 rounded-md p-1.5">
    <div className="flex items-center justify-between text-xs font-body">
      <span>July</span>
      <span className="flex items-center gap-1 text-green-300 font-medium">
        <ArrowUp className="w-3 h-3" />
        40%
      </span>
    </div>
    <div className="w-full bg-blue-400 rounded-full h-1.5 mt-1">
      <div className="bg-green-400 h-1.5 rounded-full" style={{ width: '70%' }}></div>
    </div>
  </div>
</div>


            {/* Top Right Widget - Tracking */}
            <div className="hidden md:block absolute top-0 right-0 w-44 bg-blue-600 text-white rounded-md p-2 shadow-md">
  <div className="flex items-center justify-between mb-1">
    <h3 className="font-subheading text-xs">Tracking</h3>
    <button className="bg-green-500 text-white text-[9px] px-1 py-0.5 rounded">
      Avl
    </button>
  </div>

  <div className="space-y-0.5 mb-1">
    <div className="flex justify-between text-[10px] font-body">
      <span>Arriving</span>
      <span className="text-blue-200">17 May, 18:00</span>
    </div>
    <div className="flex justify-between text-[10px] font-body">
      <span>In-transit</span>
      <span className="text-blue-200">17 May, 19:00</span>
    </div>
    <div className="flex justify-between text-[10px] font-body">
      <span>Out</span>
      <span className="text-blue-200">19 May, 10:00</span>
    </div>
    <div className="flex justify-between text-[10px] font-body">
      <span>Delivered</span>
      <span className="text-blue-200">19 May, 01:00</span>
    </div>
  </div>

  <div className="flex items-center gap-1 text-[10px] font-body">
    <MapPin className="w-3 h-3" />
    <span>Route A002</span>
  </div>
</div>


            {/* Bottom Widget - Shipments */}
            <div className="hidden md:block absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 bg-blue-600 text-white rounded-lg p-3 shadow-md">
  <div className="flex items-center justify-between mb-2">
    <h3 className="font-subheading text-sm">Shipments</h3>
    <button className="bg-blue-500 text-white text-[10px] px-1.5 py-0.5 rounded">
      View
    </button>
  </div>

  <div className="flex items-center gap-3">
    <div className="flex-1 text-center">
      <div className="text-xl font-heading">1,55,130</div>
      <div className="text-[11px] text-blue-200 font-body">Shipments</div>
    </div>

    <div className="flex-1 space-y-0.5 text-[11px] font-body">
      <div className="flex justify-between">
        <span>Shipped</span>
        <span className="font-heading">1,55k</span>
      </div>
      <div className="flex justify-between">
        <span>In-transit</span>
        <span className="font-heading">54k</span>
      </div>
      <div className="flex justify-between">
        <span>RTO</span>
        <span className="font-heading">12</span>
      </div>
      <div className="flex justify-between">
        <span>Ready</span>
        <span className="font-heading">110k</span>
      </div>
      <div className="flex justify-between">
        <span>Delivered</span>
        <span className="font-heading">33k</span>
      </div>
      <div className="flex justify-between">
        <span>Cancel</span>
        <span className="font-heading">21</span>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;