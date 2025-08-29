import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-background text-foreground">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold font-headline mb-4">
          Welcome to Chatterbox
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          A modern, AI-powered chat application built with Next.js and Genkit. 
          Start a conversation and experience the future of communication.
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/chat">
              Get Started <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">
              Login
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
