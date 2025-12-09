import { getProducts, getSettings, getLogs } from "@/lib/db";
import { SettingsContent } from "./SettingsContent";

export default async function SettingsPage() {
    const products = await getProducts();
    const settings = await getSettings();
    const logs = await getLogs();

    const productsCount = products.length;
    const assessmentsCount = products.reduce((acc, p) => acc + Object.keys(p.assessments).length, 0);

    return <SettingsContent
        productsCount={productsCount}
        assessmentsCount={assessmentsCount}
        products={products}
        settings={settings}
        logs={logs}
    />;
}
