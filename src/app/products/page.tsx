"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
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

  <div id="products-gallery" data-section="products-gallery">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "prod-1",
          name: "ثريا كريستال كلاسيكية",
          price: "الأسعار قريباً",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-3d-lamp-design_23-2151047537.jpg",
          imageAlt: "ثريا كريستال",
        },
        {
          id: "prod-2",
          name: "شمعدان كريستال ذهبي",
          price: "الأسعار قريباً",
          imageSrc: "http://img.b2bpic.net/free-photo/safari-party-with-golden-cutlery_23-2149707849.jpg",
          imageAlt: "شمعدان كريستال",
        },
        {
          id: "prod-3",
          name: "أباجورة كريستال عصرية",
          price: "الأسعار قريباً",
          imageSrc: "http://img.b2bpic.net/free-photo/ornate-lamp-art-nouveau-style_23-2150975675.jpg",
          imageAlt: "أباجورة كريستال",
        },
        {
          id: "prod-4",
          name: "تمثال تحفة كريستال فني",
          price: "الأسعار قريباً",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-cup-full-dried-lemon-pink-rose-overhead_114579-85978.jpg",
          imageAlt: "تحفة كريستال",
        },
        {
          id: "prod-5",
          name: "إناء كريستال مزخرف",
          price: "الأسعار قريباً",
          imageSrc: "http://img.b2bpic.net/free-photo/dining-table-with-plates_23-2148848670.jpg",
          imageAlt: "إناء كريستال",
        },
        {
          id: "prod-6",
          name: "ساعة حائط كريستال",
          price: "الأسعار قريباً",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-time-machine_23-2151599400.jpg",
          imageAlt: "ساعة كريستال",
        },
      ]}
      title="معرض منتجاتنا الفاخرة"
      description="استكشف مجموعتنا الحصرية من الثريات الكريستالية، الأباجورات، الشمعدانات، والتحف المصممة لإضفاء لمسة من الرقي على مساحتك. (الأسعار غير معروضة حالياً، وسيتم إضافتها قريباً)."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "هل تقدمون خدمات التوصيل الدولي؟",
          content: "نعم، نقدم خدمات التوصيل الدولي لضمان وصول منتجاتنا الفاخرة إليكم أينما كنتم. يرجى مراجعة صفحة الشحن لمزيد من التفاصيل.",
        },
        {
          id: "faq-2",
          title: "ما هي طرق الدفع المتاحة؟",
          content: "نوفر عدة طرق دفع آمنة ومريحة، بما في ذلك البطاقات الائتمانية والتحويل البنكي وخدمات الدفع الإلكتروني المعتمدة.",
        },
        {
          id: "faq-3",
          title: "هل يمكنني طلب تصميم مخصص؟",
          content: "نعم، يسعدنا تلبية طلبات التصميم المخصص للمشاريع الكبيرة، يرجى التواصل مع فريق المبيعات لمناقشة التفاصيل.",
        },
        {
          id: "faq-4",
          title: "ما هي سياسة الإرجاع والاستبدال؟",
          content: "نقدم سياسة إرجاع واستبدال مرنة لضمان رضاكم التام. يمكنكم الاطلاع على التفاصيل الكاملة في صفحة سياسة الإرجاع.",
        },
      ]}
      sideTitle="أسئلة متكررة"
      sideDescription="قد تجد هنا إجابات لاستفساراتك حول منتجاتنا وعمليات الشراء والتوصيل."
      faqsAnimation="slide-up"
      textPosition="right"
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
