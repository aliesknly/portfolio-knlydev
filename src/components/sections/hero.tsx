import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section id="home" className="container flex flex-col justify-center items-center text-center min-h-[calc(100vh-5rem)] py-20">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-balance">
        Aliesky Perez: Senior Software Developer
        <br />
        <span className="text-accent">Full-Stack JavaScript/TypeScript</span>
      </h1>
      <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8 text-balance">
        Over 10 years of experience transforming ideas into robust and scalable digital solutions with Node.js, React, and NestJS.
      </p>
      <Button asChild size="lg" className="group">
        <Link href="#projects">
          🚀 View Featured Projects
          <MoveRight className="ml-2 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
    </section>
  );
}
