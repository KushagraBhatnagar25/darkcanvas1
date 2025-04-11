
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark-300 text-olive-light pt-12 pb-6">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-olive transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-olive transition-colors">Our Team</a></li>
              <li><a href="#careers" className="hover:text-olive transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-olive transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#web" className="hover:text-olive transition-colors">Web Development</a></li>
              <li><a href="#mobile" className="hover:text-olive transition-colors">Mobile Apps</a></li>
              <li><a href="#cloud" className="hover:text-olive transition-colors">Cloud Services</a></li>
              <li><a href="#ai" className="hover:text-olive transition-colors">AI Solutions</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#blog" className="hover:text-olive transition-colors">Blog</a></li>
              <li><a href="#cases" className="hover:text-olive transition-colors">Case Studies</a></li>
              <li><a href="#faq" className="hover:text-olive transition-colors">FAQ</a></li>
              <li><a href="#support" className="hover:text-olive transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#privacy" className="hover:text-olive transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-olive transition-colors">Terms of Service</a></li>
              <li><a href="#cookies" className="hover:text-olive transition-colors">Cookie Policy</a></li>
              <li><a href="#security" className="hover:text-olive transition-colors">Security</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-olive/10 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <a href="/" className="flex items-center">
                <span className="text-2xl font-bold text-olive">Napps<span className="text-white">.in</span></span>
              </a>
              <p className="text-sm mt-2">© {new Date().getFullYear()} Napps.in. All rights reserved.</p>
            </div>
            
            <div className="flex space-x-4">
              <a href="#twitter" className="text-olive hover:text-olive-light transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#linkedin" className="text-olive hover:text-olive-light transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#facebook" className="text-olive hover:text-olive-light transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#instagram" className="text-olive hover:text-olive-light transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
