import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Smantha",
    role: "Web Developer",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quod eos id officiis hic tenetur quae quaerat ad velit ab velit ab hic tenetur.",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    rating: 4.5,
  },
  {
    name: "Lisa Kudrow",
    role: "Graphic Designer",
    review:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid commodi.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
  },
  {
    name: "John Smith",
    role: "Marketing Specialist",
    review:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.",
    image: "https://randomuser.me/api/portraits/men/33.jpg",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-gray-500 text-lg mt-1 text-[rgb(245,210,215)]">
          Testimonials
        </h2>
 <p className="text-3xl md:text-2xl font-bold text-gray-900 mb-12">
          Our Client Reviews
        </p>
        <div className="grid gap-8 md:grid-cols-3  ">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[rgb(245,210,215)] rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Profile Image */}
              <div className="flex justify-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-24 h-24 rounded-full object-cover shadow-md"
                />
              </div>

              {/* Name + Role */}
              <h3 className="text-lg font-semibold text-gray-900">
                {testimonial.name}
              </h3>
              <p className="text-blue-600 text-sm font-medium mb-4">
                {testimonial.role}
              </p>

              {/* Review */}
              <p className="text-gray-600 italic text-sm mb-4">
                “{testimonial.review}”
              </p>

              {/* Stars */}
              <div className="flex justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(testimonial.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : i < testimonial.rating
                        ? "text-yellow-400 fill-yellow-400 opacity-50"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
