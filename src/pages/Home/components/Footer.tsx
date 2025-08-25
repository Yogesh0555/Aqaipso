
import { FaFacebook, FaLinkedin, FaYoutube, FaXTwitter } from "react-icons/fa6";
import getapp from "@/assets/getapp.png";
import capterra from "@/assets/capterra.png";
import software from "@/assets/SoftwareAdvice.png";
import shopify from "@/assets/FindShopify.png";
const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-blue-50 via-[#f3f4fa] to-blue-50 py-4  border-t-2 border-black-00">

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          
          {/* ---- Left Section ---- */}
          <div>
            {/* Logo Ellipse */}
            <div className="flex items-center justify-start mb-6">
              <svg
                width="180"
                height="70"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="90"
                  cy="35"
                  rx="85"
                  ry="28"
                  fill="white"
                  stroke="#00AEEF"
                  strokeWidth="1.5"
                />
                <text
                  x="50%"
                  y="50%"
                  fontSize="26"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="dodgerblue"
                >
                  Aquipso
                </text>
              </svg>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4 mb-4">
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <FaFacebook className="w-5 h-5 text-blue-600" />
              </a>
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <FaLinkedin className="w-5 h-5 text-blue-700" />
              </a>
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <FaYoutube className="w-5 h-5 text-red-600" />
              </a>
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <FaXTwitter className="w-5 h-5 text-black" />
              </a>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">
              Smarter & Simplified Shipping. A Unified Shipping API Platform
              enabling Businesses to reduce manual efforts, errors by 80% &
              improve overall Supply Chain efficiency.
            </p>
          </div>

          {/* ---- Company ---- */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black">Contact</a></li>
              <li><a href="#" className="hover:text-black">Careers</a></li>
              <li><a href="#" className="hover:text-black">Join as Transporter</a></li>
              <li><a href="#" className="hover:text-black">Join as Auctioneer</a></li>
              <li><a href="#" className="hover:text-black">Login</a></li>
            </ul>
          </div>

          {/* ---- Platform ---- */}
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black">E-Auction / Freight Sourcing</a></li>
              <li><a href="#" className="hover:text-black">Transporter Management</a></li>
              <li><a href="#" className="hover:text-black">Real-Time Bidding</a></li>
              <li><a href="#" className="hover:text-black">Reports & Analytics</a></li>
              <li><a href="#" className="hover:text-black">Security & Compliance</a></li>
            </ul>
          </div>

          {/* ---- Industries ---- */}
          <div>
            <h3 className="font-semibold mb-4">Industries</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black">Manufacturing & Heavy Equipment</a></li>
              <li><a href="#" className="hover:text-black">FMCG & Consumer Goods</a></li>
              <li><a href="#" className="hover:text-black">Chemicals & PVC</a></li>
              <li><a href="#" className="hover:text-black">Electricals & Construction</a></li>
              <li><a href="#" className="hover:text-black">Agriculture & Animal Feed</a></li>
            </ul>
          </div>
        </div>

   <div className="flex justify-start items-center space-x-6 py-6 ml-0 -mt-4">
      <img src={getapp} alt="GetApp" className="h-20 w-auto object-contain" />
      <img src={capterra} alt="Capterra" className="h-16 w-auto object-contain" />
      <img src={software} alt="Software Advice" className="h-10 w-auto object-contain" />
      <img src={shopify} alt="Shopify App Store" className="h-8 w-auto object-contain" />
    </div>


        {/* ---- Bottom Section ---- */}
        <div className="pt-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © 2025 Aquipso I Powered By MKP IT Solutions All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
            <a href="#" className="hover:txt-black">Terms And Conditions</a>
            <a href="#" className="hover:text-black">Global Privacy Policy</a>
            <a href="#" className="hover:text-black">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
