import Header from "@/components/header";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <div className="grid-background"></div>
      <main className="container min-h-screen pb-14">
        <Header />
        <Outlet />
      </main>
      <footer className="border-t border-white/10 bg-slate-950/80 px-6 py-6 text-center text-sm text-slate-400 backdrop-blur">
        Made with love by Sanjib & Antony
      </footer>
    </div>
  );
};

export default AppLayout;
