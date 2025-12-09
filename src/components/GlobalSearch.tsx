"use client";

import { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Box, FileText, ChevronRight, X } from "lucide-react";
import { type Product } from "@/lib/db";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SearchResult {
    type: "product" | "assessment";
    id: string;
    title: string;
    subtitle: string;
    regulation?: string;
    productType?: string;
    href: string;
}

interface GlobalSearchProps {
    products: Product[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function GlobalSearch({ products, open, onOpenChange }: GlobalSearchProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const searchProducts = useCallback((searchQuery: string): SearchResult[] => {
        if (!searchQuery.trim()) return [];

        const lowerQuery = searchQuery.toLowerCase();
        const searchResults: SearchResult[] = [];

        products.forEach((product) => {
            // Search in product name and description
            if (
                product.name.toLowerCase().includes(lowerQuery) ||
                product.description.toLowerCase().includes(lowerQuery)
            ) {
                searchResults.push({
                    type: "product",
                    id: product.id,
                    title: product.name,
                    subtitle: product.description,
                    productType: product.type,
                    href: `/products`
                });
            }

            // Search in assessments
            Object.entries(product.assessments).forEach(([regulation, assessment]) => {
                if (regulation.toLowerCase().includes(lowerQuery)) {
                    const compliantCount = Object.values(assessment.answers).filter(Boolean).length;
                    const totalCount = Object.keys(assessment.answers).length;

                    searchResults.push({
                        type: "assessment",
                        id: `${product.id}-${regulation}`,
                        title: `${product.name} - ${regulation}`,
                        subtitle: `${compliantCount}/${totalCount} requirements met`,
                        regulation: regulation,
                        productType: product.type,
                        href: `/assessment/${product.id}?regulation=${regulation}`
                    });
                }
            });
        });

        return searchResults;
    }, [products]);

    useEffect(() => {
        const results = searchProducts(query);
        setResults(results);
        setSelectedIndex(0);
    }, [query, searchProducts]);

    useEffect(() => {
        if (!open) {
            setQuery("");
            setResults([]);
            setSelectedIndex(0);
        }
    }, [open]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === "Enter" && results[selectedIndex]) {
            e.preventDefault();
            window.location.href = results[selectedIndex].href;
            onOpenChange(false);
        } else if (e.key === "Escape") {
            onOpenChange(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl p-0 gap-0">
                <DialogHeader className="px-4 pt-4 pb-0">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Search products, assessments, regulations..."
                            className="pl-10 pr-10 h-12 text-base"
                            autoFocus
                        />
                        {query && (
                            <button
                                onClick={() => setQuery("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </DialogHeader>

                <div className="max-h-[400px] overflow-y-auto p-2">
                    {query && results.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                            <Search className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p className="text-sm">No results found for "{query}"</p>
                            <p className="text-xs mt-1">Try searching for products or regulations</p>
                        </div>
                    )}

                    {!query && (
                        <div className="text-center py-12 text-muted-foreground">
                            <Search className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p className="text-sm">Start typing to search...</p>
                            <p className="text-xs mt-1">Search across products, assessments, and regulations</p>
                        </div>
                    )}

                    {results.map((result, index) => (
                        <Link
                            key={result.id}
                            href={result.href}
                            onClick={() => onOpenChange(false)}
                            className={cn(
                                "flex items-center gap-3 p-3 rounded-lg transition-colors",
                                index === selectedIndex
                                    ? "bg-primary/10 border border-primary/20"
                                    : "hover:bg-muted border border-transparent"
                            )}
                        >
                            <div className={cn(
                                "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
                                result.type === "product" ? "bg-blue-500/10" : "bg-emerald-500/10"
                            )}>
                                {result.type === "product" ? (
                                    <Box className={cn(
                                        "h-5 w-5",
                                        index === selectedIndex ? "text-blue-600" : "text-blue-500"
                                    )} />
                                ) : (
                                    <FileText className={cn(
                                        "h-5 w-5",
                                        index === selectedIndex ? "text-emerald-600" : "text-emerald-500"
                                    )} />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <p className="font-medium text-sm truncate">{result.title}</p>
                                    {result.productType && (
                                        <Badge variant="outline" className="text-xs capitalize">
                                            {result.productType}
                                        </Badge>
                                    )}
                                    {result.regulation && (
                                        <Badge variant="secondary" className="text-xs">
                                            {result.regulation}
                                        </Badge>
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground truncate">{result.subtitle}</p>
                            </div>

                            <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        </Link>
                    ))}
                </div>

                {results.length > 0 && (
                    <div className="px-4 py-3 border-t bg-muted/30 text-xs text-muted-foreground flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span>↑↓ Navigate</span>
                            <span>↵ Select</span>
                            <span>Esc Close</span>
                        </div>
                        <span>{results.length} result{results.length !== 1 ? 's' : ''}</span>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}

export function GlobalSearchButton({ products }: { products: Product[] }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-muted/50 hover:bg-muted transition-colors text-sm text-muted-foreground w-full"
            >
                <Search className="h-4 w-4" />
                <span className="flex-1 text-left">Search...</span>
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                    <span className="text-xs">⌘</span>K
                </kbd>
            </button>
            <GlobalSearch products={products} open={open} onOpenChange={setOpen} />
        </>
    );
}
