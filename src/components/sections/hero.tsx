import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import { CodeViews } from "../ui/code-views";

export function Hero() {
  return (
    <section
      id="home"
      className="container px-20 flex flex-col justify-left items-left text-left min-h-[calc(100vh-5rem)] py-20"
    >
      <CodeViews
        codeStart="class Developer implement FullStack {"
        codeChildren={
          <p>
            {`who I am():string {`}
            <br />
            <div className="px-10">return "</div>
          </p>
        }
        codeChildrenEnd={
          <div className="px-10">
            <div className="px-10">"</div>
            {`}`}
          </div>
        }
        codeClose=""
      >
        <h1 className="px-20 text-4xl md:text-6xl font-bold tracking-tighter mb-2 text-balance">
          Hi
          <br />
          I'm Aliesky Perez
          <span className="text-accent">(KnlyDev)</span>
          <br />
          web developer
        </h1>
      </CodeViews>
      <CodeViews
        codeStart=""
        codeChildren="start():Connect Me {"
        codeChildrenEnd={<div className="px-10">{`}`}</div>}
        codeClose="}"
      >
        <div className="px-20">
          <Button asChild size="lg" className="group">
            <Link href="#projects">Contact me!</Link>
          </Button>
        </div>
      </CodeViews>
    </section>
  );
}
