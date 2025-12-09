"use server";

"use server";

import {
    createProduct as dbCreateProduct,
    saveAssessment,
    deleteProduct as dbDeleteProduct,
    restoreAllProducts,
    clearAllData as dbClearAllData,
    type Product,
    saveSettings,
    getSettings,
    type OrganizationSettings
} from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ProductType } from "@/lib/db";

export async function createProductAction(formData: FormData) {
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const type = formData.get("type") as ProductType;

    if (!name || !type) {
        throw new Error("Missing required fields");
    }

    await dbCreateProduct({
        name,
        description,
        type,
    });

    revalidatePath("/products");
    revalidatePath("/");
    redirect("/products");
}

export async function updateAssessmentAction(productId: string, regulation: "NIS2" | "CRA" | "GDPR" | "ISO27001", answers: any, notes: any, classification?: string) {
    // answers and notes are passed directly from the client component (Server Action called as function)
    await saveAssessment(productId, regulation, answers, notes, classification);

    revalidatePath(`/assessment/${productId}`);
    revalidatePath("/");
}

export async function deleteProductAction(productId: string) {
    await dbDeleteProduct(productId);

    revalidatePath("/products");
    revalidatePath("/");
    redirect("/products");
}

export async function restoreBackupAction(products: Product[], settings?: OrganizationSettings) {
    await restoreAllProducts(products);
    if (settings) {
        await saveSettings(settings);
    }

    revalidatePath("/products");
    revalidatePath("/assessments");
    revalidatePath("/");
    revalidatePath("/settings");
}

export async function clearAllDataAction() {
    await dbClearAllData();

    revalidatePath("/products");
    revalidatePath("/assessments");
    revalidatePath("/");
    revalidatePath("/settings");
}

export async function saveSettingsAction(settings: OrganizationSettings) {
    await saveSettings(settings);
    revalidatePath("/");
    revalidatePath("/settings");
}

export async function getSettingsAction() {
    return await getSettings();
}
