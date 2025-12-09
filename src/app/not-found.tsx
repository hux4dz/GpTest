import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileQuestion, Home } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <Card className="max-w-md text-center">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                            <FileQuestion className="h-10 w-10 text-muted-foreground" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl">Page Not Found</CardTitle>
                    <CardDescription>
                        The page you&apos;re looking for doesn&apos;t exist or has been moved.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/">
                        <Button className="gap-2">
                            <Home className="h-4 w-4" />
                            Back to Dashboard
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
