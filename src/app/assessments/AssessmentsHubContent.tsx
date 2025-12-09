"use client";

import { type Product } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { REGULATION_INFO, ALL_REQUIREMENTS, getRequirementsForProductType } from "@/lib/regulations";
import Link from "next/link";
import { useState } from "react";
import { TrendingUp, TrendingDown, Minus, Filter, Search, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";

interface AssessmentsHubContentProps {
    products: Product[];
}

type RegulationType = "ALL" | "CRA" | "NIS2" | "GDPR" | "ISO27001";
type ProductTypeFilter = "ALL" | "hardware" | "software" | "service";
type SortBy = "name" | "progress" | "updated";

interface AssessmentData {
    productId: string;
    productName: string;
    productType: string;
    regulation: "CRA" | "NIS2" | "GDPR" | "ISO27001";
    totalRequirements: number;
    compliantRequirements: number;
    progress: number;
    updatedAt: string;
}

export function AssessmentsHubContent({ products }: AssessmentsHubContentProps) {
    const [regulationFilter, setRegulationFilter] = useState<RegulationType>("ALL");
    const [productTypeFilter, setProductTypeFilter] = useState<ProductTypeFilter>("ALL");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState<SortBy>("updated");

    // Collect all assessments
    const allAssessments: AssessmentData[] = [];
    products.forEach(product => {
        Object.entries(product.assessments).forEach(([regulation, assessment]) => {
            const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === regulation);
            const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

            const totalReqs = applicableReqs.length;
            const compliantReqs = Object.values(assessment.answers).filter(Boolean).length;
            const progress = totalReqs > 0 ? Math.round((compliantReqs / totalReqs) * 100) : 0;

            allAssessments.push({
                productId: product.id,
                productName: product.name,
                productType: product.type,
                regulation: regulation as "CRA" | "NIS2" | "GDPR" | "ISO27001",
                totalRequirements: totalReqs,
                compliantRequirements: compliantReqs,
                progress,
                updatedAt: assessment.updatedAt
            });
        });
    });

    // Apply filters
    let filteredAssessments = allAssessments.filter(assessment => {
        const matchesRegulation = regulationFilter === "ALL" || assessment.regulation === regulationFilter;
        const matchesProductType = productTypeFilter === "ALL" || assessment.productType === productTypeFilter;
        const matchesSearch = searchQuery === "" ||
            assessment.productName.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesRegulation && matchesProductType && matchesSearch;
    });

    // Apply sorting
    filteredAssessments.sort((a, b) => {
        switch (sortBy) {
            case "name":
                return a.productName.localeCompare(b.productName);
            case "progress":
                return b.progress - a.progress;
            case "updated":
                return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
            default:
                return 0;
        }
    });

    // Calculate statistics
    const totalAssessments = allAssessments.length;
    const completedAssessments = allAssessments.filter(a => a.progress === 100).length;
    const inProgressAssessments = allAssessments.filter(a => a.progress > 0 && a.progress < 100).length;
    const notStartedAssessments = allAssessments.filter(a => a.progress === 0).length;
    const avgProgress = totalAssessments > 0
        ? Math.round(allAssessments.reduce((sum, a) => sum + a.progress, 0) / totalAssessments)
        : 0;

    const getProgressIcon = (progress: number) => {
        if (progress >= 80) return { Icon: TrendingUp, color: "text-emerald-500" };
        if (progress >= 50) return { Icon: Minus, color: "text-amber-500" };
        return { Icon: TrendingDown, color: "text-red-500" };
    };

    const getProgressColor = (progress: number) => {
        if (progress >= 80) return "bg-emerald-500";
        if (progress >= 50) return "bg-amber-500";
        return "bg-red-500";
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Assessments Hub</h1>
                <p className="text-muted-foreground">Track and manage all compliance assessments across your products.</p>
            </div>

            {/* Statistics Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Assessments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalAssessments}</div>
                        <p className="text-xs text-muted-foreground mt-1">Across all products</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{completedAssessments}</div>
                        <p className="text-xs text-muted-foreground mt-1">100% compliant</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{inProgressAssessments}</div>
                        <p className="text-xs text-muted-foreground mt-1">Partially complete</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{avgProgress}%</div>
                        <p className="text-xs text-muted-foreground mt-1">Overall completion</p>
                    </CardContent>
                </Card>
            </div>

            {/* Filters and Search */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Filter className="h-5 w-5" />
                        Filters & Search
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search by product name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>

                    {/* Filter Buttons */}
                    <div className="space-y-3">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Regulation</label>
                            <div className="flex flex-wrap gap-2">
                                {(["ALL", "CRA", "NIS2", "GDPR", "ISO27001"] as RegulationType[]).map((reg) => (
                                    <Button
                                        key={reg}
                                        variant={regulationFilter === reg ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setRegulationFilter(reg)}
                                        className="gap-1"
                                    >
                                        {reg !== "ALL" && <span>{REGULATION_INFO[reg as keyof typeof REGULATION_INFO]?.icon}</span>}
                                        {reg}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-2 block">Product Type</label>
                            <div className="flex flex-wrap gap-2">
                                {(["ALL", "hardware", "software", "service"] as ProductTypeFilter[]).map((type) => (
                                    <Button
                                        key={type}
                                        variant={productTypeFilter === type ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setProductTypeFilter(type)}
                                        className="capitalize"
                                    >
                                        {type}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-2 block">Sort By</label>
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant={sortBy === "updated" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSortBy("updated")}
                                    className="gap-1"
                                >
                                    <ArrowUpDown className="h-3 w-3" />
                                    Recently Updated
                                </Button>
                                <Button
                                    variant={sortBy === "name" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSortBy("name")}
                                    className="gap-1"
                                >
                                    <ArrowUpDown className="h-3 w-3" />
                                    Product Name
                                </Button>
                                <Button
                                    variant={sortBy === "progress" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSortBy("progress")}
                                    className="gap-1"
                                >
                                    <ArrowUpDown className="h-3 w-3" />
                                    Progress
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Results Count */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    Showing <strong>{filteredAssessments.length}</strong> of <strong>{totalAssessments}</strong> assessments
                </p>
                {(regulationFilter !== "ALL" || productTypeFilter !== "ALL" || searchQuery !== "") && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            setRegulationFilter("ALL");
                            setProductTypeFilter("ALL");
                            setSearchQuery("");
                        }}
                    >
                        Clear Filters
                    </Button>
                )}
            </div>

            {/* Assessments List */}
            <div className="space-y-3">
                {filteredAssessments.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <p className="text-muted-foreground">No assessments found matching your filters.</p>
                            <Button
                                variant="outline"
                                size="sm"
                                className="mt-4"
                                onClick={() => {
                                    setRegulationFilter("ALL");
                                    setProductTypeFilter("ALL");
                                    setSearchQuery("");
                                }}
                            >
                                Clear Filters
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    filteredAssessments.map((assessment) => {
                        const regInfo = REGULATION_INFO[assessment.regulation];
                        const { Icon: ProgressIcon, color: progressColor } = getProgressIcon(assessment.progress);
                        const lastUpdated = new Date(assessment.updatedAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        });

                        return (
                            <Link key={`${assessment.productId}-${assessment.regulation}`} href={`/assessment/${assessment.productId}`}>
                                <Card className="hover:shadow-md transition-all cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex-1 space-y-2">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <h3 className="font-semibold">{assessment.productName}</h3>
                                                    <Badge variant="outline" className="text-xs capitalize">
                                                        {assessment.productType}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs gap-1">
                                                        <span>{regInfo.icon}</span>
                                                        {assessment.regulation}
                                                    </Badge>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <div className="flex-1 max-w-md">
                                                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                                            <span>{assessment.compliantRequirements} of {assessment.totalRequirements} compliant</span>
                                                            <span className={`font-semibold ${progressColor}`}>{assessment.progress}%</span>
                                                        </div>
                                                        <div className="w-full bg-secondary rounded-full h-2">
                                                            <div
                                                                className={`h-full rounded-full transition-all ${getProgressColor(assessment.progress)}`}
                                                                style={{ width: `${assessment.progress}%` }}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <ProgressIcon className={`h-5 w-5 ${progressColor}`} />
                                                        <div className="text-right">
                                                            <p className="text-xs text-muted-foreground">Last updated</p>
                                                            <p className="text-xs font-medium">{lastUpdated}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })
                )}
            </div>
        </div>
    );
}
