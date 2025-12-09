"use client";

import { useState } from "react";
import { type Requirement } from "@/lib/regulations";
import { type Product, type Assessment } from "@/lib/db";
import { updateAssessmentAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ARTICLE_INFO } from "@/lib/articleInfo";

interface AssessmentFormProps {
    product: Product;
    regulation: "NIS2" | "CRA" | "GDPR" | "ISO27001";
    requirements: Requirement[];
    existingAssessment?: Assessment;
}

export function AssessmentForm({ product, regulation, requirements, existingAssessment }: AssessmentFormProps) {
    const [answers, setAnswers] = useState<Record<string, boolean>>(existingAssessment?.answers || {});
    const [notes, setNotes] = useState<Record<string, string>>(existingAssessment?.notes || {});
    const [classification, setClassification] = useState<string>(existingAssessment?.classification || "Default");
    const [saving, setSaving] = useState(false);
    const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

    const toggleAnswer = (id: string) => {
        setAnswers(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await updateAssessmentAction(
                product.id,
                regulation,
                answers,
                notes,
                regulation === "CRA" ? classification : undefined
            );
            toast.success("Assessment saved successfully");
        } catch (e: any) {
            toast.error("Failed to save assessment: " + e.message);
        } finally {
            setSaving(false);
        }
    };

    const completedCount = Object.values(answers).filter(Boolean).length;
    const progress = Math.round((completedCount / requirements.length) * 100);

    return (
        <>
            <div className="space-y-6">
                {/* Header Stats */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-card p-4 rounded-lg border shadow-sm gap-4">
                    <div>
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            {regulation} Compliance Score
                            <Badge variant={progress === 100 ? "success" : "secondary"}>
                                {progress}%
                            </Badge>
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {completedCount} of {requirements.length} requirements met
                        </p>
                    </div>
                    <Button onClick={handleSave} disabled={saving}>
                        {saving ? "Saving..." : "Save Progress"}
                    </Button>
                </div>

                {/* Classification Selector for CRA */}
                {regulation === "CRA" && (
                    <div className="bg-card p-4 rounded-lg border shadow-sm flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-amber-600 font-semibold">
                            <ShieldAlert className="h-5 w-5" />
                            <h3>Product Classification</h3>
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="classification" className="text-sm font-medium">
                                Determine the criticality class of your product (Annex III):
                            </label>
                            <select
                                id="classification"
                                className="flex h-10 w-full md:w-1/2 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={classification}
                                onChange={(e) => setClassification(e.target.value)}
                            >
                                <option value="Default">Default</option>
                                <option value="Important Class I">Important Class I</option>
                                <option value="Important Class II">Important Class II</option>
                                <option value="Critical">Critical</option>
                            </select>
                            <p className="text-xs text-muted-foreground">
                                Class I includes identity management systems, browsers, PWMs. Class II includes OS, firewalls, microprocessors.
                            </p>
                        </div>
                    </div>
                )}

                {/* Requirements List */}
                <div className="space-y-4">
                    {requirements.map((req) => {
                        const isCompliant = answers[req.id] || false;
                        const articleInfo = ARTICLE_INFO[req.article];

                        return (
                            <Card key={req.id} className={cn("transition-all border-l-4", isCompliant ? "border-l-emerald-500" : "border-l-amber-500/50")}>
                                <CardHeader className="py-4">
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <Badge
                                                    variant="outline"
                                                    className="text-xs font-normal cursor-pointer hover:bg-muted transition-colors"
                                                    onClick={() => articleInfo && setSelectedArticle(req.article)}
                                                >
                                                    {req.article}
                                                    {articleInfo && <Info className="h-3 w-3 ml-1" />}
                                                </Badge>
                                                <Badge variant="outline" className="text-xs font-normal capitalize">
                                                    {req.type}
                                                </Badge>
                                            </div>
                                            <CardTitle className="text-base">{req.title}</CardTitle>
                                            <CardDescription className="text-sm">{req.description}</CardDescription>
                                        </div>
                                        <Button
                                            variant={isCompliant ? "default" : "outline"}
                                            size="sm"
                                            className={cn("w-full sm:w-auto min-w-[140px] gap-2", isCompliant && "bg-emerald-600 hover:bg-emerald-700")}
                                            onClick={() => toggleAnswer(req.id)}
                                        >
                                            {isCompliant ? (
                                                <>
                                                    <CheckCircle2 className="h-4 w-4" />
                                                    Compliant
                                                </>
                                            ) : (
                                                <>
                                                    <Circle className="h-4 w-4" />
                                                    Mark Compliant
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </CardHeader>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* Article Info Dialog */}
            <Dialog open={selectedArticle !== null} onOpenChange={() => setSelectedArticle(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Info className="h-5 w-5 text-primary" />
                            {selectedArticle && ARTICLE_INFO[selectedArticle]?.title}
                        </DialogTitle>
                        <DialogDescription className="pt-4">
                            {selectedArticle && ARTICLE_INFO[selectedArticle]?.summary}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="rounded-lg bg-muted p-4">
                            <h4 className="font-semibold text-sm mb-2">Detailed Information:</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {selectedArticle && ARTICLE_INFO[selectedArticle]?.details}
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-blue-500/10 p-3 rounded-lg">
                            <Info className="h-4 w-4 text-blue-500" />
                            <p>
                                This information is provided as a reference. Always consult the official regulation text for complete requirements.
                            </p>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
