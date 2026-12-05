import { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (path: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, path: AppRoute) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#FAFAFB] py-12 md:py-16 border-t border-[#E2E5EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E2E5EB]">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-[#0B0D12]"
            >
              RYN Marketing Agency
            </a>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed max-w-sm">
              Indian full-service digital marketing &amp; creative studio delivering
              lead generation, social media management, video shoots, UGC &amp; AI
              video, graphic design, websites, and landing pages.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0B0D12] mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/work"
                  onClick={(e) => handleNav(e, '/work')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="/insights"
                  onClick={(e) => handleNav(e, '/insights')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  Insights
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0B0D12] mb-3">
              Services &amp; Plans
            </h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, '/services')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  All 9 Services
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  onClick={(e) => handleNav(e, '/pricing')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  Pricing (INR)
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="hover:text-[#0B0D12] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#0B0D12] mb-3">
              India Studios &amp; Contact
            </h3>
            <p className="text-sm text-[#475569] mb-2">
              Mumbai · Bengaluru · Delhi NCR
            </p>
            <p className="text-sm text-[#475569] mb-1">
              <a
                href="mailto:hello@rynmarketing.in"
                className="text-[#0B0D12] font-medium hover:text-[#1E40AF] transition-colors"
              >
                hello@rynmarketing.in
              </a>
            </p>
            <p className="text-xs text-[#64748B] font-mono tabular-nums">
              +91 22 4890 3100
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2026 RYN Marketing Agency India. All rights reserved.</p>
          <p>Lead Gen · Video &amp; UGC Studio · Websites &amp; Social Media</p>
        </div>
      </div>
    </footer>
  );
}
