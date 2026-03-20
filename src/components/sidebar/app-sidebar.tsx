import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { getUserSession } from "@/lib/next-auth/auth";
import { redirect } from "next/navigation";
import { Logo } from "../logo";
import { Nav } from "./nav";

export async function AppSidebar() {
  const user = await getUserSession();

  if (!user?.id) {
    redirect("/login");
  }

  return (
    <Sidebar collapsible="offcanvas" variant="floating">
      <SidebarHeader className="h-16 flex justify-center items-center">
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <Nav />
      </SidebarContent>
      <SidebarFooter className="flex flex-col">
        <div className="flex items-center justify-center h-10">
          <span className="text-xs text-muted-foreground">
            © 2026 - Artattoo
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
