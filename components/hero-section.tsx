import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  isRTL: boolean;
}

export function HeroSection({ isRTL }: HeroSectionProps) {
  return (
    <section
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36"
      aria-labelledby="hero-heading"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary px-4 py-2">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-sm font-medium text-foreground">
            {isRTL ? "مدعوم بالذكاء الاصطناعي" : "AI-Powered Matching"}
          </span>
        </div>

        {/* Main Heading */}
        <h1
          id="hero-heading"
          className="mb-6 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          {isRTL ? (
            <>
              <span className="block">ربط المستخدمين العرب</span>
              <span className="block text-primary">بالتقنيات المساعدة المناسبة</span>
            </>
          ) : (
            <>
              <span className="block">Connecting Arabic Users</span>
              <span className="block text-primary">
                to the Right Assistive Technology
              </span>
            </>
          )}
        </h1>

        {/* Value Proposition */}
        <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {isRTL
            ? "نظام ذكي يفهم احتياجاتك باللغة العربية ويوصي بأفضل التقنيات المساعدة المتاحة لتحسين جودة حياتك اليومية."
            : "An intelligent system that understands your needs in Arabic and recommends the best available assistive technologies to improve your daily quality of life."}
        </p>

        {/* CTA Button */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <div className="flex flex-col items-center gap-2">
            <Button
              size="lg"
              className="min-w-[200px] text-lg font-semibold focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {isRTL ? "جرّب العرض التوضيحي" : "Try the AI Demo"}
            </Button>
            <span className="text-xs text-muted-foreground">
              {isRTL
                ? "(عرض توضيحي - قريباً ضمن مرحلة منحة الابتكار من مدى)"
                : "(Concept Demo - Coming Soon under Mada Innovation Grant Phase)"}
            </span>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="min-w-[200px] text-lg font-semibold focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={() => {
              const element = document.getElementById("how-it-works");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            {isRTL ? "تعرف على المزيد" : "Learn More"}
          </Button>
        </div>
      </div>
    </section>
  );
}
