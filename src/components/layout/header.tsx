import Link from "next/link";
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Home, User, Code, FolderGit2, Mail, Linkedin, Github } from "lucide-react";

export function Header() {
  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="text-2xl font-bold text-foreground">
          KnlyDev
        </Link>
      </SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="Home">
            <a href="#home"><Home /><span>Home</span></a>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="About Me">
            <a href="#about"><User /><span>About Me</span></a>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="Projects">
            <a href="#projects"><FolderGit2 /><span>Projects</span></a>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="Code Example">
             <a href="#code-example"><Code /><span>Code Example</span></a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarFooter>
        <div className="flex justify-center gap-2">
            <Button asChild variant="ghost" size="icon" aria-label="GitHub">
                <a href="https://github.com/aliesknly" target="_blank" rel="noopener noreferrer">
                    <Github className="size-5 text-sidebar-foreground hover:text-sidebar-accent-foreground" />
                </a>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
                <a href="https://www.linkedin.com/in/aliesky-perez-591b98160/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="size-5 text-sidebar-foreground hover:text-sidebar-accent-foreground" />
                </a>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Email">
                <a href="mailto:aliesky.perez.dev@gmail.com">
                    <Mail className="size-5 text-sidebar-foreground hover:text-sidebar-accent-foreground" />
                </a>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
