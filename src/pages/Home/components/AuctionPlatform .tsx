
import auctionImg from "@/assets/7560.png"; // <- apni image ka path sahi karna

const AuctionPlatform = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 gap-10">
        
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Auction Platform
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            At Aquipso, we understand the importance of efficient procurement
            in the logistics and supply chain industry. That's why we offer
            three types of bidding on our platform to best accommodate your
            procurement needs. Don't settle for less – embrace the power of
            reverse auctions today!
          </p>
        </div>

        {/* Right Image */}
       <div className="md:w-1/2 flex justify-center">
  <div className="overflow-hidden rounded-2xl">
    <img
      src={auctionImg}
      alt="Auction Illustration"
      className="w-full max-w-sm md:max-w-full h-auto object-cover"
    />
  </div>
</div>
      </div>
    </section>
  );
};

export default AuctionPlatform;
