import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function TestConnection() {
  const [products, setProducts] = useState<any[]>([]);
  const [demoWorks, setDemoWorks] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch products
        const { data: productsData, error: productsError } = await supabase
          .from('products')
          .select('*');

        if (productsError) throw productsError;

        // Fetch demo works
        const { data: demoWorksData, error: demoWorksError } = await supabase
          .from('demo_works')
          .select('*');

        if (demoWorksError) throw demoWorksError;

        // Fetch testimonials
        const { data: testimonialsData, error: testimonialsError } = await supabase
          .from('testimonials')
          .select('*');

        if (testimonialsError) throw testimonialsError;

        setProducts(productsData || []);
        setDemoWorks(demoWorksData || []);
        setTestimonials(testimonialsData || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
        </CardHeader>
        <CardContent>
          <pre>{JSON.stringify(products, null, 2)}</pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Demo Works</CardTitle>
        </CardHeader>
        <CardContent>
          <pre>{JSON.stringify(demoWorks, null, 2)}</pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Testimonials</CardTitle>
        </CardHeader>
        <CardContent>
          <pre>{JSON.stringify(testimonials, null, 2)}</pre>
        </CardContent>
      </Card>
    </div>
  );
} 