import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Dumbbell, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';

export function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto flex h-16 items-center px-4 justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Dumbbell className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl inline-block bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
            FitStudio Pro
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link to="/classes" className="transition-colors hover:text-primary">
              Classes
            </Link>
            <Link to="/dashboard" className="transition-colors hover:text-primary">
              Dashboard
            </Link>
          </nav>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button asChild>
              <Link to="/classes">Book Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
