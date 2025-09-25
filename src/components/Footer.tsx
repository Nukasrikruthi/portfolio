import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border bg-muted/30">
      <div className="section-container">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            © 2025 Nuka Srikruthi. All rights reserved.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>and passion for technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;