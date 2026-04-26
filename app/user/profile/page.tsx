import UserClient from "../../components/ui/user/user-client";

export const metadata = {
  title: "My Profile · Kopa Market",
  description:
    "Manage your Kopa Market profile, verification status, saved items, and account preferences.",
};

export default function page() {
  return <UserClient/>;
}
