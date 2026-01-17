"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Target,
  Briefcase,
  Settings,
  HelpCircle,
  ChevronRight
} from "lucide-react";
import { UserButton, useUser } from "@clerk/nextjs";

const navigation = [
  {
    title: "Operaciones Core",
    items: [
      { icon: LayoutDashboard, label: "Vista General", href: "/dashboard" },
      { icon: Users, label: "Leads", href: "/dashboard/leads" },
      { icon: Target, label: "Contactos", href: "/dashboard/contacts" },
    ]
  },
  {
    title: "Ventas y Pipeline",
    items: [
      { icon: Briefcase, label: "Pipeline de Ventas", href: "/dashboard/deals" },
    ]
  }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, isLoaded } = useUser();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-box">
          <Briefcase size={22} color="white" strokeWidth={2.5} />
        </div>
        <div className="brand-text">
          <span className="name">SaaS (CRM)</span>
          <span className="tagline">Enterprise Edition</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navigation.map((group) => (
          <div key={group.title} className="nav-group">
            <h4 className="group-title">{group.title}</h4>
            <div className="group-items">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${pathname === item.href ? 'active' : ''}`}
                >
                  <item.icon size={20} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                  {pathname === item.href && <ChevronRight size={14} className="active-arrow" />}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="support-link">
          <HelpCircle size={20} />
          <span>Soporte Profesional</span>
        </div>

        <div className="user-profile">
          <div className="avatar-wrapper">
            <UserButton afterSignOutUrl="/" />
          </div>
          <div className="user-info">
            <span className="user-name">
              {isLoaded ? (user?.fullName || "Admin") : "Cargando..."}
            </span>
            <span className="user-status">En línea</span>
          </div>
          <Settings size={18} className="settings-btn" />
        </div>
      </div>

      <style jsx>{`
        /* Local styles reduced to minimize conflicts, using global classes for layout */
        .sidebar-brand {
          padding: 32px 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .logo-box {
          background: #0176d3;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-text .name {
          font-weight: 800;
          font-size: 1.25rem;
          color: white;
          line-height: 1;
        }

        .brand-text .tagline {
          font-size: 0.7rem;
          color: #0176d3;
          text-transform: uppercase;
          font-weight: 700;
          margin-top: 4px;
        }

        .group-title {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.4);
          font-weight: 700;
          padding-left: 12px;
        }

        .support-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.5);
          font-weight: 500;
          cursor: pointer;
        }

        .user-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          margin-left: 4px;
        }

        .user-name {
          font-size: 0.85rem;
          font-weight: 700;
          color: white;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-status {
          font-size: 0.7rem;
          color: #10b981;
          font-weight: 600;
        }

        .settings-btn {
          color: rgba(255, 255, 255, 0.3);
          cursor: pointer;
        }
      `}</style>
    </aside>
  );
}
