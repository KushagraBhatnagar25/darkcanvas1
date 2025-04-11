import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type DemoWork = {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  description: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

export default function FeaturedProjects() {
  const [projects, setProjects] = useState<DemoWork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from("demo_works")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(6);

        if (error) throw error;

        setProjects(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-dark-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-olive mb-8">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-dark-200 border-olive/10">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-48 w-full" />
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
      <section className="py-16 bg-dark-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-olive mb-8">Featured Projects</h2>
          <div className="text-red-500">Error: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-dark-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-olive mb-8">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="bg-dark-200 border-olive/10 hover:border-olive/20 transition-colors">
              <CardHeader>
                <CardTitle className="text-olive">{project.title}</CardTitle>
                {project.client && (
                  <CardDescription className="text-olive/70">Client: {project.client}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {project.image_url && (
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                )}
                {project.description && (
                  <p className="text-olive/70 mb-4">{project.description}</p>
                )}
                <Button variant="outline" className="w-full border-olive/20 text-olive hover:bg-olive/10">
                  View Project
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
