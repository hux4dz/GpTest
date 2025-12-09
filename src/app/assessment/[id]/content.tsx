"use client";

import { type Product } from "@/lib/db";
import { type Requirement } from "@/lib/regulations";
import { AssessmentForm } from "@/components/AssessmentForm";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { REGULATION_INFO } from "@/lib/regulations";

interface ContentProps {
    product: Product;
    nis2Reqs: Requirement[];
    craReqs: Requirement[];
    gdprReqs: Requirement[];
    iso27001Reqs: Requirement[];
}

export function AssessmentPageContent({ product, nis2Reqs, craReqs, gdprReqs, iso27001Reqs }: ContentProps) {
    const [activeTab, setActiveTab] = useState<"NIS2" | "CRA" | "GDPR" | "ISO27001">("CRA");

    const tabs = [
        { id: "CRA" as const, reqs: craReqs },
        { id: "NIS2" as const, reqs: nis2Reqs },
        { id: "GDPR" as const, reqs: gdprReqs },
        { id: "ISO27001" as const, reqs: iso27001Reqs },
    ];

    return (
        <div className="space-y-6">
            <div className="border-b">
                <nav className="flex space-x-4 overflow-x-auto" aria-label="Tabs">
                    {tabs.map(({ id }) => {
                        const info = REGULATION_INFO[id];
                        return (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={cn(
                                    "whitespace-nowrap border-b-2 py-4 px-3 text-sm font-medium transition-colors flex items-center gap-2",
                                    activeTab === id
                                        ? "border-primary text-primary"
                                        : "border-transparent text-muted-foreground hover:border-gray-300 hover:text-gray-700"
                                )}
                            >
                                <span className="text-lg">{info.icon}</span>
                                <div className="text-left">
                                    <div className="font-semibold">{id}</div>
                                    <div className="text-xs opacity-70">{info.description}</div>
                                </div>
                            </button>
                        );
                    })}
                </nav>
            </div>

            {tabs.map(({ id, reqs }) => (
                activeTab === id && (
                    <AssessmentForm
                        key={id}
                        product={product}
                        regulation={id}
                        requirements={reqs}
                        existingAssessment={product.assessments?.[id]}
                    />
                )
            ))}
        </div>
    );
}
