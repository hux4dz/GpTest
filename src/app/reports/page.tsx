import { getProducts } from "@/lib/db";
import { ReportsContent } from "./ReportsContent";

export default async function ReportsPage() {
    const products = await getProducts();

    return <ReportsContent products={products} />;
}
