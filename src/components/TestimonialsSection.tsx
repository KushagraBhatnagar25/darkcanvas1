
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO, HealthTech Inc",
      content:
        "Napps.in transformed our healthcare application with their innovative solutions. The team's expertise in both technology and our industry was impressive. Their inventory management system has streamlined our operations completely.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Director of Operations, FinanceHub",
      content:
        "We partnered with Napps.in for our financial analytics platform, and they exceeded our expectations. Their attention to security details and compliance requirements was outstanding. The POS system integration works flawlessly.",
      rating: 5,
    },
    {
      id: 3,
      name: "Priya Sharma",
      position: "CEO, EduLearn",
      content:
        "Working with Napps.in was a game-changer for our educational platform. Their team quickly understood our vision and turned it into a robust, scalable solution that our users love. Highly recommended for any software needs.",
      rating: 4,
    },
    {
      id: 4,
      name: "Rajesh Kumar",
      position: "Owner, Arjan Motors",
      content:
        "The inventory management system Napps.in built for our dealership has revolutionized how we track vehicles. We've reduced errors by 90% and the integrated POS makes sales transactions much smoother for our customers.",
      rating: 5,
    },
    {
      id: 5,
      name: "Anita Desai",
      position: "Manager, SRK Style",
      content:
        "Our e-commerce platform development with Napps.in was an excellent experience. Their team provided constant updates and made sure we understood every feature. The final product has significantly boosted our online sales.",
      rating: 5,
    }
  ];

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, index) => (
        <span
          key={index}
          className={`text-lg ${
            index < rating ? "text-yellow-500" : "text-gray-600"
          }`}
        >
          ★
        </span>
      ));
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-dark-100">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-dark-200 text-olive mb-3">Testimonials</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            What Our <span className="text-gradient-olive">Clients Say</span>
          </h2>
          <p className="text-olive-light max-w-2xl mx-auto">
            Hear from businesses that have transformed their operations with our software solutions
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="glass-card border-olive/10 hover:border-olive/30 transition-all h-full">
                  <CardContent className="p-6">
                    <div className="mb-4 text-olive">
                      <Quote size={24} />
                    </div>
                    <div className="flex mb-3">{renderStars(testimonial.rating)}</div>
                    <p className="text-olive-light mb-6 text-sm">{testimonial.content}</p>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-olive-light">{testimonial.position}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 gap-4">
            <CarouselPrevious className="static transform-none bg-dark-200 border-olive/20 text-olive hover:bg-dark-300 hover:text-olive-light" />
            <CarouselNext className="static transform-none bg-dark-200 border-olive/20 text-olive hover:bg-dark-300 hover:text-olive-light" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
