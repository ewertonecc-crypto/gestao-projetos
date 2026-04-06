import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useTenant } from "@/hooks/useTenant";

export default function AppLayout() {
  const { data: tenant } = useTenant();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#050508]">
      <Topbar tenantNome={tenant?.nome} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-[#0F0F1A]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
