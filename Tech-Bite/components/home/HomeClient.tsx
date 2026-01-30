"use client";

import { CategoryBar, CategoryData } from "@/components/layout/CategoryBar";
import { Sidebar } from "@/components/layout/Sidebar";
import { ProductCard } from "@/components/product/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useState } from "react";

type DealBadge =
  | "best-value"
  | "top-pick"
  | "budget-king"
  | "editor-choice"
  | null;

export interface ProductData {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  specs: string[];
  rating: number;
  excerpt: string;
  dealBadge: string | null;
  thumbnailImage: string;
}

interface HomeClientProps {
  products: ProductData[];
  categories: CategoryData[];
}

export function HomeClient({ products, categories }: HomeClientProps) {
  const [compareList, setCompareList] = useState<string[]>([]);

  const handleCompareChange = (productId: string, checked: boolean) => {
    if (checked) {
      if (compareList.length < 3) {
        setCompareList((prev) => [...prev, productId]);
      }
    } else {
      setCompareList((prev) => prev.filter((id) => id !== productId));
    }
  };

  const removeFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((id) => id !== productId));
  };

  const getProductName = (productId: string) => {
    return products.find((p) => p.id === productId)?.name || "";
  };

  return (
    <div className='min-h-screen bg-background overflow-x-hidden'>
      {/* Category Quick Access Bar */}
      <CategoryBar categories={categories} />

      {/* Page Header */}
      <header className='py-12 text-center'>
        <h1 className='text-[48px] font-bold leading-tight text-[#1f2937] dark:text-white'>
          Latest Gadget Reviews
        </h1>
        <p className='mt-3 text-lg text-[#6b7280] dark:text-gray-400'>
          Expert reviews to help you make informed purchase decisions
        </p>
      </header>

      {/* Main Content with Sidebar */}
      <main className='mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8'>
        <div className='flex flex-col gap-8 lg:flex-row'>
          {/* Product Grid - Left/Main */}
          <div className='flex-1'>
            <div className='grid gap-6 sm:grid-cols-2 xl:grid-cols-3'>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  image={product.thumbnailImage}
                  name={product.name}
                  category={product.category}
                  price={product.price}
                  specs={product.specs}
                  rating={product.rating}
                  excerpt={product.excerpt}
                  dealBadge={product.dealBadge as DealBadge}
                  isCompareSelected={compareList.includes(product.id)}
                  onCompareChange={(checked) =>
                    handleCompareChange(product.id, checked)
                  }
                  onReadReview={() =>
                    console.log(`Read review: ${product.name}`)
                  }
                  onCheckPrice={() =>
                    console.log(`Check price: ${product.name}`)
                  }
                />
              ))}
            </div>
          </div>

          {/* Sidebar - Right (Desktop only) */}
          <Sidebar className='hidden w-80 shrink-0 lg:block' />
        </div>
      </main>

      {/* Compare Bar - Fixed at bottom */}
      {compareList.length > 0 && (
        <div className='fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur-sm shadow-lg'>
          <div className='mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8'>
            <div className='flex items-center justify-between gap-4'>
              <div className='flex items-center gap-3 flex-wrap'>
                <span className='text-sm font-medium text-foreground'>
                  Compare ({compareList.length}/3):
                </span>
                {compareList.map((productId) => (
                  <Badge
                    key={productId}
                    variant='secondary'
                    className='flex items-center gap-1.5 py-1.5 pl-3 pr-1.5'
                  >
                    <span className='max-w-[120px] truncate text-xs'>
                      {getProductName(productId)}
                    </span>
                    <button
                      onClick={() => removeFromCompare(productId)}
                      className='rounded-full p-0.5 hover:bg-muted-foreground/20 transition-colors'
                      aria-label={`Remove ${getProductName(productId)} from compare`}
                    >
                      <X className='size-3.5' />
                    </button>
                  </Badge>
                ))}
              </div>
              <Button
                className='bg-primary text-primary-foreground hover:bg-primary/90 shrink-0'
                disabled={compareList.length < 2}
              >
                Compare Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
