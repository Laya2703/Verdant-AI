import Link from 'next/link';
import { Leaf, ScanSearch, NotebookText, BookOpenCheck } from 'lucide-react';

const Navbar = () => {
  const navItems = [
    { href: '/diagnosis', label: 'Diagnosis', icon: <ScanSearch className="h-5 w-5" /> },
    { href: '/diary', label: 'Diary', icon: <NotebookText className="h-5 w-5" /> },
    { href: '/guides', label: 'Guides', icon: <BookOpenCheck className="h-5 w-5" /> },
  ];

  return (
    <nav className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center text-primary hover:text-primary/80 transition-colors">
              <Leaf className="h-8 w-8 mr-2" />
              <span className="font-headline text-2xl font-bold">Verdant AI</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {item.icon}
                <span className="ml-2">{item.label}</span>
              </Link>
            ))}
          </div>
          <div className="md:hidden">
            {/* Mobile menu button could be added here */}
          </div>
        </div>
      </div>
      {/* Mobile menu, if implemented */}
      <div className="md:hidden border-t border-border">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {item.icon}
                <span className="ml-2">{item.label}</span>
              </Link>
            ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
