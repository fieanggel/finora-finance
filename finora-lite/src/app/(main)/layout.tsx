import AuthGuard from "@/components/auth/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import DashboardTopBar from "@/components/layout/DashboardTopBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-surface-dim/5 font-manrope">
        <Sidebar />
        <div className="ml-64">
          <DashboardTopBar />
          <main className="pt-20">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
