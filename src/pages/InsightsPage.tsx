import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { AppRoute } from '../components/Navbar';
import { INSIGHT_ARTICLES, InsightArticle } from '../data/agencyData';

interface InsightsPageProps {
  onNavigate: (path: AppRoute) => void;
}

const CATEGORIES = [
  'All Playbooks',
  'Performance & Leads',
  'Video & UGC Studio',
  'Social & Design',
];

export function InsightsPage({ onNavigate }: InsightsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Playbooks');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const filteredArticles =
    selectedCategory === 'All Playbooks'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div>
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-sm font-medium text-[#1E40AF] mb-3">
            RYN Marketing Agency · Insights &amp; Playbooks
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1
                className="font-display font-bold tracking-tight text-[#0B0D12] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Field notes on Indian lead generation, UGC video, and web conversion.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#475569] leading-[1.6]">
                Practical frameworks written by RYN’s Mumbai, Bengaluru, and Delhi
                NCR leads—built from live Indian campaigns across Tier-1 and Tier-2
                markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FAFAFB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          {activeArticle ? (
            <article className="max-w-3xl bg-white border border-[#E2E5EB] rounded-2xl p-7 sm:p-10 md:p-12">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8] mb-8 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Playbooks</span>
              </button>

              <p className="text-xs font-medium text-[#64748B] mb-3">
                {activeArticle.category}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {activeArticle.publishedAt}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {activeArticle.readTime}
              </p>

              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.15] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {activeArticle.title}
              </h2>

              <p className="text-sm text-[#475569] pb-6 mb-8 border-b border-[#E2E5EB]">
                By{' '}
                <span className="font-semibold text-[#0B0D12]">
                  {activeArticle.author}
                </span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {activeArticle.authorRole}
              </p>

              <div className="bg-[#FAFAFB] border border-[#E2E5EB] rounded-xl p-5 mb-8">
                <p className="text-xs font-semibold text-[#1E40AF] mb-1">
                  Key Benchmark
                </p>
                <p className="text-sm font-medium text-[#0B0D12] leading-relaxed">
                  {activeArticle.keyTakeaway}
                </p>
              </div>

              <div className="space-y-8">
                {activeArticle.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-display text-xl font-bold text-[#0B0D12] mb-3">
                      {section.heading}
                    </h3>
                    <p className="text-base text-[#334155] leading-[1.7]">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-[#E2E5EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#475569]">
                  Want RYN to audit this workflow on your accounts?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Channel Audit
                </button>
              </div>
            </article>
          ) : (
            <>
              <div
                role="tablist"
                aria-label="Filter insight articles"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F3F6] border border-[#E2E5EB] rounded-xl mb-10 w-fit"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0B0D12] shadow-xs'
                          : 'text-[#475569] hover:text-[#0B0D12]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white border border-[#E2E5EB] rounded-xl p-7 flex flex-col justify-between hover:border-[#CBD5E1] transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[#64748B] mb-3">
                        {article.category}
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        {article.publishedAt}
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        {article.readTime}
                      </p>

                      <h2 className="font-display text-xl md:text-2xl font-bold text-[#0B0D12] tracking-tight mb-3">
                        {article.title}
                      </h2>

                      <p className="text-sm text-[#475569] leading-[1.65] mb-6">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#E2E5EB] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#64748B]">
                        {article.author}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Read Playbook</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
