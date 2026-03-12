import { Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">FitStudio Pro</span>
        </div>
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built for professionals. Revolutionize your fitness journey today.
        </p>
        <div className="flex gap-4">
          <Link to="/classes" className="text-sm text-muted-foreground hover:text-foreground">
            Classes
          </Link>
          <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
            Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
