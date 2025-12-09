"use client";

import { getProducts } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Plus, Box, TrendingUp, AlertCircle, Trash2 } from "lucide-react";
import Link from "next/link";
import { REGULATION_INFO } from "@/lib/regulations";
import { deleteProductAction } from "@/app/actions";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

interface ProductsPageContentProps {
    initialProducts: Awaited<ReturnType<typeof getProducts>>;
}

export function ProductsPageContent({ initialProducts }: ProductsPageContentProps) {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<{ id: string; name: string } | null>(null);
    const [deleting, setDeleting] = useState(false);

    const products = initialProducts;

    const calculateCompliance = (product: any) => {
        const assessments = Object.values(product.assessments);
        if (assessments.length === 0) return 0;

        const totalAnswers = assessments.reduce((acc: number, assessment: any) => {
            return acc + Object.keys(assessment.answers).length;
        }, 0);

        const compliantAnswers = assessments.reduce((acc: number, assessment: any) => {
            return acc + Object.values(assessment.answers).filter(Boolean).length;
        }, 0);

        return totalAnswers > 0 ? Math.round((compliantAnswers / totalAnswers) * 100) : 0;
    };

    const handleDeleteClick = (product: { id: string; name: string }) => {
        setProductToDelete(product);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!productToDelete) return;

        setDeleting(true);
        try {
            await deleteProductAction(productToDelete.id);
            toast.success(`Product "${productToDelete.name}" deleted successfully`);
            setDeleteDialogOpen(false);
            setProductToDelete(null);
        } catch (error: any) {
            toast.error("Failed to delete product: " + error.message);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
                        <p className="text-muted-foreground">Manage your hardware and software inventory.</p>
                    </div>
                    <Link href="/products/new">
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" /> Add Product
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.length === 0 ? (
                        <div className="col-span-full flex min-h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center animate-in fade-in-50">
                            <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                                    <Box className="h-10 w-10 text-muted-foreground" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold">No products added</h3>
                                <p className="mb-4 mt-2 text-sm text-muted-foreground">
                                    You haven&apos;t added any products to your inventory yet. Start by adding your hardware or software to track compliance.
                                </p>
                                <Link href="/products/new">
                                    <Button className="gap-2">
                                        <Plus className="h-4 w-4" /> Add Product
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ) : (
                        products.map((product) => {
                            const compliance = calculateCompliance(product);
                            const hasAssessments = Object.keys(product.assessments).length > 0;
                            const assessmentKeys = Object.keys(product.assessments) as Array<"CRA" | "NIS2" | "GDPR" | "ISO27001">;

                            return (
                                <Card key={product.id} className="hover:shadow-lg transition-all relative group">
                                    <CardHeader>
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1 flex-1">
                                                <CardTitle className="text-xl">{product.name}</CardTitle>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className="capitalize">
                                                        {product.type}
                                                    </Badge>
                                                    {hasAssessments && (
                                                        <Badge
                                                            variant={compliance >= 80 ? "success" : compliance >= 50 ? "warning" : "destructive"}
                                                            className="gap-1"
                                                        >
                                                            {compliance >= 80 ? (
                                                                <TrendingUp className="h-3 w-3" />
                                                            ) : (
                                                                <AlertCircle className="h-3 w-3" />
                                                            )}
                                                            {compliance}%
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleDeleteClick({ id: product.id, name: product.name });
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <CardDescription className="line-clamp-2">
                                            {product.description || "No description provided."}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {(['CRA', 'NIS2', 'GDPR', 'ISO27001'] as const).map((reg) => {
                                                const info = REGULATION_INFO[reg];
                                                const hasAssessment = assessmentKeys.includes(reg);
                                                return (
                                                    <Badge
                                                        key={reg}
                                                        variant={hasAssessment ? "secondary" : "outline"}
                                                        className="text-xs gap-1"
                                                    >
                                                        <span>{info.icon}</span>
                                                        {hasAssessment ? `✓ ${reg}` : reg}
                                                    </Badge>
                                                );
                                            })}
                                        </div>
                                    </CardContent>
                                    <CardFooter className="gap-2">
                                        <Link href={`/assessment/${product.id}`} className="flex-1">
                                            <Button variant="default" className="w-full">
                                                {hasAssessments ? "Continue Assessment" : "Start Assessment"}
                                            </Button>
                                        </Link>
                                    </CardFooter>
                                </Card>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive">
                            <Trash2 className="h-5 w-5" />
                            Delete Product
                        </DialogTitle>
                        <DialogDescription className="pt-4">
                            Are you sure you want to delete <strong>{productToDelete?.name}</strong>?
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4">
                            <p className="text-sm text-destructive">
                                <strong>Warning:</strong> This action cannot be undone. All assessment data for this product will be permanently deleted.
                            </p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDeleteDialogOpen(false)}
                            disabled={deleting}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDeleteConfirm}
                            disabled={deleting}
                            className="gap-2"
                        >
                            <Trash2 className="h-4 w-4" />
                            {deleting ? "Deleting..." : "Delete Product"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
