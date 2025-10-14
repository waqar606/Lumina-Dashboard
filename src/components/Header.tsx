import { Search, Bell, User, ChevronDown, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

interface HeaderProps {
  title: string;
}

const Header = ({ title }: HeaderProps) => {
  const { theme, setTheme } = useTheme();
  return (
    <header className="h-16 bg-background border-b border-border flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-foreground">{title}</h1>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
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
          <Bell size={20} className="text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
        </button>

        {/* User Menu */}
        <button className="flex items-center gap-2 hover:bg-secondary rounded-lg px-3 py-2 transition-colors">
          <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-info/20 rounded-full flex items-center justify-center border border-primary/30">
            <User size={16} className="text-primary" />
          </div>
          <span className="text-sm text-foreground">Taha waseem</span>
          <ChevronDown size={16} className="text-muted-foreground" />
        </button>
      </div>
    </header>
  );
};

export default Header;
