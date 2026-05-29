import { Languages, Scale, Layers } from "lucide-react";

interface FeaturesSectionProps {
  isRTL: boolean;
}

export function FeaturesSection({ isRTL }: FeaturesSectionProps) {
  const features = isRTL
    ? [
        {
          icon: Languages,
          title: "محرك معالجة اللغة العربية",
          description:
            "نظام متقدم لفهم اللهجات العربية المختلفة والمصطلحات الطبية والتقنية. يدعم الفصحى ومعظم اللهجات الإقليمية بدقة عالية.",
          features: [
            "دعم اللهجات المتعددة",
            "فهم المصطلحات الطبية",
            "معالجة السياق المحلي",
          ],
        },
        {
          icon: Scale,
          title: "خوارزمية المطابقة الموزونة",
          description:
            "نظام تصنيف ذكي يأخذ بعين الاعتبار احتياجاتك الفردية وميزانيتك ومدى توفر المنتجات في منطقتك الجغرافية.",
          features: [
            "تخصيص حسب الميزانية",
            "مراعاة التوفر المحلي",
            "ترتيب حسب الأولوية",
          ],
        },
        {
          icon: Layers,
          title: "كتالوج التقنيات المتعدد المستويات",
          description:
            "قاعدة بيانات شاملة تغطي جميع فئات التقنيات المساعدة من الأجهزة البسيطة إلى الحلول الذكية المتقدمة.",
          features: [
            "تقنيات الرؤية والسمع",
            "أدوات الحركة والتنقل",
            "حلول التواصل المعزز",
          ],
        },
      ]
    : [
        {
          icon: Languages,
          title: "Arabic NLP Engine",
          description:
            "Advanced system for understanding various Arabic dialects and medical/technical terminology. Supports Modern Standard Arabic and most regional dialects with high accuracy.",
          features: [
            "Multi-dialect support",
            "Medical terminology understanding",
            "Local context processing",
          ],
        },
        {
          icon: Scale,
          title: "Weighted Matching Algorithm",
          description:
            "Intelligent ranking system that considers your individual needs, budget, and product availability in your geographic region.",
          features: [
            "Budget customization",
            "Local availability awareness",
            "Priority-based ranking",
          ],
        },
        {
          icon: Layers,
          title: "Multi-Tier Accessibility Catalog",
          description:
            "Comprehensive database covering all categories of assistive technologies from simple devices to advanced smart solutions.",
          features: [
            "Vision & hearing technologies",
            "Mobility & navigation tools",
            "Augmentative communication solutions",
          ],
        },
      ];

  return (
    <section
      className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2
            id="features-heading"
            className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {isRTL ? "المكونات التقنية" : "Technical Components"}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {isRTL
              ? "تقنيات متقدمة مصممة خصيصاً لخدمة المستخدمين الناطقين بالعربية"
              : "Advanced technologies specifically designed to serve Arabic-speaking users"}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <article
                key={index}
                className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-xl focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
              >
                {/* Icon */}
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <IconComponent
                    className="h-7 w-7 text-primary"
                    aria-hidden="true"
                  />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mb-6 leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>

                {/* Feature List */}
                <ul
                  className="space-y-2"
                  aria-label={
                    isRTL ? `مميزات ${feature.title}` : `${feature.title} features`
                  }
                >
                  {feature.features.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
