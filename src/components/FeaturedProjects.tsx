
import { useState } from "react";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const FeaturedProjects = () => {
  const projects = [
    {
      id: 1,
      name: "Aonla Online",
      description: "A comprehensive city guide and service platform for Aonla city, connecting locals with essential services, news, and community information.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Mobile App",
      link: "https://play.google.com/store/apps/details?id=com.naazservices.aonlaonline",
      status: "Live"
    },
    {
      id: 2,
      name: "Arjan Motors",
      description: "Custom website for an automobile dealership with inventory management and customer inquiry systems.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://arjanmotors.in/",
      status: "Live"
    },
    {
      id: 3,
      name: "Para Astro",
      description: "Astrology consultation platform with online booking and payment system.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://www.paraastro.com/",
      status: "Live"
    },
    {
      id: 4,
      name: "Silver Foil",
      description: "E-commerce platform for silver foil products with inventory and order management.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://silverfoil.web.app/",
      status: "Live"
    },
    {
      id: 5,
      name: "Regal Palm",
      description: "Real estate project showcase and booking platform.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://regalpalm.in/",
      status: "Live"
    },
    {
      id: 6,
      name: "SRK Style",
      description: "Fashion retail e-commerce platform with product management and checkout.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://srkstyle.com/",
      status: "Live"
    },
    {
      id: 7,
      name: "Aonla Online Web",
      description: "Web version of the Aonla Online platform with extended features and responsive design.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://aonla-online.vercel.app/",
      status: "In Development"
    },
    {
      id: 8,
      name: "Aonla Stay",
      description: "Hotel and accommodation booking platform for Aonla city with online reservation system.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "https://aonlastay.napps.in/",
      status: "In Development"
    },
    {
      id: 9,
      name: "Look Loom",
      description: "AI-based studio for creative design and image generation.",
      image: "/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png",
      type: "Web Application",
      link: "#",
      status: "Coming Soon"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-dark-200 text-olive mb-3">Our Work</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Featured <span className="text-gradient-olive">Projects</span>
          </h2>
          <p className="text-olive-light max-w-2xl mx-auto">
            Explore our portfolio of successful projects delivered across various industries, 
            from mobile apps to enterprise software solutions.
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
            {projects.map((project) => (
              <CarouselItem key={project.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="glass-card border-olive/10 hover:border-olive/30 transition-all">
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/3] bg-dark-200 overflow-hidden">
                      {project.status !== "Live" && (
                        <Badge className="absolute top-3 right-3 bg-olive text-dark font-medium">
                          {project.status}
                        </Badge>
                      )}
                    </div>
                    <div className="p-5">
                      <Badge variant="outline" className="mb-2 text-olive-light bg-dark-200">
                        {project.type}
                      </Badge>
                      <h3 className="text-xl font-semibold mb-2 text-white">{project.name}</h3>
                      <p className="text-olive-light text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="w-full text-olive border-olive hover:bg-olive/10">
                          View Project
                          <ExternalLink size={16} className="ml-2" />
                        </Button>
                      </a>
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

export default FeaturedProjects;
