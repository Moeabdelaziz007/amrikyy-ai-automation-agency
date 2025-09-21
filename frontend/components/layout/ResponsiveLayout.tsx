'use client';

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Home, 
  Bot, 
  BarChart3, 
  Settings, 
  User, 
  Bell,
  Search,
  ChevronDown,
  LogOut,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';
import { Button, GhostButton } from '@/components/ui/Button';
import { GradientText } from '@/components/ui/GradientText';
import { cn } from '@/lib/utils';

interface ResponsiveLayoutProps {
  children: ReactNode;
  currentPage?: string;
}

interface NavigationItem {
  id: string;
  label: string;
  icon: ReactNode;
  href: string;
  badge?: number;
}

interface UserMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation: NavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" />, href: '/dashboard' },
  { id: 'agents', label: 'AI Agents', icon: <Bot className="w-5 h-5" />, href: '/agents', badge: 4 },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" />, href: '/analytics' },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, href: '/settings' },
];

function UserMenu({ isOpen, onClose }: UserMenuProps) {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('dark');

  const userMenuItems = [
    { icon: <User className="w-4 h-4" />, label: 'Profile', href: '/profile' },
    { icon: <Bell className="w-4 h-4" />, label: 'Notifications', href: '/notifications', badge: 3 },
    { icon: <Settings className="w-4 h-4" />, label: 'Account Settings', href: '/account' },
  ];

  const themeOptions = [
    { value: 'light', icon: <Sun className="w-4 h-4" />, label: 'Light' },
    { value: 'dark', icon: <Moon className="w-4 h-4" />, label: 'Dark' },
    { value: 'system', icon: <Monitor className="w-4 h-4" />, label: 'System' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          
          {/* Menu */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute right-0 top-full mt-2 w-72 bg-card/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl z-50"
          >
            {/* User Info */}
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-neon-green to-cyber-blue rounded-full flex items-center justify-center">
                  <span className="text-carbon-black font-bold">JD</span>
                </div>
                <div>
                  <p className="text-white font-medium">John Doe</p>
                  <p className="text-gray-400 text-sm">john@example.com</p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-2">
              {userMenuItems.map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 px-3 py-2 text-left text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="bg-neon-green text-carbon-black text-xs font-bold px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Theme Selector */}
            <div className="p-2 border-t border-white/10">
              <p className="text-gray-400 text-sm font-medium px-3 py-2">Theme</p>
              <div className="space-y-1">
                {themeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value as any)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors",
                      theme === option.value 
                        ? "bg-neon-green/10 text-neon-green" 
                        : "text-white hover:bg-white/5"
                    )}
                  >
                    {option.icon}
                    <span>{option.label}</span>
                    {theme === option.value && (
                      <div className="ml-auto w-2 h-2 bg-neon-green rounded-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Logout */}
            <div className="p-2 border-t border-white/10">
              <button className="w-full flex items-center gap-3 px-3 py-2 text-left text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function MobileNavigation({ 
  isOpen, 
  onClose, 
  currentPage 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  currentPage?: string; 
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-card/95 backdrop-blur-xl border-r border-white/10 z-50 lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <GradientText variant="primary" size="xl" weight="bold">
                Amrikyy AI
              </GradientText>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="p-4 space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                    currentPage === item.id
                      ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  )}
                  onClick={onClose}
                >
                  {item.icon}
                  <span className="flex-1 font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="bg-neon-green text-carbon-black text-xs font-bold px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </a>
              ))}
            </nav>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-neon-green to-cyber-blue rounded-full flex items-center justify-center">
                  <span className="text-carbon-black font-bold text-sm">JD</span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">John Doe</p>
                  <p className="text-gray-400 text-xs">Premium Plan</p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function ResponsiveLayout({ children, currentPage }: ResponsiveLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [currentPage]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-carbon-black">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-72 lg:overflow-y-auto lg:bg-card/80 lg:backdrop-blur-xl lg:border-r lg:border-white/10">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-8">
            <div className="w-10 h-10 bg-gradient-to-r from-neon-green to-cyber-blue rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-carbon-black" />
            </div>
            <GradientText variant="primary" size="xl" weight="bold">
              Amrikyy AI
            </GradientText>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                  currentPage === item.id
                    ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                )}
              >
                <span className="transition-transform group-hover:scale-110">
                  {item.icon}
                </span>
                <span className="flex-1 font-medium">{item.label}</span>
                {item.badge && (
                  <span className="bg-neon-green text-carbon-black text-xs font-bold px-2 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-r from-neon-green to-cyber-blue rounded-full flex items-center justify-center">
                <span className="text-carbon-black font-bold">JD</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">John Doe</p>
                <p className="text-gray-400 text-sm">Premium Plan</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentPage={currentPage}
      />

      {/* Main Content */}
      <div className="lg:pl-72">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg mx-4 lg:mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search agents, tasks, or settings..."
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-neon-green focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="User menu"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-neon-green to-cyber-blue rounded-full flex items-center justify-center">
                  <span className="text-carbon-black font-bold text-sm">JD</span>
                </div>
                <ChevronDown className="w-4 h-4 lg:block hidden" />
              </button>

              <UserMenu
                isOpen={isUserMenuOpen}
                onClose={() => setIsUserMenuOpen(false)}
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          <div className="w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-neon-green text-carbon-black px-4 py-2 rounded-lg font-medium z-50"
      >
        Skip to main content
      </a>
    </div>
  );
}