import ProfileClient from "@/app/components/ui/admin-dashboard/profile-client";

export const metadata = {
  title: "Admin Profile · Kopa Market",
  description:
    "Manage admin account details, role permissions, security settings, and activity history.",
};

export default function page() {
  return <ProfileClient />;
}
