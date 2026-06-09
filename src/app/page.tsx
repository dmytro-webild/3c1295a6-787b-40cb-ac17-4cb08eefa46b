"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "الرئيسية",
          id: "/",
        },
        {
          name: "من نحن",
          id: "/about",
        },
        {
          name: "المنتجات",
          id: "/products",
        },
        {
          name: "اتصل بنا",
          id: "/contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/luxury-logo-design-template_23-2150880447.jpg"
      logoAlt="شعار شركة الزهراء"
      brandName="شركة الزهراء"
      button={{
        text: "واتساب",
        href: "https://wa.me/YOURPHONENUMBER?text=مرحباً%20بشركة%20الزهراء",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="شركة الزهراء"
      description="نقدم لكم أفخم تشكيلة من التحف الكريستالية، الأباجورات الفاخرة، وشمعدانات الكريستال التي تضفي لمسة من الرقي والأناقة على منزلكم."
      buttons={[
        {
          text: "اكتشف منتجاتنا",
          href: "/products",
        },
        {
          text: "تواصل معنا",
          href: "/contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/lot-candles-with-candlesticks-home-space-home-comfort-warmth_169016-9792.jpg"
      imageAlt="ثريا كريستال فاخرة في قصر"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      title="قصة الأناقة والتميز"
      description="منذ تأسيسها، كرست شركة الزهراء جهودها لتقديم أرقى المنتجات الكريستالية التي تجمع بين الحرفية العالية والتصميم الفني الفريد، لنكون خياركم الأول للجمال والرقي."
      bulletPoints={[
        {
          title: "جودة كريستال لا مثيل لها",
          description: "نختار أجود أنواع الكريستال لنضمن بريقاً يدوم طويلاً وشفافية لا تضاهى.",
        },
        {
          title: "تصاميم فريدة ومبتكرة",
          description: "نعمل مع أمهر المصممين لتقديم قطع فنية حصرية تناسب كل الأذواق.",
        },
        {
          title: "لمسة فخامة لكل منزل",
          description: "منتجاتنا مصممة لتضيف إشراقة ورونقاً خاصاً على ديكوركم الداخلي.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/craftswoman-using-blow-torch-workshop_107420-65295.jpg"
      imageAlt="ورشة عمل لصناعة الكريستال"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "جودة الكريستال الفائقة",
          description: "نستخدم أنقى أنواع الكريستال المعروفة ببريقها المتلألئ ووضوحها الذي لا مثيل له.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-hand-rocks-arrangement_23-2149324169.jpg",
          imageAlt: "كريستال نقي",
        },
        {
          title: "تصاميم حصرية ومتقنة",
          description: "كل قطعة هي عمل فني بحد ذاته، تم تصميمها بدقة لتعكس الفخامة وتلائم أرقى الديكورات.",
          imageSrc: "http://img.b2bpic.net/free-photo/construction-hammer-indoors-still-life_23-2150563171.jpg",
          imageAlt: "تصميم أنيق",
        },
        {
          title: "لمسة من الفخامة الأبدية",
          description: "تضفي منتجاتنا لمسة من الأناقة الخالدة على أي مساحة، محولة إياها إلى تحفة فنية.",
          imageSrc: "http://img.b2bpic.net/free-photo/intricate-3d-cross-with-bright-lights_23-2151004817.jpg",
          imageAlt: "ديكور فاخر",
        },
      ]}
      title="لماذا تختار منتجات الزهراء؟"
      description="نقدم لكم تجربة فريدة مع منتجاتنا المصممة بعناية فائقة لتلبي تطلعاتكم للجمال والرقي."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "سارة أحمد",
          date: "10/2023",
          title: "تحفة فنية رائعة!",
          quote: "لقد فاقت الثريا الكريستالية توقعاتي. جودة لا تصدق وتصميم يسرق الأنفاس. شكراً لكم، شركة الزهراء!",
          tag: "ديكور منزلي",
          avatarSrc: "http://img.b2bpic.net/free-photo/pretty-woman-with-white-shopping-bag_23-2147932447.jpg",
          avatarAlt: "صورة سارة أحمد",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150712923.jpg",
          imageAlt: "منزل سارة أحمد",
        },
        {
          id: "2",
          name: "محمد السيد",
          date: "09/2023",
          title: "رقي وأناقة",
          quote: "الشمعدانات أضافت لمسة من الرقي لغرفة الطعام. خدمة العملاء كانت ممتازة والتوصيل سريع.",
          tag: "إضاءة فاخرة",
          avatarSrc: "http://img.b2bpic.net/free-photo/surprised-handsome-man-puts-hand-face-holding-looking-file-folder-isolated-orange-wall_141793-71029.jpg",
          avatarAlt: "صورة محمد السيد",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-office-space-with-futuristic-decor-furniture_23-2151797687.jpg",
          imageAlt: "منزل محمد السيد",
        },
        {
          id: "3",
          name: "ليلى محمود",
          date: "08/2023",
          title: "هدية مثالية",
          quote: "اشتريت أباجورة كهدية وكانت مثالية! التغليف كان فاخراً والمنتج نفسه تحفة حقيقية. أنصح بها بشدة.",
          tag: "هدايا كريستال",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-lady-covering-cheeks-with-hands-t-shirt-jeans-looking-cute-front-view_176474-58472.jpg",
          avatarAlt: "صورة ليلى محمود",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-design-city-palace-udaipur-rajasthan-india_53876-65515.jpg",
          imageAlt: "منزل ليلى محمود",
        },
        {
          id: "4",
          name: "خالد منصور",
          date: "07/2023",
          title: "جودة دائمة",
          quote: "منتجات الزهراء تتميز بجودة عالية ومتانة. الثريا التي اشتريتها لا تزال تبدو جديدة بعد سنوات.",
          tag: "متانة وجودة",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-man-raising-hands-surrender-pose-blue-t-shirt-white-suit-jacket-looking-cheerful_176474-83859.jpg",
          avatarAlt: "صورة خالد منصور",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-holiday-home_23-2151918244.jpg",
          imageAlt: "منزل خالد منصور",
        },
        {
          id: "5",
          name: "فاطمة الزهراء",
          date: "06/2023",
          title: "خدمة رائعة",
          quote: "تجربتي مع شركة الزهراء كانت أكثر من رائعة. فريق عمل متعاون ومنتجات لا تضاهى. سأكون عميلة دائمة.",
          tag: "رضا العميل",
          avatarSrc: "http://img.b2bpic.net/free-photo/handsome-man-preparing-sprint_23-2147755581.jpg",
          avatarAlt: "صورة فاطمة الزهراء",
          imageSrc: "http://img.b2bpic.net/free-photo/lounge-area-hotel-front-desk_482257-76248.jpg",
          imageAlt: "منزل فاطمة الزهراء",
        },
      ]}
      title="ماذا يقول عملاؤنا؟"
      description="شهادات عملائنا هي خير دليل على جودة منتجاتنا وتميز خدماتنا."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "مجموعة الفنادق الملكية",
        "تصاميم النخبة الداخلية",
        "مركز الديكور الحديث",
        "استوديو الإبداع الفني",
        "معرض الفنون الجميلة",
        "شركة القصور الفاخرة",
        "تصميمات الشرق الأوسط",
      ]}
      title="شركاؤنا في النجاح"
      description="نفخر بالتعاون مع أرقى شركات التصميم الداخلي والفنادق الفاخرة لتقديم أفضل حلول الديكور والإضاءة الكريستالية."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="شركة الزهراء"
      copyrightText="© 2024 شركة الزهراء. جميع الحقوق محفوظة."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
