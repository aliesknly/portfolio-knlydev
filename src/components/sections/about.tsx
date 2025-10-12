import { Separator } from "@/components/ui/separator";
import { CodeViews } from "../ui/code-views";

export function About() {
  return (
    <section id="about" className="container px-20 py-24 sm:py-32">
      <CodeViews
        codeStart="function show_more():string{"
        codeChildren={<p>return "</p>}
        codeChildrenEnd={<p className="px-10">"</p>}
        codeClose="}"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Building the Digital Future: My Journey
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 text-balance">
            I am Aliesky Perez, a software developer with over a decade of
            experience dedicated to excellence in Full-Stack development. My
            focus is on architecting scalable and high-performance systems. I've
            applied my technical knowledge in key roles at companies like Arane
            Consulting LLC and Soldev, and collaborated as a freelancer on
            challenging projects. My mission is simple: to deliver clean,
            efficient code and solutions that genuinely impact the business.
          </p>

          <Separator className="my-12 bg-border/50" />

          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-8">
              Expertise in the Modern JavaScript Stack
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="p-4 rounded-lg">
                <h4 className="font-semibold text-lg mb-2 text-accent">
                  Backend
                </h4>
                <p className="text-muted-foreground">
                  Node.js/Express, NestJS (API and Microservice Development)
                </p>
              </div>
              <div className="p-4 rounded-lg">
                <h4 className="font-semibold text-lg mb-2 text-accent">
                  Frontend
                </h4>
                <p className="text-muted-foreground">
                  React (Dynamic User Interfaces)
                </p>
              </div>
              <div className="p-4 rounded-lg">
                <h4 className="font-semibold text-lg mb-2 text-accent">
                  Languages
                </h4>
                <p className="text-muted-foreground">
                  JavaScript & TypeScript (Quality and robustness assurance)
                </p>
              </div>
              <div className="p-4 rounded-lg">
                <h4 className="font-semibold text-lg mb-2 text-accent">
                  Databases
                </h4>
                <p className="text-muted-foreground">
                  MySQL and MongoDB (Relational and NoSQL data management)
                </p>
              </div>
            </div>
          </div>
        </div>
      </CodeViews>
    </section>
  );
}
