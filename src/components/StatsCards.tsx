"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Product } from "@/lib/db";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { REGULATION_INFO, ALL_REQUIREMENTS, getRequirementsForProductType } from "@/lib/regulations";
import { ARTICLE_INFO } from "@/lib/articleInfo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink, AlertCircle, TrendingUp, TrendingDown, Minus, Info } from "lucide-react";

interface StatsCardsProps {
    products: Product[];
}

interface ComplianceGap {
    productId: string;
    productName: string;
    productType: string;
    regulation: "NIS2" | "CRA" | "GDPR" | "ISO27001";
    requirementId: string;
    requirementTitle: string;
    requirementArticle: string;
}

interface AssessmentDetail {
    productId: string;
    productName: string;
    productType: string;
    regulation: "NIS2" | "CRA" | "GDPR" | "ISO27001";
    totalRequirements: number;
    compliantRequirements: number;
    progress: number;
    updatedAt: string;
}

export function StatsCards({ products }: StatsCardsProps) {
    const [selectedStat, setSelectedStat] = useState<string | null>(null);
    const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

    const totalProducts = products.length;

    // Calculate active assessments with details - FIXED to count all requirements
    const assessmentDetails: AssessmentDetail[] = [];
    products.forEach(product => {
        Object.entries(product.assessments).forEach(([regulation, assessment]) => {
            // Get all requirements for this regulation and product type
            const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === regulation);
            const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

            const totalReqs = applicableReqs.length; // ALL requirements, not just answered
            const compliantReqs = Object.values(assessment.answers).filter(Boolean).length;
            const progress = totalReqs > 0 ? Math.round((compliantReqs / totalReqs) * 100) : 0;

            assessmentDetails.push({
                productId: product.id,
                productName: product.name,
                productType: product.type,
                regulation: regulation as "NIS2" | "CRA" | "GDPR" | "ISO27001",
                totalRequirements: totalReqs,
                compliantRequirements: compliantReqs,
                progress,
                updatedAt: assessment.updatedAt
            });
        });
    });

    const totalAssessments = assessmentDetails.length;

    // Calculate compliance gaps with details
    const complianceGaps: ComplianceGap[] = [];
    let totalGapCount = 0;

    products.forEach(product => {
        Object.entries(product.assessments).forEach(([regulation, assessment]) => {
            // Get all requirements for this regulation
            const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === regulation);
            const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

            // Count gaps: requirements that are either not answered OR marked as non-compliant
            applicableReqs.forEach(req => {
                const isAnswered = req.id in assessment.answers;
                const isCompliant = assessment.answers[req.id];

                if (!isAnswered || !isCompliant) {
                    totalGapCount++;
                    complianceGaps.push({
                        productId: product.id,
                        productName: product.name,
                        productType: product.type,
                        regulation: regulation as "NIS2" | "CRA" | "GDPR" | "ISO27001",
                        requirementId: req.id,
                        requirementTitle: req.title,
                        requirementArticle: req.article
                    });
                }
            });
        });
    });

    // Calculate average compliance across all assessments - FIXED
    let totalCompliance = 0;
    let assessmentCount = 0;

    products.forEach(product => {
        Object.entries(product.assessments).forEach(([regulation, assessment]) => {
            // Get all requirements for this regulation and product type
            const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === regulation);
            const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

            const totalReqs = applicableReqs.length;
            const compliant = Object.values(assessment.answers).filter(Boolean).length;

            if (totalReqs > 0) {
                totalCompliance += (compliant / totalReqs) * 100;
                assessmentCount++;
            }
        });
    });

    const avgCompliance = assessmentCount > 0 ? Math.round(totalCompliance / assessmentCount) : 0;

    const stats = [
        {
            id: "products",
            title: "Total Products",
            value: totalProducts,
            description: "Registered in catalog",
            icon: "📦",
            color: "from-blue-500/10 to-blue-500/5",
            textColor: "text-blue-600 dark:text-blue-400",
            details: "Total number of hardware, software, and service products registered in your compliance system."
        },
        {
            id: "assessments",
            title: "Active Assessments",
            value: totalAssessments,
            description: "In progress",
            icon: "🛡️",
            color: "from-emerald-500/10 to-emerald-500/5",
            textColor: "text-emerald-600 dark:text-emerald-400",
            details: "Number of compliance assessments currently being tracked across CRA, NIS2, GDPR, and ISO 27001 frameworks."
        },
        {
            id: "gaps",
            title: "Compliance Gaps",
            value: totalGapCount,
            description: "Requires attention",
            icon: "⚠️",
            color: "from-amber-500/10 to-amber-500/5",
            textColor: "text-amber-600 dark:text-amber-400",
            details: "Requirements that are marked as non-compliant and need immediate attention."
        },
        {
            id: "average",
            title: "Avg. Compliance",
            value: `${avgCompliance}%`,
            description: "Overall score",
            icon: "📊",
            color: "from-purple-500/10 to-purple-500/5",
            textColor: "text-purple-600 dark:text-purple-400",
            details: "Average compliance score across all active assessments. This represents your overall compliance posture."
        }
    ];

    const getProgressIcon = (progress: number) => {
        if (progress >= 80) return { Icon: TrendingUp, color: "text-emerald-500" };
        if (progress >= 50) return { Icon: Minus, color: "text-amber-500" };
        return { Icon: TrendingDown, color: "text-red-500" };
    };

    return (
        <>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setSelectedStat(stat.id)}
                    >
                        <Card className={`bg-gradient-to-br ${stat.color} border-none shadow-sm hover:shadow-md transition-all cursor-pointer`}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </CardTitle>
                                <span className="text-2xl">{stat.icon}</span>
                            </CardHeader>
                            <CardContent>
                                <div className={`text-3xl font-bold ${stat.textColor}`}>
                                    {stat.value}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {stat.description}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Info Dialog */}
            <Dialog open={selectedStat !== null} onOpenChange={() => setSelectedStat(null)}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <span className="text-2xl">{stats.find(s => s.id === selectedStat)?.icon}</span>
                            {stats.find(s => s.id === selectedStat)?.title}
                        </DialogTitle>
                        <DialogDescription className="pt-4">
                            {stats.find(s => s.id === selectedStat)?.details}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="rounded-lg bg-muted p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Current Value</span>
                                <span className={`text-2xl font-bold ${stats.find(s => s.id === selectedStat)?.textColor}`}>
                                    {stats.find(s => s.id === selectedStat)?.value}
                                </span>
                            </div>
                        </div>

                        {/* Active Assessments Details */}
                        {selectedStat === 'assessments' && (
                            <div className="space-y-4">
                                {assessmentDetails.length === 0 ? (
                                    <div className="text-center py-4">
                                        <p className="text-sm text-muted-foreground mb-3">No assessments started yet.</p>
                                        <Link href="/products">
                                            <Button onClick={() => setSelectedStat(null)}>
                                                Go to Products
                                            </Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <>
                                        <div className="space-y-2">
                                            <h4 className="font-semibold text-sm">Assessment Progress:</h4>
                                            {assessmentDetails.map((assessment) => {
                                                const regInfo = REGULATION_INFO[assessment.regulation];
                                                const { Icon: ProgressIcon, color: progressColor } = getProgressIcon(assessment.progress);
                                                return (
                                                    <Link
                                                        key={`${assessment.productId}-${assessment.regulation}`}
                                                        href={`/assessment/${assessment.productId}`}
                                                        onClick={() => setSelectedStat(null)}
                                                    >
                                                        <Card className="hover:shadow-md transition-all cursor-pointer">
                                                            <CardContent className="p-4">
                                                                <div className="flex items-start justify-between gap-4">
                                                                    <div className="space-y-2 flex-1">
                                                                        <div className="flex items-center gap-2 flex-wrap">
                                                                            <Badge variant="outline" className="text-xs">
                                                                                {assessment.productName}
                                                                            </Badge>
                                                                            <Badge variant="secondary" className="text-xs gap-1">
                                                                                <span>{regInfo.icon}</span>
                                                                                {assessment.regulation}
                                                                            </Badge>
                                                                            <Badge variant="outline" className="text-xs capitalize">
                                                                                {assessment.productType}
                                                                            </Badge>
                                                                        </div>
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex-1">
                                                                                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                                                                    <span>{assessment.compliantRequirements} of {assessment.totalRequirements} compliant</span>
                                                                                    <span className={`font-semibold ${progressColor}`}>{assessment.progress}%</span>
                                                                                </div>
                                                                                <div className="w-full bg-secondary rounded-full h-2">
                                                                                    <div
                                                                                        className={`h-full rounded-full transition-all ${assessment.progress >= 80 ? 'bg-emerald-500' :
                                                                                            assessment.progress >= 50 ? 'bg-amber-500' :
                                                                                                'bg-red-500'
                                                                                            }`}
                                                                                        style={{ width: `${assessment.progress}%` }}
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                            <ProgressIcon className={`h-5 w-5 ${progressColor}`} />
                                                                        </div>
                                                                    </div>
                                                                    <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                                                </div>
                                                            </CardContent>
                                                        </Card>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Compliance Gaps Details */}
                        {selectedStat === 'gaps' && (
                            <div className="space-y-4">
                                {complianceGaps.length === 0 ? (
                                    <div className="text-center py-8 text-emerald-600 dark:text-emerald-400">
                                        <p className="font-semibold">🎉 No compliance gaps!</p>
                                        <p className="text-sm text-muted-foreground mt-1">All assessed requirements are compliant.</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex items-start gap-2 text-sm text-amber-600 dark:text-amber-400 bg-amber-500/10 p-3 rounded-lg">
                                            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                            <p>
                                                <strong>Action Required:</strong> The following {complianceGaps.length} requirement{complianceGaps.length > 1 ? 's are' : ' is'} either not assessed or marked as non-compliant. Click on any item to review and update.
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <h4 className="font-semibold text-sm">Non-Compliant Requirements:</h4>
                                            {complianceGaps.map((gap) => {
                                                const regInfo = REGULATION_INFO[gap.regulation];
                                                const articleInfo = ARTICLE_INFO[gap.requirementArticle];
                                                return (
                                                    <Card key={`${gap.productId}-${gap.requirementId}`} className="hover:shadow-md transition-all border-l-4 border-l-amber-500">
                                                        <CardContent className="p-4">
                                                            <div className="flex items-start justify-between gap-4">
                                                                <div className="space-y-1 flex-1">
                                                                    <div className="flex items-center gap-2 flex-wrap">
                                                                        <Badge variant="outline" className="text-xs">
                                                                            {gap.productName}
                                                                        </Badge>
                                                                        <Badge variant="outline" className="text-xs capitalize">
                                                                            {gap.productType}
                                                                        </Badge>
                                                                        <Badge variant="secondary" className="text-xs gap-1">
                                                                            <span>{regInfo.icon}</span>
                                                                            {gap.regulation}
                                                                        </Badge>
                                                                        <Badge
                                                                            variant="outline"
                                                                            className="text-xs cursor-pointer hover:bg-muted transition-colors"
                                                                            onClick={(e) => {
                                                                                e.preventDefault();
                                                                                if (articleInfo) {
                                                                                    setSelectedArticle(gap.requirementArticle);
                                                                                }
                                                                            }}
                                                                        >
                                                                            {gap.requirementArticle}
                                                                            {articleInfo && <Info className="h-3 w-3 ml-1" />}
                                                                        </Badge>
                                                                    </div>
                                                                    <p className="text-sm font-medium">{gap.requirementTitle}</p>
                                                                    <Link
                                                                        href={`/assessment/${gap.productId}`}
                                                                        onClick={() => setSelectedStat(null)}
                                                                        className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                                                                    >
                                                                        Go to assessment
                                                                        <ExternalLink className="h-3 w-3" />
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {selectedStat === 'average' && avgCompliance < 80 && (
                            <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                💡 <strong>Tip:</strong> Focus on completing pending assessments to improve your average compliance score. Aim for 80%+ for excellent compliance posture.
                            </p>
                        )}

                        {selectedStat === 'products' && totalProducts === 0 && (
                            <div className="text-center py-4">
                                <p className="text-sm text-muted-foreground mb-3">No products registered yet.</p>
                                <Link href="/products/new">
                                    <Button onClick={() => setSelectedStat(null)}>
                                        Add Your First Product
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>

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
