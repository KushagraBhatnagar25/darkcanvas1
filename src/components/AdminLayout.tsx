
import { useState, useEffect } from "react";
import { useNavigate, Outlet, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  FileText,
  Package,
  Briefcase,
  MessageSquare,
  Users,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  Plus
} from "lucide-react";
import { toast } from "sonner";

const AdminLayout = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        
        if (!data.session) {
          navigate("/auth");
          return;
        }
        
        setUser(data.session.user);
      } catch (error) {
        console.error("Auth error:", error);
        navigate("/auth");
      } finally {
        setLoading(false);
      }
    };

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === "SIGNED_IN") {
          setUser(session?.user ?? null);
        } else if (event === "SIGNED_OUT") {
          setUser(null);
          navigate("/auth");
        }
      }
    );

    checkAuth();

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Logged out successfully");
      navigate("/auth");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to log out");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-olive">Loading admin dashboard...</div>
      </div>
    );
  }

  const navItems = [
    { title: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { 
      title: "Blogs", 
      icon: <FileText size={20} />, 
      path: "/admin/blogs",
      addNew: { path: "/admin/blogs/new", title: "Add Blog" }
    },
    { 
      title: "Products", 
      icon: <Package size={20} />, 
      path: "/admin/products",
      addNew: { path: "/admin/products/new", title: "Add Product" }
    },
    { 
      title: "Demo Works", 
      icon: <Briefcase size={20} />, 
      path: "/admin/demo-works",
      addNew: { path: "/admin/demo-works/new", title: "Add Demo Work" }
    },
    { 
      title: "Testimonials", 
      icon: <MessageSquare size={20} />, 
      path: "/admin/testimonials",
      addNew: { path: "/admin/testimonials/new", title: "Add Testimonial" }
    },
    { 
      title: "Clients", 
      icon: <Users size={20} />, 
      path: "/admin/clients",
      addNew: { path: "/admin/clients/new", title: "Add Client" }
    },
    { 
      title: "Contact Submissions", 
      icon: <Mail size={20} />, 
      path: "/admin/contact-submissions" 
    },
    { 
      title: "Admins", 
      icon: <Users size={20} />, 
      path: "/admin/admins",
      addNew: { path: "/admin/admins/new", title: "Add Admin" }
    },
    { title: "Settings", icon: <Settings size={20} />, path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-dark flex flex-col md:flex-row">
      {/* Mobile menu button */}
      <button
        className="md:hidden fixed top-4 right-4 z-50 p-2 rounded-md bg-dark-300 text-olive"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`bg-dark-300 text-olive-light w-full md:w-64 md:min-h-screen fixed md:relative inset-0 z-40 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } transition-transform duration-200 ease-in-out`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-olive/10">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-olive">Napps<span className="text-white">.in</span></span>
            </Link>
          </div>

          <div className="p-4 border-b border-olive/10">
            <div className="text-sm text-olive-light">Welcome,</div>
            <div className="font-medium text-white truncate">{user?.email}</div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.path} className="space-y-1">
                <Link
                  to={item.path}
                  className="flex items-center px-4 py-3 text-olive-light hover:bg-dark-100 hover:text-olive rounded-md transition-colors"
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.title}
                </Link>
                
                {item.addNew && (
                  <Link
                    to={item.addNew.path}
                    className="flex items-center px-4 py-2 ml-8 text-sm text-olive-light/80 hover:bg-dark-100 hover:text-olive rounded-md transition-colors"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Plus size={16} className="mr-2" />
                    {item.addNew.title}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="p-4 border-t border-olive/10">
            <Button
              variant="outline"
              className="w-full border-olive/20 text-olive-light hover:bg-dark-100 hover:text-olive"
              onClick={handleLogout}
            >
              <LogOut size={18} className="mr-2" /> Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 md:p-8 md:ml-64 mt-12 md:mt-0">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
