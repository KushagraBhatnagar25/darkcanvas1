import { useState, useEffect } from "react";
import { useNavigate, Outlet, Link, useLocation } from "react-router-dom";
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
  Plus,
  ChevronRight,
  User,
  Building2,
  ShoppingCart,
  MessageCircle,
  BookOpen,
  FileSpreadsheet,
  Shield
} from "lucide-react";
import { toast } from "sonner";

const AdminLayout = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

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
    { 
      title: "Dashboard", 
      icon: <LayoutDashboard size={20} />, 
      path: "/admin",
      description: "Overview of your admin panel"
    },
    { 
      title: "Blogs", 
      icon: <FileText size={20} />, 
      path: "/admin/blogs",
      addNew: { path: "/admin/blogs/new", title: "Add Blog" },
      description: "Manage your blog posts"
    },
    { 
      title: "Products", 
      icon: <Package size={20} />, 
      path: "/admin/products",
      addNew: { path: "/admin/products/new", title: "Add Product" },
      description: "Manage your products"
    },
    { 
      title: "Demo Works", 
      icon: <Briefcase size={20} />, 
      path: "/admin/demo-works",
      addNew: { path: "/admin/demo-works/new", title: "Add Demo Work" },
      description: "Showcase your work"
    },
    { 
      title: "Testimonials", 
      icon: <MessageSquare size={20} />, 
      path: "/admin/testimonials",
      addNew: { path: "/admin/testimonials/new", title: "Add Testimonial" },
      description: "Manage client testimonials"
    },
    { 
      title: "Clients", 
      icon: <Users size={20} />, 
      path: "/admin/clients",
      addNew: { path: "/admin/clients/new", title: "Add Client" },
      description: "Manage your clients"
    },
    { 
      title: "Contact Submissions", 
      icon: <Mail size={20} />, 
      path: "/admin/contact-submissions",
      description: "View contact form submissions"
    },
    { 
      title: "Admins", 
      icon: <Shield size={20} />, 
      path: "/admin/admins",
      addNew: { path: "/admin/admins/new", title: "Add Admin" },
      description: "Manage admin users"
    },
    { 
      title: "Settings", 
      icon: <Settings size={20} />, 
      path: "/admin/settings",
      description: "Configure your settings"
    },
  ];

  return (
    <div className="min-h-screen bg-dark flex flex-col md:flex-row">
      {/* Mobile menu button */}
      <button
        className="md:hidden fixed top-4 right-4 z-50 p-2 rounded-md bg-dark-300 text-olive hover:bg-dark-200 transition-colors"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`bg-dark-300 text-olive-light w-full md:w-72 h-screen fixed inset-0 z-40 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } transition-transform duration-200 ease-in-out`}
      >
        <div className="flex flex-col h-full">
          {/* Fixed Header */}
          <div className="flex-none p-6 border-b border-olive/10">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-olive">Napps<span className="text-white">.in</span></span>
            </Link>
          </div>

          {/* Fixed User Profile */}
          <div className="flex-none p-6 border-b border-olive/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-olive/10 flex items-center justify-center">
                <User size={20} className="text-olive" />
              </div>
              <div>
                <div className="text-sm text-olive-light">Welcome back,</div>
                <div className="font-medium text-white truncate">{user?.email}</div>
              </div>
            </div>
          </div>

          {/* Scrollable Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-1 px-4">
              {navItems.map((item) => (
                <div key={item.path} className="space-y-1">
                  <Link
                    to={item.path}
                    className={`flex items-center justify-between px-4 py-3 rounded-md transition-colors ${
                      location.pathname === item.path
                        ? "bg-olive/10 text-olive"
                        : "text-olive-light hover:bg-dark-100 hover:text-olive"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`${
                        location.pathname === item.path ? "text-olive" : "text-olive-light"
                      }`}>{item.icon}</span>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-olive-light/70">{item.description}</div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-olive-light/50" />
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
            </div>
          </nav>

          {/* Fixed Footer */}
          <div className="flex-none p-4 border-t border-olive/10">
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
      <main className="flex-1 p-4 md:p-6 md:ml-72">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
