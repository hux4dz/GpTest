import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function PlaceholderPage({ title, description }: { title: string; description: string }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 animate-in fade-in-50">
            <div className="p-4 rounded-full bg-muted">
                <Construction className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
                <p className="text-muted-foreground max-w-md mx-auto">
                    {description}
                </p>
            </div>
            <Card className="w-full max-w-md mt-8 border-dashed bg-muted/30">
                <CardHeader>
                    <CardTitle className="text-sm font-code text-center">Feature In Development</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground text-center">
                    This module is part of the implementation roadmap and will be available in the next update.
                </CardContent>
            </Card>
        </div>
    );
}
