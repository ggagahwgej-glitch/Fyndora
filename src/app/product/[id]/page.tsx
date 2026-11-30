import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ShieldCheck,
  Calendar,
  Store,
  Tag,
  ArrowLeft,
  Sparkles,
  Info,
  ArrowUpRight,
  Star,
  Truck,
  CreditCard,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ImageGallery } from '@/components/ImageGallery';
import { ProductCard } from '@/components/ProductCard';
import { fetchProductsData } from '@/lib/sheetFetcher';
import { formatPriceDisplay } from '@/lib/utils';
import { siteConfig } from '@/config/siteConfig';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }> | { id: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const data = await fetchProductsData();
  const product = data.products.find((p) => p.id === resolvedParams.id && p.active);

  if (!product) {
    return {
      title: 'Product Not Found | Fyndora',
    };
  }

  const storeName = product.store || product.retailer || 'Official Store';
  const ogImageUrl = product.images[0]?.startsWith('http')
    ? product.images[0]
    : `${siteConfig.url}${product.images[0] || '/logo-icon.svg'}`;

  return {
    title: `${product.name} - ${product.price} | Fyndora`,
    description: `${product.details} Available on ${storeName} at ${product.price}.`,
    alternates: {
      canonical: `${siteConfig.url}/product/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | Curated on Fyndora`,
      description: product.details,
      url: `${siteConfig.url}/product/${product.id}`,
      images: [
        {
          url: ogImageUrl,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Curated on Fyndora`,
      description: product.details,
      images: [ogImageUrl],
    },
  };
}

export default async function DedicatedProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const data = await fetchProductsData();
  const product = data.products.find((p) => p.id === resolvedParams.id && p.active);

  if (!product) {
    notFound();
  }

  const storeName = product.store || product.retailer || 'Official Store';
  const related = data.products
    .filter((p) => p.id !== product.id && p.active && p.category === product.category)
    .slice(0, 4);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map((img) => (img.startsWith('http') ? img : `${siteConfig.url}${img}`)),
    description: product.details,
    sku: product.id,
    category: product.category,
    offers: {
      '@type': 'Offer',
      price: product.numericPrice || 0,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: product.link,
      seller: {
        '@type': 'Organization',
        name: storeName,
      },
    },
    ...(product.rating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(product.rating),
            reviewCount: '128',
          },
        }
      : {}),
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Header />

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back button */}
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-dark hover:text-lavender-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Curated Catalog</span>
            </Link>

            <span className="text-xs text-brand-subtext font-medium hidden sm:inline-block">
              Category: <strong className="text-brand-dark">{product.category}</strong>
            </span>
          </div>

          {/* Main Product Feature Card */}
          <div className="bg-white rounded-4xl border border-brand-border/80 shadow-soft-md p-6 sm:p-10 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Left: Gallery with Thumbnails */}
              <div>
                <ImageGallery
                  images={product.images}
                  productName={product.name}
                  aspectRatio="square"
                  showThumbnails={true}
                />

                <div className="mt-4 p-3.5 rounded-2xl bg-brand-bg border border-brand-border/60 flex items-center justify-between text-xs text-brand-subtext">
                  <div className="flex items-center gap-1.5 font-medium text-brand-dark">
                    <ShieldCheck className="w-4 h-4 text-mint-600" />
                    <span>Direct Official Store Redirection</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Checked {product.updated_at}</span>
                  </div>
                </div>
              </div>

              {/* Right: Product Specs & Direct CTA */}
              <div className="flex flex-col justify-between">
                <div>
                  {/* Category, Rating & Store Badges */}
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-lavender-100 text-lavender-700">
                      {product.category}
                    </span>

                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-skyAccent-100 text-skyAccent-700 flex items-center gap-1">
                      <Store className="w-3 h-3" />
                      {storeName}
                    </span>

                    {product.rating && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-amberAccent-500 text-brand-dark flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{product.rating} Rating</span>
                      </span>
                    )}

                    {product.badge && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-coral-100 text-coral-600 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-brand-dark tracking-tight leading-snug">
                    {product.name}
                  </h1>

                  {/* Delivery & Payment Badges */}
                  {(product.delivery || product.payment) && (
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {product.delivery && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-mint-50 text-mint-800 border border-mint-200">
                          <Truck className="w-3.5 h-3.5 text-mint-600" />
                          <span>{product.delivery}</span>
                        </span>
                      )}
                      {product.payment && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-skyAccent-50 text-skyAccent-800 border border-skyAccent-200">
                          <CreditCard className="w-3.5 h-3.5 text-skyAccent-600" />
                          <span>{product.payment}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Price Box */}
                  <div className="mt-5 p-4 rounded-2xl bg-lavender-50/70 border border-lavender-100 flex items-baseline justify-between">
                    <div>
                      <span className="text-xs font-medium text-lavender-700 uppercase tracking-wider block">
                        Curated Price
                      </span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-3xl font-extrabold text-brand-dark">
                          {formatPriceDisplay(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through font-medium">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right text-xs text-brand-subtext">
                      <span className="font-semibold text-brand-dark">Indian Rupee (INR)</span>
                      <p className="text-gray-400 text-[11px]">Direct Store Price</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="mt-6">
                    <h2 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-lavender-500" />
                      <span>Product Highlights &amp; Curator Note</span>
                    </h2>
                    <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border/60 text-sm text-brand-charcoal leading-relaxed whitespace-pre-line">
                      {product.details}
                    </div>
                  </div>

                  {/* Friendly Store Notice */}
                  <div className="mt-4 flex items-start gap-2.5 p-3 rounded-2xl bg-brand-bg/90 border border-brand-border/80 text-brand-subtext text-xs leading-relaxed">
                    <Info className="w-4 h-4 text-lavender-600 flex-shrink-0 mt-0.5" />
                    <p>Live offers, stock, and final checkout price are updated directly on the official store page.</p>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 pt-6 border-t border-brand-border space-y-3">
                  <a
                    href={product.link}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white font-bold text-base transition-all duration-200 shadow-soft-md hover:shadow-glow-lavender"
                  >
                    <span>View &amp; Buy on {storeName}</span>
                    <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                  </a>

                  <p className="text-[11px] text-center text-gray-400">
                    {siteConfig.disclaimers.qualityNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Curations */}
          {related.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-brand-dark tracking-tight">
                  More in {product.category}
                </h2>
                <Link
                  href="/#catalog"
                  className="text-xs sm:text-sm font-semibold text-lavender-600 hover:text-lavender-800"
                >
                  View All Finds &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
