// Backup reminder system
const BACKUP_REMINDER_KEY = "texcompliance_last_backup_reminder";
const BACKUP_INTERVAL_DAYS = 7; // Remind every 7 days

export function shouldShowBackupReminder(): boolean {
    if (typeof window === "undefined") return false;

    const lastReminder = localStorage.getItem(BACKUP_REMINDER_KEY);

    if (!lastReminder) {
        return true; // Never shown before
    }

    const lastReminderDate = new Date(lastReminder);
    const daysSinceLastReminder = Math.floor(
        (Date.now() - lastReminderDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    return daysSinceLastReminder >= BACKUP_INTERVAL_DAYS;
}

export function markBackupReminderShown(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(BACKUP_REMINDER_KEY, new Date().toISOString());
}

export function dismissBackupReminderForToday(): void {
    if (typeof window === "undefined") return;
    // Set reminder for tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    localStorage.setItem(BACKUP_REMINDER_KEY, tomorrow.toISOString());
}
