import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <main className="min-h-screen p-8 flex flex-col items-center gap-6">
      <div className="flex gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Newsletter</CardTitle>
          <CardDescription>Subscribe to updates</CardDescription>
        </CardHeader>
        <CardContent>
          <Input type="email" placeholder="you@example.com" />
        </CardContent>
        <CardFooter>
          <Button className="w-full">Subscribe</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
