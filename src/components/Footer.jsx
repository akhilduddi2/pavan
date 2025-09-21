import React from "react";
import { Link } from "react-router-dom";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg gradient-primary">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-300">
                DeepFakeShield
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Advanced image forgery detection using deep learning to ensure digital media authenticity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Prediction", path: "/prediction" },
                { name: "FAQ", path: "/faq" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 hover:underline decoration-2 underline-offset-4"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>ramakrishnaephd7@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 8978459660</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Narasaraopeta Engineering College</span>
              </div>
            </div>
          </div>

          {/* Academic Hours */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Academic Hours</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Monday - Friday</p>
              <p className="font-medium">9 AM - 5 PM IST</p>
              <p className="mt-3 text-xs">Response Time: Within 24 hours</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} DeepFakeShield Project. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Developed by Research Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;