export default function SettingsLayout({ children }) {
  return (
    <div>
      <nav>
        <h2>Settings Navigation</h2>
        <p>General Settings</p>
        <p>Account Settings</p>
      </nav>

      <main>
        {children}
      </main>
    </div>
  );
}