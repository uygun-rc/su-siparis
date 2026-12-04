import { Outlet } from "react-router";
import { Navigation } from "./Navigation";

export function Layout() {
  return (
    <div className="flex flex-col h-screen bg-white">
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>
      <Navigation />
    </div>
  );
}
