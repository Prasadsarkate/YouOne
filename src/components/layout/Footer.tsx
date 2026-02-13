import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Shield, FileText, Lock } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/20 glass-dark mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg">
                <Video className="text-white w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold gradient-text">RandomChat</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connect with people worldwide through secure, anonymous video conversations. 
              Experience the future of random video chatting.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Legal</h4>
            <nav className="flex flex-col space-y-3">
              <Link
                to="/privacy-policy"
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-service"
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Terms of Service
              </Link>
              <Link
                to="/safety-guidelines"
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Safety Guidelines
              </Link>
            </nav>
          </div>

          {/* Safety Notice */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Safety First</h4>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your safety is our priority. Report any inappropriate behavior immediately.
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                <span>24/7 Moderation Team</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {currentYear} RandomChat. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Made with ❤️ for connecting people worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
