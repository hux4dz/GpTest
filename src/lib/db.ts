"use server";

import fs from "fs/promises";
import path from "path";
import { Requirement } from "./regulations";

export type ProductType = "hardware" | "software" | "service";

export interface Assessment {
    regulation: "NIS2" | "CRA" | "GDPR" | "ISO27001";
    answers: Record<string, boolean>; // requirementId -> isCompliant
    notes: Record<string, string>; // requirementId -> notes
    classification?: string; // New field for regulation-specific classification
    status: "draft" | "completed";
    updatedAt: string;
}

export interface Product {
    id: string;
    name: string;
    type: ProductType;
    description: string;
    assessments: Record<string, Assessment>; // regulation -> Assessment
    createdAt: string;
}

export interface OrganizationSettings {
    name: string;
    email: string;
    phone: string;
    address: string;
}

export interface AuditLog {
    id: string;
    action: string;
    details: string;
    timestamp: string;
}

interface DB {
    products: Product[];
    settings: OrganizationSettings;
    logs: AuditLog[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

const defaultSettings: OrganizationSettings = {
    name: "Tex Automation",
    email: "compliance@texautomation.com",
    phone: "+1 (555) 123-4567",
    address: "123 Industrial Ave, Tech City, TC 12345"
};

async function initDB() {
    try {
        await fs.mkdir(path.join(process.cwd(), "data"), { recursive: true });
        await fs.access(DB_PATH);
        // Ensure settings and logs exist in current DB if it was created before
        const data = await fs.readFile(DB_PATH, "utf-8");
        const db = JSON.parse(data);
        let modified = false;

        if (!db.settings) {
            db.settings = defaultSettings;
            modified = true;
        }
        if (!db.logs) {
            db.logs = [];
            modified = true;
        }

        if (modified) {
            await saveDB(db);
        }
    } catch (e) {
        const initialData: DB = {
            products: [],
            settings: defaultSettings,
            logs: []
        };
        await fs.writeFile(DB_PATH, JSON.stringify(initialData, null, 2));
    }
}

async function getDB(): Promise<DB> {
    await initDB();
    const data = await fs.readFile(DB_PATH, "utf-8");
    const db = JSON.parse(data);
    if (!db.settings) db.settings = defaultSettings;
    if (!db.logs) db.logs = [];
    return db;
}

async function saveDB(data: DB) {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

// Logging
export async function addLog(action: string, details: string) {
    // We get DB, add log, save.
    // To avoid circular dependency or infinite loops if logging calls getDB calls logging, we just do it straight.
    // getDB calls initDB, which doesn't log.
    const db = await getDB();
    const newLog: AuditLog = {
        id: Math.random().toString(36).substring(7),
        action,
        details,
        timestamp: new Date().toISOString()
    };
    db.logs.unshift(newLog);
    if (db.logs.length > 100) {
        db.logs = db.logs.slice(0, 100);
    }
    await saveDB(db);
    return newLog;
}

export async function getLogs(): Promise<AuditLog[]> {
    const db = await getDB();
    return db.logs;
}

// Products
export async function getProducts(): Promise<Product[]> {
    const db = await getDB();
    return db.products;
}

export async function getProduct(id: string): Promise<Product | undefined> {
    const db = await getDB();
    return db.products.find((p) => p.id === id);
}

export async function createProduct(data: Omit<Product, "id" | "createdAt" | "assessments">) {
    const db = await getDB();
    const newProduct: Product = {
        ...data,
        id: Math.random().toString(36).substring(7),
        createdAt: new Date().toISOString(),
        assessments: {},
    };
    db.products.push(newProduct);
    await addLog("CREATE_PRODUCT", `Created product: ${newProduct.name}`);
    await saveDB(db);
    return newProduct;
}

// Updated saveAssessment to accept classification
export async function saveAssessment(
    productId: string,
    regulation: "NIS2" | "CRA" | "GDPR" | "ISO27001",
    answers: Record<string, boolean>,
    notes: Record<string, string>,
    classification?: string
) {
    const db = await getDB();
    const product = db.products.find((p) => p.id === productId);
    if (!product) throw new Error("Product not found");

    product.assessments[regulation] = {
        regulation,
        answers,
        notes,
        classification,
        status: "draft",
        updatedAt: new Date().toISOString(),
    };

    await addLog("UPDATE_ASSESSMENT", `Updated ${regulation} assessment for product: ${product.name}`);
    await saveDB(db);
    return product;
}

export async function deleteProduct(productId: string) {
    const db = await getDB();
    const index = db.products.findIndex((p) => p.id === productId);
    if (index === -1) throw new Error("Product not found");

    const deletedProduct = db.products[index];
    db.products.splice(index, 1);
    await addLog("DELETE_PRODUCT", `Deleted product: ${deletedProduct.name}`);
    await saveDB(db);
    return true;
}

export async function restoreAllProducts(products: Product[]) {
    const db = await getDB();
    db.products = products;
    await addLog("RESTORE_BACKUP", `Restored full database backup with ${products.length} products`);
    await saveDB(db);
    return true;
}

export async function clearAllData() {
    const db: DB = { products: [], settings: defaultSettings, logs: [] };
    await saveDB(db);
    await addLog("CLEAR_DATA", "Cleared all system data");
    return true;
}

// Settings functions
export async function getSettings(): Promise<OrganizationSettings> {
    const db = await getDB();
    return db.settings;
}

export async function saveSettings(settings: OrganizationSettings) {
    const db = await getDB();
    db.settings = settings;
    await addLog("UPDATE_SETTINGS", "Updated organization settings");
    await saveDB(db);
    return settings;
}
