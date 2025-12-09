"use client";

import { type Product } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { REGULATION_INFO, ALL_REQUIREMENTS, getRequirementsForProductType } from "@/lib/regulations";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
    FileText,
    Download,
    Eye,
    CheckCircle2,
    XCircle,
    AlertCircle,
    Calendar,
    Building2,
    Shield,
    TrendingUp,
    Printer
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ReportsContentProps {
    products: Product[];
}

type ReportType = "summary" | "detailed" | "gaps";

interface ReportData {
    id: string;
    productId: string;
    productName: string;
    productType: string;
    regulation: "CRA" | "NIS2" | "GDPR" | "ISO27001";
    classification?: string;
    totalRequirements: number;
    compliantRequirements: number;
    nonCompliantRequirements: number;
    progress: number;
    generatedAt: string;
}

export function ReportsContent({ products }: ReportsContentProps) {
    const [selectedReport, setSelectedReport] = useState<ReportData | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Generate report data for all assessments
    const reports: ReportData[] = [];
    products.forEach(product => {
        Object.entries(product.assessments).forEach(([regulation, assessment]) => {
            const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === regulation);
            const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

            const totalReqs = applicableReqs.length;
            const compliantReqs = Object.values(assessment.answers).filter(Boolean).length;
            const nonCompliantReqs = totalReqs - compliantReqs;
            const progress = totalReqs > 0 ? Math.round((compliantReqs / totalReqs) * 100) : 0;

            reports.push({
                id: `${product.id}-${regulation}`,
                productId: product.id,
                productName: product.name,
                productType: product.type,
                regulation: regulation as "CRA" | "NIS2" | "GDPR" | "ISO27001",
                classification: assessment.classification,
                totalRequirements: totalReqs,
                compliantRequirements: compliantReqs,
                nonCompliantRequirements: nonCompliantReqs,
                progress,
                generatedAt: new Date().toISOString()
            });
        });
    });

    // Calculate overall statistics
    const totalProducts = products.length;
    const totalAssessments = reports.length;
    const fullyCompliantAssessments = reports.filter(r => r.progress === 100).length;
    const avgCompliance = reports.length > 0
        ? Math.round(reports.reduce((sum, r) => sum + r.progress, 0) / reports.length)
        : 0;

    const handleDownloadReport = (report: ReportData, type: ReportType) => {
        const product = products.find(p => p.id === report.productId);
        if (!product) return;

        const assessment = product.assessments[report.regulation];
        const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === report.regulation);
        const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

        let content = "";
        const date = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        if (type === "summary") {
            content = `COMPLIANCE REPORT - SUMMARY
Generated: ${date}

Product: ${report.productName}
Type: ${report.productType}
Classification: ${report.classification || 'N/A'}
Regulation: ${report.regulation}

COMPLIANCE OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Overall Progress: ${report.progress}%
Total Requirements: ${report.totalRequirements}
Compliant: ${report.compliantRequirements}
Non-Compliant: ${report.nonCompliantRequirements}

STATUS: ${report.progress === 100 ? '✓ FULLY COMPLIANT' : report.progress >= 80 ? '⚠ MOSTLY COMPLIANT' : '✗ NON-COMPLIANT'}
`;
        } else if (type === "detailed") {
            content = `COMPLIANCE REPORT - DETAILED
Generated: ${date}

Product: ${report.productName}
Type: ${report.productType}
Classification: ${report.classification || 'N/A'}
Regulation: ${report.regulation}

COMPLIANCE OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Overall Progress: ${report.progress}%
Total Requirements: ${report.totalRequirements}
Compliant: ${report.compliantRequirements}
Non-Compliant: ${report.nonCompliantRequirements}

DETAILED REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

`;
            applicableReqs.forEach((req, index) => {
                const isCompliant = assessment.answers[req.id] || false;
                content += `${index + 1}. ${req.article} - ${req.title}
   Status: ${isCompliant ? '✓ COMPLIANT' : '✗ NON-COMPLIANT'}
   Type: ${req.type}
   Description: ${req.description}

`;
            });
        } else if (type === "gaps") {
            const gaps = applicableReqs.filter(req => !assessment.answers[req.id]);
            content = `COMPLIANCE GAPS REPORT
Generated: ${date}

Product: ${report.productName}
Type: ${report.productType}
Classification: ${report.classification || 'N/A'}
Regulation: ${report.regulation}

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Gaps: ${gaps.length}
Compliance Rate: ${report.progress}%

IDENTIFIED GAPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

`;
            gaps.forEach((req, index) => {
                content += `${index + 1}. ${req.article} - ${req.title}
   Type: ${req.type}
   Description: ${req.description}
   Action Required: Review and implement compliance measures

`;
            });
        }

        // Create and download file
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${report.productName}_${report.regulation}_${type}_report_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleViewReport = (report: ReportData) => {
        setSelectedReport(report);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Compliance Reports</h1>
                <p className="text-muted-foreground">Generate and download comprehensive compliance reports for your products.</p>
            </div>

            {/* Overview Statistics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Building2 className="h-4 w-4" />
                            Total Products
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalProducts}</div>
                        <p className="text-xs text-muted-foreground mt-1">In compliance system</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Available Reports
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{totalAssessments}</div>
                        <p className="text-xs text-muted-foreground mt-1">Across all regulations</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Fully Compliant
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{fullyCompliantAssessments}</div>
                        <p className="text-xs text-muted-foreground mt-1">100% compliance</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            Avg. Compliance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{avgCompliance}%</div>
                        <p className="text-xs text-muted-foreground mt-1">Overall progress</p>
                    </CardContent>
                </Card>
            </div>

            {/* Available Reports */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Available Reports</h2>
                {reports.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <p className="text-muted-foreground mb-2">No reports available yet.</p>
                            <p className="text-sm text-muted-foreground">Start by adding products and completing assessments.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {reports.map((report) => {
                            const regInfo = REGULATION_INFO[report.regulation];
                            const statusColor = report.progress === 100
                                ? "text-emerald-600 dark:text-emerald-400"
                                : report.progress >= 80
                                    ? "text-amber-600 dark:text-amber-400"
                                    : "text-red-600 dark:text-red-400";

                            return (
                                <Card key={report.id} className="hover:shadow-lg transition-all cursor-pointer" onClick={() => handleViewReport(report)}>
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="space-y-1">
                                                <CardTitle className="text-base">{report.productName}</CardTitle>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className="text-xs capitalize">
                                                        {report.productType}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs gap-1">
                                                        <span>{regInfo.icon}</span>
                                                        {report.regulation}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <div className={`text-2xl font-bold ${statusColor}`}>
                                                {report.progress}%
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="grid grid-cols-3 gap-2 text-center">
                                            <div>
                                                <div className="text-xs text-muted-foreground">Total</div>
                                                <div className="font-semibold">{report.totalRequirements}</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-muted-foreground">Compliant</div>
                                                <div className="font-semibold text-emerald-600">{report.compliantRequirements}</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-muted-foreground">Gaps</div>
                                                <div className="font-semibold text-red-600">{report.nonCompliantRequirements}</div>
                                            </div>
                                        </div>

                                        <Button
                                            variant="default"
                                            className="w-full gap-2"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleViewReport(report);
                                            }}
                                        >
                                            <Eye className="h-4 w-4" />
                                            View Full Report
                                        </Button>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Report Preview Dialog */}
            <Dialog open={selectedReport !== null} onOpenChange={() => setSelectedReport(null)}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto no-print">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Report Preview: {selectedReport?.productName}
                        </DialogTitle>
                        <DialogDescription>
                            {selectedReport && REGULATION_INFO[selectedReport.regulation].name} Compliance Report
                        </DialogDescription>
                    </DialogHeader>
                    {selectedReport && (
                        <div className="space-y-6">
                            {/* Summary Card */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base">Executive Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <div className="text-sm text-muted-foreground">Product</div>
                                            <div className="font-medium">{selectedReport.productName}</div>
                                        </div>
                                        {selectedReport.regulation === "CRA" && (
                                            <div className="space-y-1">
                                                <div className="text-sm text-muted-foreground">Classification</div>
                                                <div className="font-medium capitalize">{selectedReport.classification || "Default"}</div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 text-center pt-2">
                                        <div className="p-3 bg-muted rounded-lg">
                                            <div className="text-2xl font-bold">{selectedReport.progress}%</div>
                                            <div className="text-xs text-muted-foreground">Score</div>
                                        </div>
                                        <div className="p-3 bg-muted rounded-lg">
                                            <div className="text-2xl font-bold">{selectedReport.totalRequirements}</div>
                                            <div className="text-xs text-muted-foreground">Requirements</div>
                                        </div>
                                        <div className="p-3 bg-green-500/10 rounded-lg">
                                            <div className="text-2xl font-bold text-emerald-600">{selectedReport.compliantRequirements}</div>
                                            <div className="text-xs text-muted-foreground">Compliant</div>
                                        </div>
                                        <div className="p-3 bg-red-500/10 rounded-lg">
                                            <div className="text-2xl font-bold text-red-600">{selectedReport.nonCompliantRequirements}</div>
                                            <div className="text-xs text-muted-foreground">Gaps</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Detailed Table Preview */}
                            <div>
                                <h3 className="text-lg font-semibold mb-3">Detailed Findings</h3>
                                <div className="border rounded-md overflow-hidden">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-muted text-muted-foreground">
                                            <tr>
                                                <th className="p-3 font-medium">ID / Requirement</th>
                                                <th className="p-3 font-medium w-32">Type</th>
                                                <th className="p-3 font-medium w-32 text-right">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {(() => {
                                                const product = products.find(p => p.id === selectedReport.productId);
                                                if (!product) return null;
                                                const assessment = product.assessments[selectedReport.regulation];
                                                const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === selectedReport.regulation);
                                                const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);

                                                // Limit to first 50 items for preview performance if list is huge, though usually manageable
                                                return applicableReqs.map((req) => {
                                                    const isCompliant = assessment.answers[req.id] || false;
                                                    return (
                                                        <tr key={req.id} className="bg-card">
                                                            <td className="p-3">
                                                                <div className="font-mono text-xs text-muted-foreground mb-1">{req.article}</div>
                                                                <div className="font-medium">{req.title}</div>
                                                            </td>
                                                            <td className="p-3 capitalize text-muted-foreground">{req.type}</td>
                                                            <td className="p-3 text-right">
                                                                {isCompliant ? (
                                                                    <span className="text-emerald-600 font-medium flex items-center justify-end gap-1">
                                                                        <CheckCircle2 className="h-3 w-3" /> Compliant
                                                                    </span>
                                                                ) : (
                                                                    <span className="text-red-500 font-medium flex items-center justify-end gap-1">
                                                                        <XCircle className="h-3 w-3" /> Gaps
                                                                    </span>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    );
                                                });
                                            })()}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="sticky bottom-0 bg-background pt-4 border-t flex gap-2">
                                <Button
                                    variant="outline"
                                    className="flex-1 gap-2"
                                    onClick={() => handleDownloadReport(selectedReport, "summary")}
                                >
                                    <Download className="h-4 w-4" />
                                    Summary TXT
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex-1 gap-2"
                                    onClick={() => handleDownloadReport(selectedReport, "detailed")}
                                >
                                    <Download className="h-4 w-4" />
                                    Detailed TXT
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex-1 gap-2"
                                    onClick={() => handleDownloadReport(selectedReport, "gaps")}
                                >
                                    <Download className="h-4 w-4" />
                                    Gaps TXT
                                </Button>
                                <Button
                                    variant="default"
                                    className="flex-1 gap-2"
                                    onClick={() => window.print()}
                                >
                                    <Printer className="h-4 w-4" />
                                    Print / PDF
                                </Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Printable Area - Rendered via Portal directly to body */}
            {mounted && selectedReport && createPortal(
                <div id="printable-report-area" className="hidden">
                    {(() => {
                        const product = products.find(p => p.id === selectedReport.productId);
                        if (!product) return null;
                        const assessment = product.assessments[selectedReport.regulation];
                        const allReqsForRegulation = ALL_REQUIREMENTS.filter(r => r.regulation === selectedReport.regulation);
                        const applicableReqs = getRequirementsForProductType(allReqsForRegulation, product.type);
                        const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

                        return (
                            <div className="p-8 max-w-[210mm] mx-auto">
                                {/* Header */}
                                <div className="mb-8 border-b-2 border-gray-800 pb-4">
                                    <h1 className="text-4xl font-bold mb-2">Compliance Report</h1>
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-xl font-semibold">Tex Compliance Manager</p>
                                            <p className="text-gray-600">Generated on {date}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-3xl font-bold">{selectedReport.regulation}</div>
                                            <div className="uppercase tracking-wide text-sm font-semibold">{product.type}</div>
                                            {assessment.classification && (
                                                <div className="text-sm font-medium mt-1 px-2 py-0.5 bg-gray-100 rounded inline-block border print-border">
                                                    {assessment.classification}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="mb-8 p-4 bg-gray-50 border border-gray-200">
                                    <h2 className="text-lg font-bold uppercase mb-4 text-gray-700 border-b pb-2">Product Information</h2>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-500 uppercase">Product Name</p>
                                            <p className="font-semibold text-lg">{product.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 uppercase">Description</p>
                                            <p>{product.description}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Executive Summary */}
                                <div className="mb-8">
                                    <h2 className="text-lg font-bold uppercase mb-4 text-gray-700 border-b pb-2">Executive Summary</h2>
                                    <div className="grid grid-cols-4 gap-4 text-center">
                                        <div className="p-4 border print-border">
                                            <div className="text-3xl font-bold">{selectedReport.progress}%</div>
                                            <div className="text-xs uppercase mt-1">Overall Score</div>
                                        </div>
                                        <div className="p-4 border print-border bg-gray-50">
                                            <div className="text-3xl font-bold">{selectedReport.totalRequirements}</div>
                                            <div className="text-xs uppercase mt-1">Requirements</div>
                                        </div>
                                        <div className="p-4 border print-border">
                                            <div className="text-3xl font-bold print-success">{selectedReport.compliantRequirements}</div>
                                            <div className="text-xs uppercase mt-1">Compliant</div>
                                        </div>
                                        <div className="p-4 border print-border bg-gray-50">
                                            <div className="text-3xl font-bold print-error">{selectedReport.nonCompliantRequirements}</div>
                                            <div className="text-xs uppercase mt-1">Gaps</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed Findings */}
                                <div>
                                    <h2 className="text-lg font-bold uppercase mb-4 text-gray-700 border-b pb-2">Detailed Assessment Findings</h2>
                                    <table className="w-full text-left text-sm border-collapse">
                                        <thead>
                                            <tr className="bg-gray-100 border-b-2 border-gray-300">
                                                <th className="p-2 font-bold w-[15%]">ID</th>
                                                <th className="p-2 font-bold w-[50%]">Requirement / Description</th>
                                                <th className="p-2 font-bold w-[15%]">Type</th>
                                                <th className="p-2 font-bold w-[20%] text-right">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {applicableReqs.map((req, idx) => {
                                                const isCompliant = assessment.answers[req.id] || false;
                                                const note = assessment.notes[req.id];
                                                return (
                                                    <tr key={req.id} className="border-b border-gray-200 avoid-break">
                                                        <td className="p-3 align-top font-mono text-gray-500">{req.article}</td>
                                                        <td className="p-3 align-top">
                                                            <div className="font-semibold mb-1">{req.title}</div>
                                                            <div className="text-gray-600 mb-1">{req.description}</div>
                                                            {note && <div className="mt-2 text-xs italic bg-gray-50 p-2 border-l-2 border-gray-300">Note: {note}</div>}
                                                        </td>
                                                        <td className="p-3 align-top capitalize text-gray-600">{req.type}</td>
                                                        <td className="p-3 align-top text-right">
                                                            {isCompliant ? (
                                                                <span className="print-success">✓ Compliant</span>
                                                            ) : (
                                                                <span className="print-error">✗ Non-Compliant</span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Footer */}
                                <div className="mt-12 pt-4 border-t border-gray-300 text-center text-xs text-gray-400">
                                    <p>Confidential - Tex Automation Internal Use Only</p>
                                    <p>Page 1 of 1</p>
                                </div>
                            </div>
                        );
                    })()}
                </div>,
                document.body
            )}
        </div>
    );
}
