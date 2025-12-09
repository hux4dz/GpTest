"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    HelpCircle,
    BookOpen,
    Shield,
    FileText,
    Settings,
    Download,
    Upload,
    Search,
    ChevronRight
} from "lucide-react";

interface HelpSection {
    id: string;
    title: string;
    icon: React.ReactNode;
    content: React.ReactNode;
}

const helpSections: HelpSection[] = [
    {
        id: "getting-started",
        title: "Getting Started",
        icon: <BookOpen className="h-5 w-5" />,
        content: (
            <div className="space-y-4">
                <h3 className="font-semibold">Welcome to TexCompliance Manager!</h3>
                <p className="text-sm text-muted-foreground">
                    This application helps you manage compliance assessments for your products across multiple regulatory frameworks.
                </p>
                <div className="space-y-2">
                    <h4 className="font-medium text-sm">Quick Start:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Create a product from the Products page</li>
                        <li>Start an assessment for your chosen regulation</li>
                        <li>Answer compliance questions</li>
                        <li>Review your compliance status on the Dashboard</li>
                        <li>Generate reports for stakeholders</li>
                    </ol>
                </div>
            </div>
        )
    },
    {
        id: "products",
        title: "Managing Products",
        icon: <Shield className="h-5 w-5" />,
        content: (
            <div className="space-y-4">
                <h3 className="font-semibold">Product Management</h3>
                <div className="space-y-3">
                    <div>
                        <h4 className="font-medium text-sm mb-1">Creating Products</h4>
                        <p className="text-sm text-muted-foreground">
                            Navigate to Products → New Product. Enter the product name, description, and select the type (Hardware, Software, or Service).
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Product Types</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• <strong>Hardware:</strong> Physical devices and equipment</li>
                            <li>• <strong>Software:</strong> Applications and programs</li>
                            <li>• <strong>Service:</strong> Cloud services and platforms</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Deleting Products</h4>
                        <p className="text-sm text-muted-foreground">
                            Click the trash icon on any product card. This will permanently delete the product and all its assessments.
                        </p>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "assessments",
        title: "Compliance Assessments",
        icon: <FileText className="h-5 w-5" />,
        content: (
            <div className="space-y-4">
                <h3 className="font-semibold">Conducting Assessments</h3>
                <div className="space-y-3">
                    <div>
                        <h4 className="font-medium text-sm mb-1">Supported Frameworks</h4>
                        <div className="flex flex-wrap gap-2 mb-2">
                            <Badge>CRA</Badge>
                            <Badge>NIS2</Badge>
                            <Badge>GDPR</Badge>
                            <Badge>ISO 27001</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Each framework has specific requirements based on your product type.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Product Classification (CRA)</h4>
                        <p className="text-sm text-muted-foreground">
                            For CRA assessments, select your product's criticality class (e.g., Important Class I, Critical) to ensure accurate reporting.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Answering Questions</h4>
                        <p className="text-sm text-muted-foreground">
                            Toggle each requirement to indicate compliance. Click on article badges to view detailed information about specific regulations.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Adding Notes</h4>
                        <p className="text-sm text-muted-foreground">
                            Use the notes field to document evidence, implementation details, or action items for each requirement.
                        </p>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "backup",
        title: "Backup & Restore",
        icon: <Download className="h-5 w-5" />,
        content: (
            <div className="space-y-4">
                <h3 className="font-semibold">Data Protection</h3>
                <div className="space-y-3">
                    <div>
                        <h4 className="font-medium text-sm mb-1">Full Backup (Recommended)</h4>
                        <p className="text-sm text-muted-foreground">
                            Exports all products, assessments, and organization settings as a JSON file. Use this for complete data protection.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Settings Only</h4>
                        <p className="text-sm text-muted-foreground">
                            Exports only organization details without product data. Useful for transferring configuration between systems.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Restoring Data</h4>
                        <p className="text-sm text-muted-foreground">
                            Click "Restore Full Backup" and select your backup file. The system will validate and restore all data, then reload the page.
                        </p>
                    </div>
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                        <p className="text-sm text-amber-900 dark:text-amber-100">
                            💡 <strong>Best Practice:</strong> Export a full backup weekly or before making major changes.
                        </p>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "reports",
        title: "Generating Reports",
        icon: <FileText className="h-5 w-5" />,
        content: (
            <div className="space-y-4">
                <h3 className="font-semibold">Compliance Reports</h3>
                <div className="space-y-3">
                    <div>
                        <h4 className="font-medium text-sm mb-1">Viewing Reports</h4>
                        <p className="text-sm text-muted-foreground">
                            Click <strong>"View Full Report"</strong> to open a comprehensive dashboard. This view includes the executive summary and a detailed table of all findings.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Actions & Downloads</h4>
                        <p className="text-sm text-muted-foreground">
                            From the detailed view, you can:
                        </p>
                        <ul className="text-sm text-muted-foreground space-y-1 mt-1">
                            <li>• <strong>Print / PDF:</strong> Generate a polished document for signing.</li>
                            <li>• <strong>Download TXT:</strong> Get specific files for Summary, Detailed findings, or Gaps analysis.</li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "settings",
        title: "Settings & Configuration",
        icon: <Settings className="h-5 w-5" />,
        content: (
            <div className="space-y-4">
                <h3 className="font-semibold">System Settings</h3>
                <div className="space-y-3">
                    <div>
                        <h4 className="font-medium text-sm mb-1">Organization Details</h4>
                        <p className="text-sm text-muted-foreground">
                            Update your organization name, contact information, and address. These details appear in reports and the sidebar.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Data Storage</h4>
                        <p className="text-sm text-muted-foreground">
                            All data is stored locally on your system. Regular backups are essential to prevent data loss.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-sm mb-1">Clear All Data</h4>
                        <p className="text-sm text-muted-foreground">
                            The Danger Zone allows you to permanently delete all products, assessments, and settings. This action cannot be undone.
                        </p>
                    </div>
                </div>
            </div>
        )
    }
];

export function HelpDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    const [selectedSection, setSelectedSection] = useState<string>("getting-started");

    const currentSection = helpSections.find(s => s.id === selectedSection);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <HelpCircle className="h-5 w-5" />
                        Help & Documentation
                    </DialogTitle>
                    <DialogDescription>
                        Learn how to use TexCompliance Manager effectively
                    </DialogDescription>
                </DialogHeader>

                <div className="flex gap-6 flex-1 overflow-hidden">
                    {/* Sidebar */}
                    <div className="w-48 space-y-1 overflow-y-auto">
                        {helpSections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setSelectedSection(section.id)}
                                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${selectedSection === section.id
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-muted"
                                    }`}
                            >
                                {section.icon}
                                <span className="flex-1 text-left">{section.title}</span>
                                {selectedSection === section.id && (
                                    <ChevronRight className="h-4 w-4" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto pr-2">
                        {currentSection?.content}
                    </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                    <p className="text-xs text-muted-foreground">
                        Version 1.0.0 • TexCompliance Manager
                    </p>
                    <Button onClick={() => onOpenChange(false)}>
                        Close
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export function HelpButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button
                variant="outline"
                size="sm"
                onClick={() => setOpen(true)}
                className="gap-2"
            >
                <HelpCircle className="h-4 w-4" />
                Help
            </Button>
            <HelpDialog open={open} onOpenChange={setOpen} />
        </>
    );
}
