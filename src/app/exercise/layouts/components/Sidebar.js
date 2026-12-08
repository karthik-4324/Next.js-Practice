import Link from "next/link";
export default function Sidebar() {
  return (
    <>
      <Link href="/exercise/layouts">Dashboard</Link>
      <Link href="/exercise/layouts">All Notes</Link>
      <Link href="/exercise/layouts">Important</Link>
      <Link href="/archive">Archive</Link>
      <Link href="/exercise/layouts">Bin</Link>
      <Link href="/exercise/layouts/settings">Settings</Link>
      <Link href="/exercise/layouts/profile">Profile</Link>
    </>
  );
}
