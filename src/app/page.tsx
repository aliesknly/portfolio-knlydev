import Link from "next/link";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { CodeExample } from "@/components/sections/code-example";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <header className="p-4 flex items-center justify-between border-b md:hidden sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <Link href="/" className="text-xl font-bold text-foreground">
          KnlyDev
        </Link>
        <SidebarTrigger />
      </header>
      <main>
        <Hero />
        <About />
        <Projects />
        <CodeExample />
        <Contact />
      </main>
    </div>
  );
}
