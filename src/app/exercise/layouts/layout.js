
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div>
      <Header />

      <div>
        <Sidebar />

        <main>
          {children}
        </main>
      </div>
    </div>
  );
}
