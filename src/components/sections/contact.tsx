import { Button } from "@/components/ui/button";
import { Mail, Linkedin } from "lucide-react";

export function Contact() {
  return (
    <footer id="contact" className="py-24 sm:py-32 bg-card">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready for the Next Project? Let's Connect.
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8 text-balance">
          I am actively seeking challenges that require expertise in backend
          development using Node.js or TypeScript, and software architecture.
          Connect with me to discuss your project or a potential collaboration
          opportunity.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href="mailto:aliesky.perez@gmail.com">
              <Mail className="mr-2" />
              Email Me
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            <a
              href="https://www.linkedin.com/in/alieskyperez/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2" />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
