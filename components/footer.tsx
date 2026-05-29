import { Accessibility, Keyboard, Eye } from "lucide-react";

interface FooterProps {
  isRTL: boolean;
}

export function Footer({ isRTL }: FooterProps) {
  return (
    <footer
      className="border-t border-border bg-card px-4 py-12 sm:px-6 lg:px-8"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl">
        {/* Accessibility Badge */}
        <div
          className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-6"
          role="region"
          aria-labelledby="accessibility-badge-heading"
        >
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-start">
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                <Accessibility
                  className="h-6 w-6 text-primary-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>
            <div className="flex-1">
              <h2
                id="accessibility-badge-heading"
                className="mb-2 text-lg font-semibold text-foreground"
              >
                {isRTL ? "التزامنا بإمكانية الوصول" : "Our Accessibility Commitment"}
              </h2>
              <p className="text-muted-foreground">
                {isRTL
                  ? "تم تصميم هذا الموقع وفقاً لمعايير WCAG 2.1 مستوى AA. النظام محسّن للعمل مع قارئات الشاشة ويدعم التنقل الكامل باستخدام لوحة المفاتيح."
                  : "This site is designed according to WCAG 2.1 Level AA standards. The framework is optimized for screen readers and supports full keyboard navigation."}
              </p>
            </div>
            <div
              className="flex shrink-0 gap-3"
              aria-label={
                isRTL ? "مميزات إمكانية الوصول" : "Accessibility features"
              }
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background"
                title={isRTL ? "متوافق مع قارئات الشاشة" : "Screen reader compatible"}
                aria-label={
                  isRTL ? "متوافق مع قارئات الشاشة" : "Screen reader compatible"
                }
              >
                <Eye className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background"
                title={
                  isRTL ? "دعم التنقل بلوحة المفاتيح" : "Keyboard navigation support"
                }
                aria-label={
                  isRTL ? "دعم التنقل بلوحة المفاتيح" : "Keyboard navigation support"
                }
              >
                <Keyboard className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-md bg-primary"
              aria-hidden="true"
            >
              <span className="text-sm font-bold text-primary-foreground">AI</span>
            </div>
            <span className="text-sm font-medium text-foreground">
              {isRTL ? "مُطابق التقنيات المساعدة" : "AT Matchmaker"}
            </span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            {isRTL
              ? `© ${new Date().getFullYear()} جميع الحقوق محفوظة. مشروع مفتوح المصدر.`
              : `© ${new Date().getFullYear()} All rights reserved. An open-source project.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
