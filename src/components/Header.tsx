import { Search, Bell, User, ChevronDown, Sun, Moon, Menu } from "lucide-react";
import { useTheme } from "next-themes";

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

const Header = ({ title, onMenuClick }: HeaderProps) => {
  const { theme, setTheme } = useTheme();
  return (
    <header className="h-16 bg-background border-b border-border flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-3">
        {/* Mobile Menu Button */}
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <Menu size={20} className="text-foreground" />
        </button>
        <h1 className="text-lg md:text-xl font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Search - Hidden on mobile */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18}  color="#2dfa3c"/>
          <input
            type="text"
            placeholder="Search..."
            className="w-64 bg-secondary/50 border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          {theme === "dark" ? (
            <Sun size={20} className="text-foreground" />
          ) : (
            <Moon size={20} className="text-foreground" />
          )}
        </button>

        {/* Notifications */}
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors relative">
          <Bell size={20} className="text-foreground" color="#2dfa3c"/>
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
        </button>

        {/* User Menu */}
        <button className="flex items-center gap-2 hover:bg-secondary rounded-lg px-2 md:px-3 py-2 transition-colors">
          <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-info/20 rounded-full flex items-center justify-center border border-primary/30">
            <User size={16} className="text-primary" />
          </div>
          <span className="text-sm text-foreground hidden sm:inline">Taha waseem</span>
          <ChevronDown size={16} className="text-muted-foreground hidden sm:inline" />
        </button>
      </div>
    </header>
  );
};

export default Header;
