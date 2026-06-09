"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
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

  <div id="about-details" data-section="about-details">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="من نحن: شغف بالجمال والإتقان"
      description="تأسست شركة الزهراء على يد خبراء في عالم التحف والديكور، بهدف تقديم قطع فنية كريستالية لا تضاهى. نحن نؤمن بأن كل منزل يستحق أن يتلألأ بلمسة من الفخامة والتميز."
      bulletPoints={[
        {
          title: "رؤيتنا",
          description: "أن نكون الرائدين في عالم الكريستال والتحف الفاخرة في المنطقة.",
        },
        {
          title: "رسالتنا",
          description: "تقديم منتجات استثنائية تفوق التوقعات، وتلهم الجمال في كل زاوية.",
        },
        {
          title: "قيمنا",
          description: "الجودة، الإبداع، المصداقية، وشغف العملاء.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-man-holding-lamp_23-2149640720.jpg"
      imageAlt="محل تحف فاخر"
      mediaAnimation="opacity"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      team={[
        {
          id: "1",
          name: "أحمد الشريف",
          role: "الرئيس التنفيذي",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-showing-ok-gesture-checked-shirt-hat-looking-pleased_176474-28351.jpg",
          imageAlt: "صورة أحمد الشريف",
        },
        {
          id: "2",
          name: "مها جمال",
          role: "مديرة التصميم",
          imageSrc: "http://img.b2bpic.net/free-photo/contemporary-art-talent-creativity-inspired-young-black-lady-working-her-ocean-abstract-artwork_273443-71.jpg",
          imageAlt: "صورة مها جمال",
        },
        {
          id: "3",
          name: "سامي حسن",
          role: "خبير الكريستال",
          imageSrc: "http://img.b2bpic.net/free-photo/artist-holding-his-brand-new-brushes-feels-very-inspired-about-creating-art_114579-54228.jpg",
          imageAlt: "صورة سامي حسن",
        },
        {
          id: "4",
          name: "نور علي",
          role: "مديرة التسويق",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-young-call-center-girl-wearing-headset-sitting-desk-holding-pen-pointing-isolated-orange_141793-76775.jpg",
          imageAlt: "صورة نور علي",
        },
      ]}
      title="فريقنا: خبراء في الفخامة"
      description="نحن فريق من المبدعين والحرفيين والخبراء، ملتزمون بتقديم أجود أنواع الكريستال وأرقى التصاميم التي تلبي ذوقكم الرفيع."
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
