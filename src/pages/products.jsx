import { useState } from "react";
import useSWR from "swr";
import { Link } from "@/src/lib/router";
import { Image } from "@/src/lib/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingCart, Star } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useCart } from "@/contexts/cart-context";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function ProductsPage() {
  const { data: products, error, isLoading } = useSWR(
    "https://fakestoreapi.com/products",
    fetcher
  );
  const [search, setSearch] = useState("");
  const { addToCart } = useCart();

  const filteredProducts = products?.filter(
    (product) =>
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())
  );

  if (error) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <p className="text-destructive">Failed to load products</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Products</h1>
        <p className="text-muted-foreground">Browse and manage your product catalog</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search products by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary border-border"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts?.map((product) => (
          <Card key={product.id} className="bg-card border-border flex flex-col overflow-hidden">
            <CardHeader className="p-0">
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-square bg-white p-4">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-4 transition-transform hover:scale-105"
                  />
                </div>
              </Link>
            </CardHeader>
            <CardContent className="flex-1 p-4">
              <Badge variant="secondary" className="mb-2 capitalize">
                {product.category}
              </Badge>
              <Link href={`/products/${product.id}`}>
                <CardTitle className="text-sm font-medium text-foreground line-clamp-2 hover:text-primary transition-colors">
                  {product.title}
                </CardTitle>
              </Link>
              <div className="mt-2 flex items-center gap-1">
                <Star className="h-4 w-4 fill-chart-3 text-chart-3" />
                <span className="text-sm text-muted-foreground">
                  {product.rating.rate} ({product.rating.count})
                </span>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between p-4 pt-0">
              <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
              <Button
                size="sm"
                onClick={() =>
                  addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                  })
                }
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredProducts?.length === 0 && (
        <div className="flex h-32 items-center justify-center">
          <p className="text-muted-foreground">No products found matching your search</p>
        </div>
      )}
    </div>
  );
}
