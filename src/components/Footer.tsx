import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
 
const Footer = () => {
  return (
    <footer className="bg-dark-300 text-olive-light pt-12 pb-6">
      <div className="container mx-auto px-6 md:px-12 ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4 ">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-olive transition-colors">About Us</Link></li>
              <li><Link to="/team" className="hover:text-olive transition-colors">Our Team</Link></li>
              <li><Link to="/careers" className="hover:text-olive transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-olive transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/web-development" className="hover:text-olive transition-colors">Web Development</Link></li>
              <li><Link to="/mobile-apps" className="hover:text-olive transition-colors">Mobile Apps</Link></li>
              <li><Link to="/cloud-services" className="hover:text-olive transition-colors">Cloud Services</Link></li>
              <li><Link to="/ai-solutions" className="hover:text-olive transition-colors">AI Solutions</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/blogs" className="hover:text-olive transition-colors">Blog</Link></li>
              <li><Link to="/case-studies" className="hover:text-olive transition-colors">Case Studies</Link></li>
              <li><Link to="/faq" className="hover:text-olive transition-colors">FAQ</Link></li>
              <li><Link to="/support" className="hover:text-olive transition-colors">Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="hover:text-olive transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-olive transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-olive transition-colors">Cookie Policy</Link></li>
              <li><Link to="/security" className="hover:text-olive transition-colors">Security</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-olive/10 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <Link to="/" className="flex items-center">
                <span className="text-2xl font-bold text-olive">Napps<span className="text-white">.in</span></span>
              </Link>
              <p className="text-sm mt-2"> {new Date().getFullYear()} Napps.in. All rights reserved.</p>
            </div>
            
            <div className="flex space-x-4">
              <a href="#twitter" className="text-olive hover:text-olive transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://in.linkedin.com/company/napps_in" target="_blank" rel="noopener noreferrer" className="text-olive hover:text-olive transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#facebook" className="text-olive hover:text-olive transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#instagram" className="text-olive hover:text-olive transition-colors">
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
