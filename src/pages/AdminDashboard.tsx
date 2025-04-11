
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Package, Briefcase, MessageSquare, Users, Mail } from "lucide-react";
import { PostgrestSingleResponse } from "@supabase/supabase-js";

// Define a generic type for Supabase count queries
type CountQueryResult = PostgrestSingleResponse<{ count: number }>;

const AdminDashboard = () => {
  const [counts, setCounts] = useState({
    blogs: 0,
    products: 0,
    demoWorks: 0,
    testimonials: 0,
    clients: 0,
    contacts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // Cast the queries to any to bypass TypeScript type checking
        // This is necessary because the Database type definitions don't include our tables yet
        const [
          blogsResult,
          productsResult,
          demoWorksResult,
          testimonialsResult,
          clientsResult,
          contactsResult,
        ] = await Promise.all([
          supabase.from('blogs').select('*', { count: 'exact', head: true }) as unknown as CountQueryResult,
          supabase.from('products').select('*', { count: 'exact', head: true }) as unknown as CountQueryResult,
          supabase.from('demo_works').select('*', { count: 'exact', head: true }) as unknown as CountQueryResult,
          supabase.from('testimonials').select('*', { count: 'exact', head: true }) as unknown as CountQueryResult,
          supabase.from('clients').select('*', { count: 'exact', head: true }) as unknown as CountQueryResult,
          supabase.from('contact_submissions').select('*', { count: 'exact', head: true }) as unknown as CountQueryResult,
        ]);

        setCounts({
          blogs: blogsResult.count || 0,
          products: productsResult.count || 0,
          demoWorks: demoWorksResult.count || 0,
          testimonials: testimonialsResult.count || 0,
          clients: clientsResult.count || 0,
          contacts: contactsResult.count || 0,
        });
      } catch (error) {
        console.error("Error fetching counts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  const stats = [
    { title: "Blogs", value: counts.blogs, icon: <FileText size={24} />, bgColor: "bg-blue-500" },
    { title: "Products", value: counts.products, icon: <Package size={24} />, bgColor: "bg-green-500" },
    { title: "Demo Works", value: counts.demoWorks, icon: <Briefcase size={24} />, bgColor: "bg-yellow-500" },
    { title: "Testimonials", value: counts.testimonials, icon: <MessageSquare size={24} />, bgColor: "bg-purple-500" },
    { title: "Clients", value: counts.clients, icon: <Users size={24} />, bgColor: "bg-pink-500" },
    { title: "Contact Submissions", value: counts.contacts, icon: <Mail size={24} />, bgColor: "bg-orange-500" },
  ];

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | Napps.in</title>
        <meta name="description" content="Admin dashboard for Napps.in website management" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-olive mb-2">Admin Dashboard</h1>
          <p className="text-olive-light">Welcome to your admin dashboard. Manage your website content.</p>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-dark-100 border-olive/10">
              <CardHeader className={`flex flex-row items-center justify-between rounded-t-lg ${stat.bgColor} bg-opacity-20 p-4`}>
                <CardTitle className="text-olive">{stat.title}</CardTitle>
                <div className="text-olive opacity-70">{stat.icon}</div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-white">
                  {loading ? "..." : stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-dark-100 border-olive/10 p-6">
          <h2 className="text-xl font-bold text-olive mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <a href="/admin/blogs/new" className="inline-flex items-center px-4 py-2 bg-olive text-dark rounded-md hover:bg-olive-dark transition-colors">
              <FileText size={18} className="mr-2" /> New Blog Post
            </a>
            <a href="/admin/products/new" className="inline-flex items-center px-4 py-2 bg-olive text-dark rounded-md hover:bg-olive-dark transition-colors">
              <Package size={18} className="mr-2" /> New Product
            </a>
            <a href="/admin/demo-works/new" className="inline-flex items-center px-4 py-2 bg-olive text-dark rounded-md hover:bg-olive-dark transition-colors">
              <Briefcase size={18} className="mr-2" /> New Demo Work
            </a>
          </div>
        </Card>
      </div>
    </>
  );
};

export default AdminDashboard;
