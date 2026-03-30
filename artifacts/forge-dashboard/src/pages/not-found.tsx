import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-8xl font-display font-bold text-orange-500 text-glow">404</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">The Path is Lost</h2>
          <p className="text-muted-foreground">
            You've ventured too far into the unknown. This territory has not been charted in the Forge.
          </p>
        </div>
        <Link href="/" className="inline-block mt-4">
          <Button variant="forge" size="lg">Return to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
