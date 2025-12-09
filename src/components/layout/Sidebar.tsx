"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShieldCheck, FileText, Settings, Box, ChevronRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { HelpButton } from "@/components/HelpDialog";
import { GlobalSearchButton } from "@/components/GlobalSearch";
import { type Product, type OrganizationSettings } from "@/lib/db";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Products", href: "/products", icon: Box },
    { name: "Assessments", href: "/assessments", icon: ShieldCheck },
    { name: "Reports", href: "/reports", icon: FileText },
    { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ products, settings }: { products: Product[], settings: OrganizationSettings }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const organizationName = settings.name;

    // Close sidebar when pathname changes (mobile navigation)
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Get initials from organization name
    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <>
            {/* Mobile Header */}
            <div className="md:hidden flex items-center p-4 border-b bg-card sticky top-0 z-30 w-full">
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)} className="-ml-2">
                    <Menu className="h-6 w-6" />
                </Button>
                <div className="flex items-center gap-2 ml-2">
                    <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-bold text-sm">TexCompliance</span>
                </div>
            </div>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-gradient-to-b from-card to-card/50 border-r shadow-sm transition-transform duration-300 ease-in-out md:relative md:translate-x-0 h-screen",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Header */}
                <div className="p-6 border-b bg-gradient-to-br from-primary/5 to-transparent flex items-center justify-between">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold tracking-tight">
                                <span className="text-primary">Tex</span>
                                <span className="text-foreground">Compliance</span>
                            </h1>
                        </div>
                    </div>
                    {/* Mobile Close Button */}
                    <Button variant="ghost" size="icon" className="md:hidden -mr-2" onClick={() => setIsOpen(false)}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <div className="pl-6 md:pl-10 pb-0 md:pb-0">
                    <p className="text-xs text-muted-foreground">Manager v1.0</p>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
                    {/* Global Search */}
                    <div className="mb-3">
                        <GlobalSearchButton products={products} />
                    </div>

                    {navigation.map((item) => {
                        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-sm"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon
                                        className={cn(
                                            "h-5 w-5 flex-shrink-0 transition-colors",
                                            isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                                        )}
                                        aria-hidden="true"
                                    />
                                    <span>{item.name}</span>
                                </div>
                                {isActive && (
                                    <ChevronRight className="h-4 w-4 text-primary-foreground" />
                                )}
                            </Link>
                        );
                    })}
                </nav>


                {/* Help Button */}
                <div className="px-3 pb-3">
                    <HelpButton />
                </div>

                {/* Organization Section */}
                <div className="p-3 border-t bg-gradient-to-br from-muted/30 to-transparent">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-card border hover:shadow-sm transition-shadow cursor-pointer">
                        <div className="relative">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold shadow-sm">
                                {getInitials(organizationName)}
                            </div>
                            <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-card"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate text-foreground">{organizationName}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                Administrator
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
