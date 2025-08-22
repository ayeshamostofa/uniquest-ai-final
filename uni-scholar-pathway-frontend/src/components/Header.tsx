
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Search, User, Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import SignInDialog from './SignInDialog';
import SignUpDialog from './SignUpDialog';
import { toast } from '@/hooks/use-toast';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
  const [isSignInDialogOpen, setIsSignInDialogOpen] = useState(false);
  const [isSignUpDialogOpen, setIsSignUpDialogOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Search', href: '/search' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'AI Assistant', href: '/assistant' },
    { name: 'Profile', href: '/profile' },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      setUser(JSON.parse(saved));
      setIsSignedIn(true);
    }
  }, []);

  const handleSignInButtonClick = () => {
    if (isSignedIn) {
      // If already signed in, sign out
      handleSignOut();
    } else {
      // Open sign in dialog
      setIsSignInDialogOpen(true);
    }
  };

  const handleSignIn = (email: string, password: string) => {
    const saved = localStorage.getItem('user');
    const parsed = saved ? JSON.parse(saved) : { email };
    setUser(parsed);
    setIsSignedIn(true);
    setIsSignInDialogOpen(false);
    toast({
      title: "Welcome back!",
      description: `Signed in as ${parsed.name || parsed.email}`,
    });
  };

  const handleSignUp = () => {
    setIsSignInDialogOpen(false);
    setIsSignUpDialogOpen(true);
  };

  const handleSignUpSubmit = (userData: any) => {
    console.log('Sign up with:', userData);
    setIsSignUpDialogOpen(false);
    // Auto-open sign in dialog after successful signup
    setTimeout(() => {
      setIsSignInDialogOpen(true);
    }, 500);
  };

  const handleBackToSignIn = () => {
    setIsSignUpDialogOpen(false);
    setIsSignInDialogOpen(true);
  };

  const handleSignOut = () => {
    console.log('Sign out clicked');
    setIsSignedIn(false);
    setIsProfileOpen(false);
    setUser(null);
    localStorage.removeItem('user');
    toast({
      title: "Signed out",
      description: "You've been signed out successfully.",
    });
  };

  const notifications = [
    { id: 1, message: 'New scholarship match found!', time: '2 hours ago' },
    { id: 2, message: 'Application deadline approaching', time: '1 day ago' },
    { id: 3, message: 'Profile update recommended', time: '3 days ago' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-accent-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">UQ</span>
            </div>
            <span className="font-bold text-xl text-gray-900">UniQuest AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isSignedIn ? (
              <>
                {/* Notifications */}
                <Popover open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell className="h-4 w-4" />
                      <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs"></span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0 bg-white border shadow-lg" align="end">
                    <div className="p-4 border-b">
                      <h3 className="font-semibold text-gray-900">Notifications</h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div key={notification.id} className="p-4 border-b hover:bg-gray-50 cursor-pointer">
                          <p className="text-sm text-gray-900">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4">
                      <Button variant="outline" className="w-full" size="sm">
                        View All Notifications
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>

                {/* Profile Menu */}
                <Popover open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src="" alt="Profile" />
                        <AvatarFallback className="text-xs">{(user?.name || user?.email || 'UQ').slice(0,2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56 p-0 bg-white border shadow-lg" align="end">
                    <div className="p-4 border-b">
                      <p className="font-medium text-gray-900">{user?.name || 'User'}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                    <div className="p-2">
                      <Link to="/profile" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        View Profile
                      </Link>
                      <Link to="/dashboard" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        Dashboard
                      </Link>
                      <div className="border-t my-2"></div>
                      <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        Settings
                      </button>
                      <button 
                        onClick={handleSignOut}
                        className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
                      >
                        Sign Out
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
              </>
            ) : (
              <Button size="sm" className="bg-primary-600 hover:bg-primary-700" onClick={handleSignInButtonClick}>
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(item.href)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 py-2 space-y-2">
                {isSignedIn ? (
                  <Button size="sm" variant="outline" className="w-full" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                ) : (
                  <>
                    <Button size="sm" variant="outline" className="w-full" onClick={handleSignInButtonClick}>
                      Sign In
                    </Button>
                    <Button size="sm" className="w-full bg-primary-600 hover:bg-primary-700">
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Sign In Dialog */}
      <SignInDialog 
        isOpen={isSignInDialogOpen}
        onOpenChange={setIsSignInDialogOpen}
        onSignIn={handleSignIn}
        onSignUp={handleSignUp}
      />
      
      <SignUpDialog 
        isOpen={isSignUpDialogOpen}
        onOpenChange={setIsSignUpDialogOpen}
        onSignUp={handleSignUpSubmit}
        onBackToSignIn={handleBackToSignIn}
      />
    </header>
  );
};

export default Header;
