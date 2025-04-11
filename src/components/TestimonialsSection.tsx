
const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO, HealthTech Inc",
      content:
        "Napps.in transformed our healthcare application with their innovative solutions. The team's expertise in both technology and our industry was impressive. They delivered on time and on budget.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Director of Operations, FinanceHub",
      content:
        "We partnered with Napps.in for our financial analytics platform, and they exceeded our expectations. Their attention to security details and compliance requirements was outstanding.",
      rating: 5,
    },
    {
      id: 3,
      name: "Priya Sharma",
      position: "CEO, EduLearn",
      content:
        "Working with Napps.in was a game-changer for our educational platform. Their team quickly understood our vision and turned it into a robust, scalable solution that our users love.",
      rating: 4,
    },
  ];

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, index) => (
        <span
          key={index}
          className={`text-xl ${
            index < rating ? "text-yellow-500" : "text-gray-400"
          }`}
        >
          ★
        </span>
      ));
  };

  return (
    <section className="py-16 px-6 md:px-12 bg-dark-200">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          What our customers <span className="text-gradient-olive">say about us</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="glass-card rounded-lg p-6 transition-all duration-300 hover:border-olive/40"
            >
              <div className="flex mb-3">{renderStars(testimonial.rating)}</div>
              <p className="text-olive-light mb-6">{testimonial.content}</p>
              <div>
                <h4 className="font-semibold text-white">{testimonial.name}</h4>
                <p className="text-sm text-olive-light">{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
