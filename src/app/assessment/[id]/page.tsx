import { getProduct } from "@/lib/db";
import { ALL_REQUIREMENTS, getRequirementsForProductType } from "@/lib/regulations";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AssessmentPageContent } from "./content";

export default async function AssessmentPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        redirect("/products");
    }

    // Filter requirements by regulation AND product type
    const allNis2 = ALL_REQUIREMENTS.filter(r => r.regulation === "NIS2");
    const allCra = ALL_REQUIREMENTS.filter(r => r.regulation === "CRA");
    const allGdpr = ALL_REQUIREMENTS.filter(r => r.regulation === "GDPR");
    const allIso27001 = ALL_REQUIREMENTS.filter(r => r.regulation === "ISO27001");

    // Apply product type filtering
    const nis2Reqs = getRequirementsForProductType(allNis2, product.type);
    const craReqs = getRequirementsForProductType(allCra, product.type);
    const gdprReqs = getRequirementsForProductType(allGdpr, product.type);
    const iso27001Reqs = getRequirementsForProductType(allIso27001, product.type);

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/products">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        {product.name}
                        <Badge variant="outline" className="capitalize">{product.type}</Badge>
                    </h1>
                    <p className="text-muted-foreground text-sm">Compliance Assessment</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-2 rounded-lg">
                    <Info className="h-4 w-4" />
                    <span>Requirements filtered for {product.type} products</span>
                </div>
            </div>

            <AssessmentPageContent
                product={product}
                nis2Reqs={nis2Reqs}
                craReqs={craReqs}
                gdprReqs={gdprReqs}
                iso27001Reqs={iso27001Reqs}
            />
        </div>
    );
}
