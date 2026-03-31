export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-container">
      <nav>Dashboard Navigation</nav>
      <br></br>
      <main>{children}</main>
    </div>
  );
}