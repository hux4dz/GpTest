import { getProducts } from "@/lib/db";
import { AssessmentsHubContent } from "./AssessmentsHubContent";

export default async function AssessmentsPage() {
    const products = await getProducts();

    return <AssessmentsHubContent products={products} />;
}
