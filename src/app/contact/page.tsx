"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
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

  <div id="contact-us" data-section="contact-us">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="نحن هنا لخدمتكم، لا تترددوا في التواصل معنا لأي استفسارات أو طلبات."
      buttons={[
        {
          text: "راسلنا على الواتساب",
          href: "https://wa.me/YOURPHONENUMBER?text=مرحباً%20بشركة%20الزهراء",
        },
        {
          text: "أرسل لنا بريداً إلكترونياً",
          href: "mailto:info@alzahra.com",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="نجاحات تضيء طريقنا"
      tag="إنجازات"
      tagAnimation="slide-up"
      metrics={[
        {
          id: "metric-1",
          value: "+1000",
          description: "عميل سعيد حول العالم",
        },
        {
          id: "metric-2",
          value: "+500",
          description: "مشروع تصميم داخلي فاخر",
        },
        {
          id: "metric-3",
          value: "20",
          description: "عاماً من التميز والإبداع",
        },
      ]}
      metricsAnimation="opacity"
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
