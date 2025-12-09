import { getProducts } from "@/lib/db";
import { StatsCards } from "@/components/StatsCards";
import { ComplianceOverview } from "@/components/ComplianceOverview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Compliance Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Monitor your NIS2 and CRA compliance posture in real-time
          </p>
        </div>
        <Link href="/products/new">
          <Button size="lg" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <StatsCards products={products} />

      {/* Compliance Overview */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-2xl font-semibold">Product Compliance Overview</h2>
        </div>
        <ComplianceOverview products={products} />
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">No activity yet.</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Add your first product to start tracking compliance.
                </p>
              </div>
            ) : (
              products.slice(0, 5).map(p => (
                <div key={p.id} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{p.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.type.charAt(0).toUpperCase() + p.type.slice(1)} product added
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">
                      {new Date(p.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    <Link href={`/assessment/${p.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
