import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Basic validation
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error("Please fill in all required fields");
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error("Please enter a valid email address");
      }

      const { error } = await supabase
        .from("contact_submissions")
        .insert([
          {
            name: formData.name,
            email: formData.email,
            subject: formData.subject || "Contact Form Submission",
            message: formData.message,
            is_read: false,
          },
        ]);

      if (error) throw error;

      toast.success("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error instanceof Error ? error.message : "Failed to send message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          Let's talk <span className="text-gradient-olive">today</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="glass-card rounded-lg p-6 flex items-start space-x-4">
            <div className="bg-olive/20 p-3 rounded-full">
              <Phone className="text-olive h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Reach Out to Us</h3>
              <p className="text-olive-light">+919457425914</p>
              <p className="text-olive-light">Monday to Friday, 9am to 6pm</p>
            </div>
          </div>

          <div className="glass-card rounded-lg p-6 flex items-start space-x-4">
            <div className="bg-olive/20 p-3 rounded-full">
              <Mail className="text-olive h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Connect With Our Team</h3>
              <p className="text-olive-light">hello@napps.in</p>
            </div>
          </div>

          <div className="glass-card rounded-lg p-6 flex items-start space-x-4">
            <div className="bg-olive/20 p-3 rounded-full">
              <Clock className="text-olive h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Project Launch</h3>
              <p className="text-olive-light">Average 4-6 weeks for MVP</p>
              <p className="text-olive-light">Dedicated support post-launch</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Send us a <span className="text-olive">message</span>
              </h3>
              <p className="text-olive-light mb-6">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address"
                      required
                      className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                    />
                  </div>
                </div>
                <div>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Subject"
                    className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your Message"
                    rows={4}
                    required
                    className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                  ></textarea>
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-olive hover:bg-olive-dark text-dark"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
