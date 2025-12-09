"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertCircle, Download, X } from "lucide-react";
import { shouldShowBackupReminder, markBackupReminderShown, dismissBackupReminderForToday } from "@/lib/backupReminder";
import Link from "next/link";

export function BackupReminderDialog() {
    const [showReminder, setShowReminder] = useState(false);

    useEffect(() => {
        // Check if we should show the reminder after a short delay
        const timer = setTimeout(() => {
            if (shouldShowBackupReminder()) {
                setShowReminder(true);
            }
        }, 3000); // Show after 3 seconds

        return () => clearTimeout(timer);
    }, []);

    const handleBackupNow = () => {
        markBackupReminderShown();
        setShowReminder(false);
        // Navigate to settings page
        window.location.href = "/settings";
    };

    const handleRemindLater = () => {
        dismissBackupReminderForToday();
        setShowReminder(false);
    };

    const handleDismiss = () => {
        markBackupReminderShown();
        setShowReminder(false);
    };

    return (
        <Dialog open={showReminder} onOpenChange={setShowReminder}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-amber-600" />
                        Backup Reminder
                    </DialogTitle>
                    <DialogDescription className="pt-4">
                        It's been a while since your last backup. Regular backups protect your compliance data from accidental loss.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-3">
                    <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-4">
                        <h4 className="font-semibold text-sm mb-2 text-amber-900 dark:text-amber-100">
                            Why backup?
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Protect against browser data loss</li>
                            <li>• Transfer data between devices</li>
                            <li>• Keep historical records</li>
                            <li>• Disaster recovery</li>
                        </ul>
                    </div>

                    <p className="text-xs text-muted-foreground">
                        💡 Tip: Set a calendar reminder to backup monthly for best practices.
                    </p>
                </div>

                <DialogFooter className="flex-col sm:flex-row gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleDismiss}
                        className="gap-2"
                    >
                        <X className="h-4 w-4" />
                        Don't remind me again
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRemindLater}
                    >
                        Remind me tomorrow
                    </Button>
                    <Button
                        onClick={handleBackupNow}
                        className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                    >
                        <Download className="h-4 w-4" />
                        Backup Now
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
