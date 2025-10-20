import { NavLink } from "react-router-dom";
import {
  Home,
  FileText,
  Users,
  Megaphone,
  Phone,
  Server,
  Lock,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import logo from "../images/logo.png";
import bot from "../images/Bot.png";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const [reportsOpen, setReportsOpen] = useState(true);
  const [usersOpen, setUsersOpen] = useState(false);
  const [campaignOpen, setCampaignOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
      isActive
        ? "text-primary bg-secondary/50"
        : "text-foreground/80 hover:text-foreground hover:bg-secondary/30"
    }`;

  const subNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2 pl-12 text-sm transition-colors ${
      isActive
        ? "text-primary bg-secondary/50"
        : "text-foreground/60 hover:text-foreground hover:bg-secondary/30"
    }`;

  // Icon color style
  const iconStyle = { color: "#2eff00" };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed md:sticky top-0 left-0 z-50 md:z-auto
        w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        {/* Logo */}
        <div className="pb-1 flex justify-start">
           <img src={logo} alt="Logo" className="max-w-[140px] h-auto"/>
        </div>

        {/* Bot Avatar */}
        <div className="p-6 flex justify-center">
            <img src={bot} alt="Bot" className="max-w-[80px] h-auto"/>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto">
          <NavLink to="/" end className={navLinkClass}>
            <Home size={18} style={iconStyle} />
            <span>Home</span>
          </NavLink>

          <div>
            <button
              onClick={() => setReportsOpen(!reportsOpen)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/30 transition-colors"
            >
              <FileText size={18} style={iconStyle} />
              <span className="flex-1 text-left">Reports</span>
              <ChevronRight
                size={16}
                style={iconStyle}
                className={`transition-transform ${
                  reportsOpen ? "rotate-90" : ""
                }`}
              />
            </button>
            {reportsOpen && (
              <div>
                <NavLink
                  to="/reports/balance-recharge"
                  className={subNavLinkClass}
                >
                  Balance recharge history
                </NavLink>
                <NavLink
                  to="/reports/outgoing-call"
                  className={subNavLinkClass}
                >
                  Outgoing call detail report
                </NavLink>
                <NavLink to="/reports/chat" className={subNavLinkClass}>
                  Chat Report
                </NavLink>
                <NavLink
                  to="/reports/agent-chat-summary"
                  className={subNavLinkClass}
                >
                  Agent Chat Summary
                </NavLink>
                <NavLink
                  to="/reports/incoming-call"
                  className={subNavLinkClass}
                >
                  Incoming call detail report
                </NavLink>
                <NavLink to="/reports/callify" className={subNavLinkClass}>
                  Callify call Detail report
                </NavLink>
                <NavLink
                  to="/reports/campaign-summary"
                  className={subNavLinkClass}
                >
                  Campaign summary report
                </NavLink>
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setUsersOpen(!usersOpen)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/30 transition-colors"
            >
              <Users size={18} style={iconStyle} />
              <span className="flex-1 text-left">Users</span>
              <ChevronRight
                size={16}
                style={iconStyle}
                className={`transition-transform ${
                  usersOpen ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>

          <div>
            <button
              onClick={() => setCampaignOpen(!campaignOpen)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/30 transition-colors"
            >
              <Megaphone size={18} style={iconStyle} />
              <span className="flex-1 text-left">Campaign</span>
              <ChevronRight
                size={16}
                style={iconStyle}
                className={`transition-transform ${
                  campaignOpen ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>

          <NavLink to="/calls" className={navLinkClass}>
            <Phone size={18} style={iconStyle} />
            <span>Calls</span>
          </NavLink>

          <NavLink to="/trunk-master" className={navLinkClass}>
            <Server size={18} style={iconStyle} />
            <span>Trunk Master</span>
          </NavLink>

          <NavLink to="/msisdn-block" className={navLinkClass}>
            <Lock size={18} style={iconStyle} />
            <span>MSISDN Block</span>
          </NavLink>

          <NavLink to="/logout" className={navLinkClass}>
            <LogOut size={18} style={iconStyle} />
            <span>Logout</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
