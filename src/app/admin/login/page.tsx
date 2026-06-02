import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Admin Login — Infineeds Solutions",
};

export default function AdminLoginPage() {
  return (
    <LoginForm
      role="admin"
      accent="indigo"
      title="Admin sign in"
      subtitle="Access the management console — clients, projects, team, reports."
      panelTitle="Run the business from one place."
      panelBody="Full visibility into clients, projects, finances, and your team — built for the people steering Infineeds Solutions."
      otherPortal={{
        label: "Not an admin?",
        href: "/portal/login",
      }}
      demoEmail="admin@infineeds.com"
      demoPassword="admin123"
    />
  );
}
