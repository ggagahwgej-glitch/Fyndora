'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  Smartphone,
  Eye,
  RefreshCw,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  RotateCcw,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/config/siteConfig';
import { SheetFetchResult, Product } from '@/types';
import { ProductCard } from '@/components/ProductCard';

export default function GuidePage() {
  const [sheetUrlInput, setSheetUrlInput] = useState('');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<SheetFetchResult | null>(null);
  const [testError, setTestError] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const sampleCsvHeader = `id,category,name,price,details,images,link,active,updated_at`;
  const sampleRow1 = `001,Men's Fashion,Pure Linen Casual Shirt,₹1299,Comfortable organic linen shirt for summer.,https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf,https://myntra.com/shirt-example?aff_id=fyndora,TRUE,2026-11-29`;
  const sampleRow2 = `002,Electronics,ANC Wireless Earbuds,₹1899,Active noise cancellation with 40h playtime.,https://images.unsplash.com/photo-1590658268037-6bf12165a8df,https://amazon.in/dp/B08XYZ?tag=fyndora0d-21,TRUE,2026-11-29`;

  const handleTestSheet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sheetUrlInput.trim()) return;

    setIsTesting(true);
    setTestError(null);
    setTestResult(null);

    try {
      const endpoint = `/api/products?refresh=true&sheetUrl=${encodeURIComponent(
        sheetUrlInput.trim()
      )}`;
      const res = await fetch(endpoint);
      const data: SheetFetchResult = await res.json();

      if (!res.ok || (data.products && data.products.length === 0)) {
        throw new Error(data.error || 'Failed to parse active products from this sheet.');
      }

      setTestResult(data);
    } catch (err: unknown) {
      setTestError(
        err instanceof Error
          ? err.message
          : 'Could not fetch or parse Google Sheet. Please check permissions.'
      );
    } finally {
      setIsTesting(false);
    }
  };

  const handleSaveActiveSheet = () => {
    if (testResult && sheetUrlInput.trim()) {
      try {
        localStorage.setItem('fyndora_custom_sheet_url', sheetUrlInput.trim());
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 4000);
      } catch {
        // ignore
      }
    }
  };

  const handleResetToDefault = () => {
    try {
      localStorage.removeItem('fyndora_custom_sheet_url');
      setSheetUrlInput('');
      setTestResult(null);
      setTestError(null);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch {
      // ignore
    }
  };

  const handleCopyHeader = () => {
    navigator.clipboard.writeText(`${sampleCsvHeader}\n${sampleRow1}\n${sampleRow2}`);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      <Header />

      <main className="flex-1 py-10 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-brand-subtext mb-6">
            <Link href="/" className="hover:text-brand-dark">
              Home
            </Link>
            <span>/</span>
            <span className="text-brand-dark font-semibold">Google Sheets Setup &amp; Admin</span>
          </nav>

          {/* Page Header */}
          <div className="p-6 sm:p-10 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-mint-100 text-mint-700 mb-3">
              <FileSpreadsheet className="w-4 h-4" />
              <span>Mobile-Ready Product Management</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Google Sheets Setup &amp; Admin Guide
            </h1>
            <p className="mt-3 text-sm sm:text-base text-brand-subtext leading-relaxed max-w-3xl">
              Fyndora uses a published Google Sheet as its central product database. You can add, edit,
              hide, or delete products directly from your mobile phone using the free Google Sheets
              app. No coding or database management required!
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyHeader}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-brand-dark hover:bg-lavender-600 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                {copiedTemplate ? <Check className="w-4 h-4 text-mint-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedTemplate ? 'Copied CSV Header!' : 'Copy Spreadsheet CSV Header'}</span>
              </button>

              <a
                href={siteConfig.googleSheetsTemplateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-mint-50 hover:bg-mint-100 text-mint-800 text-xs sm:text-sm font-semibold border border-mint-200 transition-colors"
              >
                <span>Open Google Sheet Template</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Live Sheet Tester & Connector */}
          <div className="p-6 sm:p-8 rounded-4xl bg-white border border-brand-border/80 shadow-soft-md mb-10">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-brand-dark flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-lavender-600" />
                  <span>Test &amp; Connect Your Google Sheet</span>
                </h2>
                <p className="text-xs sm:text-sm text-brand-subtext mt-0.5">
                  Paste your Google Sheet link or published CSV URL below to verify and preview live
                  products.
                </p>
              </div>
            </div>

            <form onSubmit={handleTestSheet} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="url"
                  value={sheetUrlInput}
                  onChange={(e) => setSheetUrlInput(e.target.value)}
                  placeholder="Paste Google Sheet URL (e.g. https://docs.google.com/spreadsheets/d/.../pub?output=csv)"
                  required
                  className="flex-1 px-4 py-3 rounded-2xl bg-brand-bg border border-brand-border text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-lavender-500"
                />
                <button
                  type="submit"
                  disabled={isTesting}
                  className="px-6 py-3 rounded-2xl bg-lavender-600 hover:bg-lavender-700 active:scale-95 text-white text-sm font-bold transition-all shadow-soft-sm flex items-center justify-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                  <span>{isTesting ? 'Fetching & Testing...' : 'Test Sheet'}</span>
                </button>
              </div>
            </form>

            {/* Test Error Message */}
            {testError && (
              <div className="mt-4 p-4 rounded-2xl bg-coral-50 border border-coral-200 text-coral-800 text-xs sm:text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-coral-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-0.5">Could not parse spreadsheet:</span>
                  <p>{testError}</p>
                  <p className="mt-1 text-xs text-coral-600">
                    Make sure the sheet is published to the web: <strong>File &gt; Share &gt; Publish to web &gt; Select CSV format &gt; Publish</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* Test Success & Live Preview */}
            {testResult && (
              <div className="mt-6 pt-6 border-t border-brand-border/60 animate-fade-in">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-2xl bg-mint-50 border border-mint-200 mb-6">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-mint-600 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-mint-900 text-sm block">
                        Spreadsheet Verified Successfully!
                      </span>
                      <p className="text-xs text-mint-700">
                        Found {testResult.totalActive} active products across {testResult.categories.length} categories.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveActiveSheet}
                      className="px-4 py-2 rounded-xl bg-mint-700 hover:bg-mint-800 text-white text-xs font-bold transition-colors shadow-soft-sm"
                    >
                      Use as Active Sheet on Website
                    </button>
                  </div>
                </div>

                {/* Parsed Products Sample Preview Grid */}
                <h3 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-3">
                  Live Preview of Products Parsed from Your Sheet ({testResult.products.length} items):
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {testResult.products.slice(0, 3).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            )}

            {/* Saved Notification */}
            {savedSuccess && (
              <div className="mt-4 p-3 rounded-2xl bg-mint-100 text-mint-900 text-xs font-semibold text-center animate-fade-in">
                ✓ Active Google Sheet configuration saved! Your live website will now use this sheet.
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-brand-border/40 flex items-center justify-between text-xs text-brand-subtext">
              <span>Need to switch back to curated defaults?</span>
              <button
                type="button"
                onClick={handleResetToDefault}
                className="text-coral-600 hover:text-coral-800 font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset to Default Catalog</span>
              </button>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="p-6 rounded-3xl bg-white border border-brand-border/80 shadow-soft-sm">
              <span className="text-xs font-bold text-lavender-600 uppercase tracking-wider">
                Step 1 of 4
              </span>
              <h3 className="text-lg font-bold text-brand-dark mt-1">
                Required Spreadsheet Columns
              </h3>
              <p className="text-xs sm:text-sm text-brand-subtext mt-1">
                In your Google Sheet, ensure Row 1 has the exact column headers below (in lowercase or
                standard case):
              </p>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs border border-brand-border rounded-xl overflow-hidden">
                  <thead className="bg-brand-bg text-brand-dark font-bold">
                    <tr>
                      <th className="p-2.5 border-b border-brand-border">Column</th>
                      <th className="p-2.5 border-b border-brand-border">Description</th>
                      <th className="p-2.5 border-b border-brand-border">Example Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border text-brand-charcoal">
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">id</td>
                      <td className="p-2.5">Unique item code</td>
                      <td className="p-2.5 font-mono">001</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">category</td>
                      <td className="p-2.5">Category name</td>
                      <td className="p-2.5">Men&apos;s Fashion</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">name</td>
                      <td className="p-2.5">Product title</td>
                      <td className="p-2.5">Pure Linen Casual Shirt</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">price</td>
                      <td className="p-2.5">Price formatted with ₹</td>
                      <td className="p-2.5 font-mono">₹1,299</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">details</td>
                      <td className="p-2.5">Short description/features</td>
                      <td className="p-2.5">Comfortable breathable casual shirt.</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">images</td>
                      <td className="p-2.5">3-5 image URLs separated by commas</td>
                      <td className="p-2.5 font-mono text-[11px]">img1.jpg, img2.jpg, img3.jpg</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">link</td>
                      <td className="p-2.5">Affiliate redirection URL</td>
                      <td className="p-2.5 font-mono text-[11px]">https://myntra.com/...</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">active</td>
                      <td className="p-2.5">TRUE to show, FALSE to hide</td>
                      <td className="p-2.5 font-mono">TRUE</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold text-lavender-700">updated_at</td>
                      <td className="p-2.5">Date of last verification</td>
                      <td className="p-2.5 font-mono">2026-11-29</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-3xl bg-white border border-brand-border/80 shadow-soft-sm">
              <span className="text-xs font-bold text-mint-600 uppercase tracking-wider">
                Step 2 of 4
              </span>
              <h3 className="text-lg font-bold text-brand-dark mt-1">
                How to Publish Google Sheet to Web as CSV
              </h3>
              <ol className="mt-3 space-y-2 text-xs sm:text-sm text-brand-subtext list-decimal pl-4">
                <li>Open your spreadsheet on your computer or mobile browser.</li>
                <li>
                  Click <strong>File</strong> in the top menu &gt; <strong>Share</strong> &gt;{' '}
                  <strong>Publish to web</strong>.
                </li>
                <li>
                  Under &quot;Link&quot;, change &quot;Entire Document&quot; (or Sheet1) and select{' '}
                  <strong>Comma-separated values (.csv)</strong>.
                </li>
                <li>
                  Click the green <strong>Publish</strong> button and copy the resulting URL!
                </li>
                <li>Paste that published CSV link into the Live Sheet Tester above.</li>
              </ol>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-3xl bg-white border border-brand-border/80 shadow-soft-sm">
              <span className="text-xs font-bold text-skyAccent-600 uppercase tracking-wider">
                Step 3 of 4
              </span>
              <h3 className="text-lg font-bold text-brand-dark mt-1">
                Managing Products on Your Mobile Phone
              </h3>
              <p className="text-xs sm:text-sm text-brand-subtext mt-1 leading-relaxed">
                Download the free <strong>Google Sheets app</strong> from the Google Play Store
                (Android) or Apple App Store (iPhone). Whenever you find a great product on Amazon or
                Myntra:
              </p>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-brand-subtext list-disc pl-4">
                <li>Copy the product title, price, and affiliate link.</li>
                <li>Open your Google Sheet on your phone.</li>
                <li>Add a new row with the details.</li>
                <li>Set <code className="bg-brand-muted px-1.5 py-0.5 rounded text-brand-dark font-bold">active = TRUE</code>.</li>
                <li>Your website will automatically reflect the change without redeploying code!</li>
              </ul>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-3xl bg-white border border-brand-border/80 shadow-soft-sm">
              <span className="text-xs font-bold text-coral-600 uppercase tracking-wider">
                Step 4 of 4
              </span>
              <h3 className="text-lg font-bold text-brand-dark mt-1">
                How to Temporarily Hide or Delete Products
              </h3>
              <p className="text-xs sm:text-sm text-brand-subtext mt-1 leading-relaxed">
                If an item goes out of stock or price spikes:
              </p>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-brand-subtext list-disc pl-4">
                <li>
                  Change the <strong>active</strong> cell to <code className="bg-coral-50 text-coral-700 px-1.5 py-0.5 rounded font-bold">FALSE</code>.
                </li>
                <li>Fyndora will instantly hide that product card from all visitors.</li>
                <li>When the item is back in stock, flip it back to <code className="bg-mint-50 text-mint-700 px-1.5 py-0.5 rounded font-bold">TRUE</code>.</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
