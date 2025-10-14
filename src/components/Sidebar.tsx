import { NavLink } from "react-router-dom";
import { Home, FileText, Users, Megaphone, Phone, Server, Lock, LogOut, ChevronRight } from "lucide-react";
import { useState } from "react";

const Sidebar = () => {
  const [reportsOpen, setReportsOpen] = useState(true);
  const [usersOpen, setUsersOpen] = useState(false);
  const [campaignOpen, setCampaignOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
      isActive ? "text-primary bg-secondary/50" : "text-foreground/80 hover:text-foreground hover:bg-secondary/30"
    }`;

  const subNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2 pl-12 text-sm transition-colors ${
      isActive ? "text-primary bg-secondary/50" : "text-foreground/60 hover:text-foreground hover:bg-secondary/30"
    }`;

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">L</span>
          </div>
          <span className="text-xl font-semibold text-foreground">Lumina</span>
        </div>
      </div>

      {/* Bot Avatar */}
      <div className="p-6 flex justify-center">
        <div className="w-20 h-20 bg-gradient-to-br from-secondary to-card rounded-full border-2 border-primary/30 flex items-center justify-center">
          <div className="text-3xl">🤖</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto">
        <NavLink to="/" end className={navLinkClass}>
          <Home size={18} />
          <span>Home</span>
        </NavLink>

        <div>
          <button
            onClick={() => setReportsOpen(!reportsOpen)}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/30 transition-colors"
          >
            <FileText size={18} />
            <span className="flex-1 text-left">Reports</span>
            <ChevronRight size={16} className={`transition-transform ${reportsOpen ? "rotate-90" : ""}`} />
          </button>
          {reportsOpen && (
            <div>
              <NavLink to="/reports/balance-recharge" className={subNavLinkClass}>
                Balance recharge history
              </NavLink>
              <NavLink to="/reports/outgoing-call" className={subNavLinkClass}>
                Outgoing call detail report
              </NavLink>
              <NavLink to="/reports/chat" className={subNavLinkClass}>
                Chat Report
              </NavLink>
              <NavLink to="/reports/agent-chat-summary" className={subNavLinkClass}>
                Agent Chat Summary
              </NavLink>
              <NavLink to="/reports/incoming-call" className={subNavLinkClass}>
                Incoming call detail report
              </NavLink>
              <NavLink to="/reports/callify" className={subNavLinkClass}>
                Callify call Detail report
              </NavLink>
              <NavLink to="/reports/campaign-summary" className={subNavLinkClass}>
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
            <Users size={18} />
            <span className="flex-1 text-left">Users</span>
            <ChevronRight size={16} className={`transition-transform ${usersOpen ? "rotate-90" : ""}`} />
          </button>
        </div>

        <div>
          <button
            onClick={() => setCampaignOpen(!campaignOpen)}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/30 transition-colors"
          >
            <Megaphone size={18} />
            <span className="flex-1 text-left">Campaign</span>
            <ChevronRight size={16} className={`transition-transform ${campaignOpen ? "rotate-90" : ""}`} />
          </button>
        </div>

        <NavLink to="/calls" className={navLinkClass}>
          <Phone size={18} />
          <span>Calls</span>
        </NavLink>

        <NavLink to="/trunk-master" className={navLinkClass}>
          <Server size={18} />
          <span>Trunk Master</span>
        </NavLink>

        <NavLink to="/msisdn-block" className={navLinkClass}>
          <Lock size={18} />
          <span>MSISDN Block</span>
        </NavLink>

        <NavLink to="/logout" className={navLinkClass}>
          <LogOut size={18} />
          <span>Logout</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
