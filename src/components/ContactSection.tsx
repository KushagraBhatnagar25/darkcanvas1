
import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, ArrowRight } from "lucide-react";

const ContactSection = () => {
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
              <p className="text-olive-light">+91 123 456 7890</p>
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
              <p className="text-olive-light">support@napps.in</p>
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
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                    />
                  </div>
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                  ></textarea>
                </div>
                <Button className="w-full bg-olive hover:bg-olive-dark text-dark">
                  Send Message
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
