import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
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
import { Skeleton } from "@/components/ui/skeleton";

type Testimonial = {
  id: string;
  client_name: string;
  company: string | null;
  position: string | null;
  rating: number | null;
  content: string;
  created_at: string;
  updated_at: string;
};

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from("testimonials")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;

        setTestimonials(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching testimonials:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  const renderStars = (rating: number | null) => {
    const ratingValue = rating || 5; // Default to 5 stars if rating is null
    return Array(5)
      .fill(0)
      .map((_, index) => (
        <span
          key={index}
          className={`text-lg ${
            index < ratingValue ? "text-yellow-500" : "text-gray-600"
          }`}
        >
          ★
        </span>
      ));
  };

  if (loading) {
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="glass-card border-olive/10">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Skeleton className="h-6 w-6" />
                  </div>
                  <div className="flex mb-3">
                    <Skeleton className="h-6 w-24" />
                  </div>
                  <div className="space-y-2 mb-6">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                  <div>
                    <Skeleton className="h-5 w-32 mb-2" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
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
          <div className="text-red-500 text-center">Error: {error}</div>
        </div>
      </section>
    );
  }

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
                      <h4 className="font-semibold text-white">{testimonial.client_name}</h4>
                      <p className="text-sm text-olive-light">
                        {testimonial.position}
                        {testimonial.company && `, ${testimonial.company}`}
                      </p>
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
