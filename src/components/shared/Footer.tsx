const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p className="text-sm">&copy; {new Date().getFullYear()} Verdant AI. All rights reserved.</p>
        <p className="text-xs mt-1">Your personal plant care assistant.</p>
      </div>
    </footer>
  );
};

export default Footer;
