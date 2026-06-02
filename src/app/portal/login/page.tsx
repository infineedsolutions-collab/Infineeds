import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Employee Login — Infineeds Solutions",
};

export default function PortalLoginPage() {
  return (
    <LoginForm
      role="user"
      accent="emerald"
      title="Employee sign in"
      subtitle="Access your tasks, leaves, payslips, and announcements."
      panelTitle="Your day, organized."
      panelBody="Track your tasks, check your leave balance, view payslips, and stay in the loop with team announcements."
      otherPortal={{
        label: "Admin?",
        href: "/admin/login",
      }}
      demoEmail="user@infineeds.com"
      demoPassword="user123"
    />
  );
}
