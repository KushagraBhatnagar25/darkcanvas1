
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="py-4 px-6 md:px-12 w-full fixed top-0 z-50 bg-dark-100/80 backdrop-blur-md border-b border-olive/10">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="flex items-center">
          <span className="text-2xl font-bold text-olive">Napps<span className="text-white">.in</span></span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLinks />
          <Button className="bg-olive hover:bg-olive-dark text-dark font-medium">
            Contact Us
          </Button>
        </div>

        {/* Mobile Navigation Toggle */}
        <button className="md:hidden text-olive" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-dark-100 border-b border-olive/10 py-4 px-6 animate-fade-in">
          <div className="flex flex-col space-y-4">
            <NavLinks mobile />
            <Button className="bg-olive hover:bg-olive-dark text-dark font-medium w-full">
              Contact Us
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLinks = ({ mobile = false }: { mobile?: boolean }) => {
  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "#services" },
    { name: "About", path: "#about" },
    { name: "Products", path: "#products" },
    { name: "Clients", path: "#clients" },
  ];

  return (
    <>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.path}
          className={`text-olive-light hover:text-olive transition-colors ${
            mobile ? "block py-2 border-b border-olive/10" : ""
          }`}
        >
          {link.name}
        </a>
      ))}
    </>
  );
};

export default Navbar;
