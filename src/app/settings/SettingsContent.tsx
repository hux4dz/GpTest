"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
    Building2,
    Mail,
    Phone,
    MapPin,
    Save,
    Download,
    Upload,
    Trash2,
    AlertCircle,
    CheckCircle2,
    Info,
    Database,
    FileText,
    Shield,
    History,
    Clock
} from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { type Product, type OrganizationSettings, type AuditLog } from "@/lib/db";
import { useRouter } from "next/navigation";

interface SettingsContentProps {
    productsCount: number;
    assessmentsCount: number;
    products: Product[];
    settings: OrganizationSettings;
    logs: AuditLog[];
}

export function SettingsContent({ productsCount, assessmentsCount, products, settings, logs }: SettingsContentProps) {
    const router = useRouter();
    const [organizationName, setOrganizationName] = useState(settings.name);
    const [contactEmail, setContactEmail] = useState(settings.email);
    const [contactPhone, setContactPhone] = useState(settings.phone);
    const [address, setAddress] = useState(settings.address);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showExportDialog, setShowExportDialog] = useState(false);

    // Helper to format date
    const formatDate = (dateString: string) => {
        try {
            return new Date(dateString).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: 'numeric',
                second: 'numeric'
            });
        } catch (e) {
            return dateString;
        }
    };

    // Helper to get action badge color
    const getActionColor = (action: string) => {
        if (action.includes('CREATE')) return 'bg-blue-500/10 text-blue-600 border-blue-200';
        if (action.includes('UPDATE')) return 'bg-amber-500/10 text-amber-600 border-amber-200';
        if (action.includes('DELETE')) return 'bg-red-500/10 text-red-600 border-red-200';
        if (action.includes('RESTORE')) return 'bg-emerald-500/10 text-emerald-600 border-emerald-200';
        if (action.includes('CLEAR')) return 'bg-red-500/10 text-red-600 border-red-200';
        return 'bg-muted text-muted-foreground';
    };

    const handleSaveSettings = async () => {
        try {
            const newSettings: OrganizationSettings = {
                name: organizationName,
                email: contactEmail,
                phone: contactPhone,
                address: address
            };

            const { saveSettingsAction } = await import("@/app/actions");
            await saveSettingsAction(newSettings);

            toast.success("Settings saved successfully");
            router.refresh();
        } catch (error) {
            toast.error("Failed to save settings");
            console.error(error);
        }
    };

    const handleExportSettings = () => {
        const settingsExport = {
            version: "1.0.0",
            exportedAt: new Date().toISOString(),
            type: "settings",
            organization: {
                name: organizationName,
                email: contactEmail,
                phone: contactPhone,
                address: address
            }
        };

        const blob = new Blob([JSON.stringify(settingsExport, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `texcompliance_settings_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        toast.success("Settings exported successfully");
        setShowExportDialog(false);
    };

    const handleExportAllData = () => {
        try {
            const orgSettings = {
                name: organizationName,
                email: contactEmail,
                phone: contactPhone,
                address: address
            };

            const fullBackup = {
                version: "1.0.0",
                exportedAt: new Date().toISOString(),
                type: "full_backup",
                organization: orgSettings,
                database: { products }
            };

            const blob = new Blob([JSON.stringify(fullBackup, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `texcompliance_full_backup_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            toast.success("Full backup exported successfully");
        } catch (error) {
            toast.error("Failed to export backup");
            console.error(error);
        }
    };

    const handleImportSettings = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (event) => {
                    try {
                        const data = JSON.parse(event.target?.result as string);
                        if (data.organization) {
                            const newName = data.organization.name || organizationName;
                            const newEmail = data.organization.email || contactEmail;
                            const newPhone = data.organization.phone || contactPhone;
                            const newAddress = data.organization.address || address;

                            setOrganizationName(newName);
                            setContactEmail(newEmail);
                            setContactPhone(newPhone);
                            setAddress(newAddress);

                            const newSettings: OrganizationSettings = {
                                name: newName,
                                email: newEmail,
                                phone: newPhone,
                                address: newAddress
                            };

                            const { saveSettingsAction } = await import("@/app/actions");
                            await saveSettingsAction(newSettings);

                            toast.success("Settings imported successfully");
                            router.refresh();
                        } else {
                            toast.error("Invalid settings file");
                        }
                    } catch (error) {
                        toast.error("Failed to import settings");
                        console.error(error);
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    };

    const handleImportAllData = async () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = async (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (event) => {
                    try {
                        const data = JSON.parse(event.target?.result as string);

                        if (data.type !== "full_backup") {
                            toast.error("Invalid backup file. Please select a full backup file.");
                            return;
                        }

                        // Prepare organization settings if present
                        let importedSettings: OrganizationSettings | undefined;
                        if (data.organization) {
                            importedSettings = {
                                name: data.organization.name,
                                email: data.organization.email,
                                phone: data.organization.phone,
                                address: data.organization.address
                            };

                            // Update local state
                            setOrganizationName(importedSettings.name);
                            setContactEmail(importedSettings.email);
                            setContactPhone(importedSettings.phone);
                            setAddress(importedSettings.address);
                        }

                        // Restore database using server action
                        if (data.database && data.database.products) {
                            const { restoreBackupAction } = await import("@/app/actions");
                            await restoreBackupAction(data.database.products, importedSettings);
                        }

                        toast.success("Full backup restored successfully! Reloading...");

                        setTimeout(() => {
                            window.location.href = "/";
                        }, 1500);
                    } catch (error) {
                        toast.error("Failed to restore backup. File may be corrupted.");
                        console.error(error);
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    };

    const handleClearAllData = async () => {
        try {
            console.log("Starting clear all data...");

            // Clear products, assessments, and reset settings using server action
            const { clearAllDataAction } = await import("@/app/actions");
            console.log("Calling clearAllDataAction...");
            await clearAllDataAction();
            console.log("Server action completed");

            toast.success("All data cleared successfully! Reloading...");
            setShowDeleteDialog(false);

            setTimeout(() => {
                console.log("Reloading page...");
                window.location.href = "/";
            }, 1500);
        } catch (error) {
            console.error("Error clearing data:", error);
            toast.error(`Failed to clear data: ${error instanceof Error ? error.message : 'Unknown error'}`);
            setShowDeleteDialog(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your organization details and system preferences.</p>
            </div>

            {/* System Overview */}
            <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Database className="h-5 w-5" />
                        System Overview
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-500/10 rounded-lg">
                                <Building2 className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">{productsCount}</div>
                                <div className="text-sm text-muted-foreground">Products</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-emerald-500/10 rounded-lg">
                                <Shield className="h-5 w-5 text-emerald-600" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">{assessmentsCount}</div>
                                <div className="text-sm text-muted-foreground">Assessments</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-purple-500/10 rounded-lg">
                                <FileText className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">Local File</div>
                                <div className="text-sm text-muted-foreground">Storage Type</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Organization Details */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Building2 className="h-5 w-5" />
                        Organization Details
                    </CardTitle>
                    <CardDescription>
                        Update your organization information for compliance reports and documentation.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="org-name">Organization Name</Label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="org-name"
                                value={organizationName}
                                onChange={(e) => setOrganizationName(e.target.value)}
                                className="pl-10"
                                placeholder="Enter organization name"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="contact-email">Contact Email</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="contact-email"
                                type="email"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                className="pl-10"
                                placeholder="email@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="contact-phone">Contact Phone</Label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="contact-phone"
                                type="tel"
                                value={contactPhone}
                                onChange={(e) => setContactPhone(e.target.value)}
                                className="pl-10"
                                placeholder="+1 (555) 123-4567"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="pl-10"
                                placeholder="Enter organization address"
                            />
                        </div>
                    </div>

                    <Button onClick={handleSaveSettings} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Changes
                    </Button>
                </CardContent>
            </Card>

            {/* Audit Log Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <History className="h-5 w-5" />
                        Audit Trail
                    </CardTitle>
                    <CardDescription>
                        Recent system actions and changes.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full rounded-md border p-4 overflow-y-auto">
                        {logs.length === 0 ? (
                            <div className="text-center text-muted-foreground py-8">
                                <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                <p>No logs recorded yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {logs.map((log) => (
                                    <div key={log.id} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
                                        <div className={`mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getActionColor(log.action)}`}>
                                            {log.action.replace('_', ' ')}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium leading-none mb-1">{log.details}</p>
                                            <time className="text-xs text-muted-foreground">{formatDate(log.timestamp)}</time>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Data Management */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Database className="h-5 w-5" />
                        Backup & Restore
                    </CardTitle>
                    <CardDescription>
                        Export and import your compliance data to prevent data loss.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-3">
                        <div className="flex items-start gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div className="flex-1">
                                <h4 className="font-semibold text-sm mb-1">Local Storage</h4>
                                <p className="text-sm text-muted-foreground">
                                    Your data is stored locally on your hard drive (data/db.json). Export regularly to create external backups.
                                </p>
                            </div>
                        </div>

                        {/* Full Backup Section */}
                        <div className="p-4 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-lg border border-emerald-500/20">
                            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                Full Backup (Recommended)
                            </h4>
                            <p className="text-sm text-muted-foreground mb-3">
                                Includes all products, assessments, and organization settings.
                            </p>
                            <div className="grid gap-2 md:grid-cols-2">
                                <Button variant="default" onClick={handleExportAllData} className="gap-2 justify-start bg-emerald-600 hover:bg-emerald-700">
                                    <Download className="h-4 w-4" />
                                    <div className="text-left">
                                        <div className="font-medium">Export Full Backup</div>
                                        <div className="text-xs opacity-90">All data</div>
                                    </div>
                                </Button>

                                <Button variant="outline" onClick={handleImportAllData} className="gap-2 justify-start border-emerald-500/50 hover:bg-emerald-500/10">
                                    <Upload className="h-4 w-4" />
                                    <div className="text-left">
                                        <div className="font-medium">Restore Full Backup</div>
                                        <div className="text-xs text-muted-foreground">Import all data</div>
                                    </div>
                                </Button>
                            </div>
                        </div>

                        {/* Settings Only Section */}
                        <div className="p-4 bg-muted/50 rounded-lg border">
                            <h4 className="font-semibold text-sm mb-2">Settings Only</h4>
                            <p className="text-sm text-muted-foreground mb-3">
                                Export or import organization settings only (no product data).
                            </p>
                            <div className="grid gap-2 md:grid-cols-2">
                                <Button variant="outline" onClick={() => setShowExportDialog(true)} className="gap-2 justify-start">
                                    <Download className="h-4 w-4" />
                                    <div className="text-left">
                                        <div className="font-medium">Export Settings</div>
                                        <div className="text-xs text-muted-foreground">Configuration only</div>
                                    </div>
                                </Button>

                                <Button variant="outline" onClick={handleImportSettings} className="gap-2 justify-start">
                                    <Upload className="h-4 w-4" />
                                    <div className="text-left">
                                        <div className="font-medium">Import Settings</div>
                                        <div className="text-xs text-muted-foreground">Restore config</div>
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-destructive/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive">
                        <AlertCircle className="h-5 w-5" />
                        Danger Zone
                    </CardTitle>
                    <CardDescription>
                        Irreversible actions that will affect your data.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                            <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                            <div className="flex-1">
                                <h4 className="font-semibold text-sm mb-1">Clear All Data</h4>
                                <p className="text-sm text-muted-foreground mb-3">
                                    This will permanently delete all products, assessments, and reset settings to default. This action cannot be undone.
                                </p>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => setShowDeleteDialog(true)}
                                    className="gap-2"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Clear All Data
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* About */}
            <Card>
                <CardHeader>
                    <CardTitle>About TexCompliance Manager</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Version</span>
                        <Badge variant="outline">1.0.0</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Framework Support</span>
                        <div className="flex gap-1">
                            <Badge variant="secondary" className="text-xs">CRA</Badge>
                            <Badge variant="secondary" className="text-xs">NIS2</Badge>
                            <Badge variant="secondary" className="text-xs">GDPR</Badge>
                            <Badge variant="secondary" className="text-xs">ISO 27001</Badge>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Data Storage</span>
                        <Badge variant="outline">Local JSON</Badge>
                    </div>
                    <div className="pt-3 border-t">
                        <p className="text-xs text-muted-foreground">
                            TexCompliance Manager helps Tex Automation ensure product compliance with EU NIS2, Cyber Resilience Act (CRA), GDPR, and ISO 27001 regulations.
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Export Dialog */}
            <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Download className="h-5 w-5" />
                            Export Settings
                        </DialogTitle>
                        <DialogDescription>
                            Download your organization settings as a JSON file.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="rounded-lg bg-muted p-4">
                            <h4 className="font-semibold text-sm mb-2">What will be exported:</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                    Organization details
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                    Contact information
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                    System preferences
                                </li>
                            </ul>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Note: Product and assessment data are stored separately and not included in this export.
                        </p>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowExportDialog(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleExportSettings} className="gap-2">
                            <Download className="h-4 w-4" />
                            Export Settings
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive">
                            <Trash2 className="h-5 w-5" />
                            Clear All Data
                        </DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. Are you absolutely sure?
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4">
                            <p className="text-sm text-destructive font-medium mb-2">
                                ⚠️ Warning: This will permanently delete:
                            </p>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• All {productsCount} products</li>
                                <li>• All {assessmentsCount} assessments</li>
                                <li>• All compliance data</li>
                                <li>• All settings and preferences</li>
                            </ul>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Make sure you have exported your data before proceeding.
                        </p>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleClearAllData} className="gap-2">
                            <Trash2 className="h-4 w-4" />
                            Yes, Clear All Data
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
