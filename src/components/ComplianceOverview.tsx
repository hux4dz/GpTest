"use client";

import { motion } from "framer-motion";
import { type Product } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, TrendingUp, TrendingDown, Minus } from "lucide-react";
import Link from "next/link";
import { REGULATION_INFO, ALL_REQUIREMENTS, getRequirementsForProductType } from "@/lib/regulations";

interface ComplianceOverviewProps {
    products: Product[];
}

export function ComplianceOverview({ products }: ComplianceOverviewProps) {
    const calculateCompliance = (product: Product) => {
        const assessments = Object.values(product.assessments);
        if (assessments.length === 0) return 0;

        let totalRequirements = 0;
        let compliantRequirements = 0;

        // For each assessment, get the TOTAL requirements for that regulation and product type
        Object.entries(product.assessments).forEach(([regulation, assessment]) => {
            // Get all requirements for this regulation
            const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === regulation);
            // Filter by product type
            const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

            // Total requirements = all applicable requirements for this regulation
            totalRequirements += applicableReqs.length;

            // Compliant requirements = only those marked as compliant (true)
            compliantRequirements += Object.values(assessment.answers).filter(Boolean).length;
        });

        return totalRequirements > 0 ? Math.round((compliantRequirements / totalRequirements) * 100) : 0;
    };

    const getComplianceStatus = (percentage: number) => {
        if (percentage >= 80) return { label: "Excellent", variant: "success" as const, icon: TrendingUp, color: "text-emerald-500" };
        if (percentage >= 50) return { label: "Good", variant: "warning" as const, icon: Minus, color: "text-amber-500" };
        return { label: "Needs Work", variant: "destructive" as const, icon: TrendingDown, color: "text-red-500" };
    };

    return (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {products.length === 0 ? (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                    <p>No products to display. Add your first product to get started.</p>
                </div>
            ) : (
                products.map((product, index) => {
                    const compliance = calculateCompliance(product);
                    const status = getComplianceStatus(compliance);
                    const StatusIcon = status.icon;
                    const assessmentKeys = Object.keys(product.assessments) as Array<"CRA" | "NIS2" | "GDPR" | "ISO27001">;

                    return (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/assessment/${product.id}`}>
                                <Card className="hover:shadow-lg transition-all cursor-pointer group">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between">
                                            <div className="space-y-1">
                                                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                                    {product.name}
                                                </CardTitle>
                                                <Badge variant="outline" className="text-xs">
                                                    {product.type}
                                                </Badge>
                                            </div>
                                            <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-muted-foreground">Overall Compliance</span>
                                            <div className="flex items-center gap-2">
                                                <StatusIcon className={`h-4 w-4 ${status.color}`} />
                                                <span className={`text-2xl font-bold ${status.color}`}>
                                                    {compliance}%
                                                </span>
                                            </div>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                                            <motion.div
                                                className={`h-full ${compliance >= 80 ? 'bg-emerald-500' :
                                                    compliance >= 50 ? 'bg-amber-500' :
                                                        'bg-red-500'
                                                    }`}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${compliance}%` }}
                                                transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                                            />
                                        </div>

                                        {/* Regulation Badges */}
                                        <div className="flex flex-wrap gap-2 pt-2">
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
                                                        {reg}
                                                    </Badge>
                                                );
                                            })}
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    );
                })
            )}
        </div>
    );
}
