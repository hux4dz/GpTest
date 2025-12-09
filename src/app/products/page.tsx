import { getProducts } from "@/lib/db";
import { ProductsPageContent } from "./ProductsPageContent";

export default async function ProductsPage() {
    const products = await getProducts();

    return <ProductsPageContent initialProducts={products} />;
}
