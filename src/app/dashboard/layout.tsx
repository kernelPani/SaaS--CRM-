"use client";

import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-container gradient-bg">
      <Sidebar />
      <main className="content">
        {children}
      </main>

      <style jsx>{`
        .dashboard-container {
          display: flex;
          min-height: 100vh;
        }

        .content {
          flex: 1;
          margin-left: var(--sidebar-width);
          padding: 40px;
          max-width: 1600px;
        }
      `}</style>
    </div>
  );
}
