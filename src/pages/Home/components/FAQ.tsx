import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is a Reverse Auction?",
      answer:
        "A reverse auction is a procurement method where suppliers compete by offering progressively lower prices for your logistics requirements. Unlike traditional auctions where prices go up, in reverse auctions, prices come down, ensuring you get the best possible rates for your transportation needs.",
    },
    {
      question: "How does a traditional tender work?",
      answer:
        "Traditional tender is a formal bidding process where you post your requirements and suppliers submit their proposals within a specified timeframe. Suppliers can't see other bids, and you evaluate all proposals based on your criteria including price, service quality, and delivery terms.",
    },
    {
      question:
        "What are the key differences between reverse auctions and traditional tenders?",
      answer:
        "Reverse auctions are dynamic with real-time bidding and transparent pricing, leading to faster decisions and typically lower costs. Traditional tenders are static with sealed bids, offering more detailed proposals but taking longer to complete. Reverse auctions work best for standardized services, while tenders suit complex requirements.",
    },
    {
      question: "What are the benefits of using reverse auctions?",
      answer:
        "Reverse auctions provide quick turnaround times, significant cost savings, increased supplier competition, and real-time market pricing.",
    },
    {
      question: "When should a business use a traditional tender?",
      answer:
        "Traditional tenders are ideal for complex logistics requirements, long-term contracts, specialized services, high-value shipments, or when you need to evaluate suppliers based on multiple criteria beyond just price.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left Section - FAQs */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-6">
              FAQs
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 text-base md:text-lg">
                      {faq.question}
                    </span>
                    {openIndex === index ? (
                      <ChevronUp className="h-5 w-5 font-bold  text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  {openIndex === index && (
                    <div className="px-5 pb-4 text-gray-700 text-sm md:text-base leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - YouTube Video */}
         <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
  <div className="w-full h-56 sm:h-72 md:h-[465px] rounded-lg overflow-hidden shadow-lg">
    <iframe
      width="100%"
      height="100%"
      src="https://www.youtube.com/embed/AETFvQonfV8"
      title="SuperProcure Video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="w-full h-full"
    />
  </div>
</div>


        </div>
      </div>
    </div>
  );
};

export default FAQ;
