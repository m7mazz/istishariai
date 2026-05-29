import { MessageSquare, Brain, Database, CheckCircle } from "lucide-react";

interface HowItWorksSectionProps {
  isRTL: boolean;
}

export function HowItWorksSection({ isRTL }: HowItWorksSectionProps) {
  const steps = isRTL
    ? [
        {
          icon: MessageSquare,
          step: "١",
          title: "استقبال المستخدم",
          description:
            "ابدأ بمحادثة بسيطة باللغة العربية. أخبرنا عن احتياجاتك وتحدياتك اليومية.",
        },
        {
          icon: Brain,
          step: "٢",
          title: "التقييم الذكي",
          description:
            "يحلل الذكاء الاصطناعي إجاباتك لفهم متطلباتك الفريدة وتفضيلاتك الشخصية.",
        },
        {
          icon: Database,
          step: "٣",
          title: "البحث في القاعدة",
          description:
            "نبحث في قاعدة بياناتنا الشاملة للتقنيات المساعدة المتوفرة في المنطقة العربية.",
        },
        {
          icon: CheckCircle,
          step: "٤",
          title: "توصيات مخصصة",
          description:
            "نقدم لك قائمة مرتبة من التوصيات المناسبة مع روابط للحصول عليها.",
        },
      ]
    : [
        {
          icon: MessageSquare,
          step: "1",
          title: "User Intake",
          description:
            "Start with a simple conversation in Arabic. Tell us about your needs and daily challenges.",
        },
        {
          icon: Brain,
          step: "2",
          title: "Conversational Assessment",
          description:
            "Our AI analyzes your responses to understand your unique requirements and personal preferences.",
        },
        {
          icon: Database,
          step: "3",
          title: "Database Search",
          description:
            "We search our comprehensive database of assistive technologies available in the Arab region.",
        },
        {
          icon: CheckCircle,
          step: "4",
          title: "Personalized Recommendations",
          description:
            "Receive a ranked list of suitable recommendations with links to obtain them.",
        },
      ];

  return (
    <section
      id="how-it-works"
      className="bg-card px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2
            id="how-it-works-heading"
            className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {isRTL ? "كيف يعمل النظام" : "How It Works"}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {isRTL
              ? "أربع خطوات بسيطة للعثور على التقنية المساعدة المثالية لاحتياجاتك"
              : "Four simple steps to find the perfect assistive technology for your needs"}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <article
                key={index}
                className="group relative rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/50 hover:shadow-lg focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
              >
                {/* Step Number */}
                <div className="mb-4 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground"
                    aria-hidden="true"
                  >
                    {item.step}
                  </div>
                  <IconComponent
                    className="h-6 w-6 text-primary"
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>

                {/* Connector Line (hidden on last item and mobile) */}
                {index < steps.length - 1 && (
                  <div
                    className={`absolute top-10 hidden h-0.5 w-8 bg-border lg:block ${
                      isRTL ? "-left-8" : "-right-8"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
