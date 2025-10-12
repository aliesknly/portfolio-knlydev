import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github } from "lucide-react";
import { CodeViews } from "../ui/code-views";

const projects = [
  {
    title: "Monorepo Scaffolder",
    subtitle: "Scalable Architecture Template",
    description:
      "A scaffolding tool designed to kickstart projects based on the Monorepo architecture (Nx/Turborepo) with pre-optimized configurations for TypeScript and Node.js. It accelerates development and promotes code reuse.",
    githubUrl: "https://github.com/aliesknly/monorepo-scafolder",
  },
  {
    title: "NX Scaffolding Template",
    subtitle: "Full-Stack Project Base",
    description:
      "A modular and configurable template for the NX ecosystem, ideal for Full-Stack projects that combine React and NestJS. Includes initial CI/CD configurations and recommended design patterns.",
    githubUrl: "https://github.com/aliesknly/nx-scafold",
  },
];

export function Projects() {
  return (
    <section id="projects" className="container px-20 py-24 sm:py-32">
      <CodeViews codeStart="git init" codeClose="git push origin master">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Solutions and Open Source: Recent Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto py-10">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col bg-card/80">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2" />
                    View on GitHub
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </CodeViews>
    </section>
  );
}
