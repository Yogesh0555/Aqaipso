import { useState } from "react";

import auctionPlatformImg from "@/assets/auction-platform.jpg";
import heroLogisticsImg from "@/assets/hero-logistics.jpg";
import teamCollaborationImg from "@/assets/team-collaboration.jpg";
import procurementTransformImg from "@/assets/procurement-transform.jpg";
import { Award } from "lucide-react";

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState("spot");

  const tabs = [
    {
      id: "spot",
      title: "Spot Auction",
      desc: "Discover Spot Auction: Revolutionize logistics with competitive pricing, flexible capacity management, and a vast carrier network for efficient shipping. Propel your business forward today.",
      img: auctionPlatformImg,
    },
    {
      id: "reverse",
      title: "Reverse Auction",
      desc: "Reverse auctions transform logistics procurement: Suppliers compete, costs drop; no more individual negotiations. Boost innovation, transparency, efficiency with eParivahan's tailored bidding.",
      img: procurementTransformImg,
    },
    {
      id: "transporter",
      title: "Transporter Pool",
      desc: "Our extensive network of logistics partners from across India ensures access to real-time updates on rates from multiple bidders, participating in reverse auction resulting in optimised price.",
      img: teamCollaborationImg,
    },
    {
      id: "bidding",
      title: "Competitive Bidding",
      desc: "The bidding process becomes comparative, lowering freight costs and making vehicle procurement hassle-free for clients.",
      img: heroLogisticsImg,
    },
  ];

  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="w-full flex flex-col md:flex-row items-center md:items-start md:space-x-10 px-6 md:px-16 py-12 font-inter">
      {/* Left Side - Image */}
      <div className="md:w-1/2 flex justify-center">
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={activeContent.img}
            alt={activeContent.title}
            className="max-w-full h-80 object-cover"
          />
        </div>
      </div>

      {/* Right Side - Tabs */}
      <div className="md:w-1/2 mt-8 md:mt-0">
        <h2 className="text-2xl font-heading mb-6">Features and Process</h2>

        <div className="space-y-6">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer border-b pb-3 ${
                activeTab === tab.id ? "text-blue-600" : "text-gray-800"
              }`}
            >
                <h3 className="text-lg font-subheading flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                {tab.title}
              </h3>
              {activeTab === tab.id && (
                <p className="text-gray-600 text-sm font-body mt-1">{tab.desc}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
