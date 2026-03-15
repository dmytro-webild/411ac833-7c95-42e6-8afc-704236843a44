"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import ContactText from "@/components/sections/contact/ContactText";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Award, Sparkles, Globe, Search, ShoppingCart, Zap, Shield, BarChart3, MessageSquare, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="aurora"
      cardStyle="glass-elevated"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Web Designer Pro"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Portfolio", id: "portfolio" },
            { name: "Testimonials", id: "testimonials" }
          ]}
          button={{
            text: "Get in Touch",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Your Digital Excellence Partner"
          description="I'm a professional web designer specializing in WordPress development, strategic SEO optimization, and high-converting e-commerce solutions. At 15, I've already built 20+ successful projects."
          tag="Award-Winning Web Designer"
          tagIcon={Award}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "View My Work", href: "#portfolio" },
            { text: "Start Your Project", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/schoolgirl-studies-online-home-school-education-online_169016-61794.jpg"
          imageAlt="Professional web designer at work"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Me"
          description={[
            "I'm a passionate web designer with expertise in WordPress, professional SEO, and e-commerce solutions. Despite my age, I bring professional-grade quality to every project.",            "My journey started with curiosity about how websites work. Now, I combine technical knowledge with creative design to solve real business problems. Every project I build is optimized for performance, user experience, and conversions.",            "I believe great design is invisible—it works so well that users don't notice the craft behind it. That's my standard."
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Download Portfolio", href: "#" },
            { text: "Get Resume", href: "#" }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureBorderGlow
          title="Services I Offer"
          description="Professional web solutions tailored to your business needs with proven results"
          tag="Core Competencies"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              icon: Globe,
              title: "WordPress Development",              description: "Custom WordPress sites optimized for performance, security, and scalability. From theme customization to plugin development."
            },
            {
              icon: Search,
              title: "SEO Optimization",              description: "Strategic SEO implementation to boost your online visibility. Technical SEO, content optimization, and link building strategies."
            },
            {
              icon: ShoppingCart,
              title: "E-Commerce Solutions",              description: "High-converting online stores built with WordPress and WooCommerce. Complete setup including payment gateways and analytics."
            },
            {
              icon: Zap,
              title: "Performance Optimization",              description: "Lightning-fast websites through optimization techniques including caching, image compression, and code optimization."
            },
            {
              icon: Shield,
              title: "Security & Maintenance",              description: "Comprehensive security audits, SSL setup, regular backups, and ongoing maintenance to keep your site protected."
            },
            {
              icon: BarChart3,
              title: "Analytics & Reporting",              description: "Data-driven insights through Google Analytics, SEO tracking, and custom reporting to measure success."
            }
          ]}
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardTwo
          title="Recent Projects"
          description="Showcase of recent client work demonstrating technical expertise and creative excellence"
          tag="Portfolio Highlights"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="slide-up"
          products={[
            {
              id: "1",              brand: "E-Commerce",              name: "Premium Fashion Store",              price: "Completed",              rating: 5,
              reviewCount: "Launched 2024",              imageSrc: "http://img.b2bpic.net/free-vector/business-landing-page-template-with-photo_52683-20377.jpg",              imageAlt: "Fashion e-commerce store"
            },
            {
              id: "2",              brand: "B2B",              name: "SaaS Platform Website",              price: "Completed",              rating: 5,
              reviewCount: "Ranked #1",              imageSrc: "http://img.b2bpic.net/free-vector/fashion-shopping-app-template-collection_23-2148654437.jpg",              imageAlt: "SaaS platform interface"
            },
            {
              id: "3",              brand: "Corporate",              name: "Corporate Branding Site",              price: "Completed",              rating: 5,
              reviewCount: "Featured",              imageSrc: "http://img.b2bpic.net/free-vector/flat-car-rental-landing-page-template_23-2149230077.jpg",              imageAlt: "Corporate website design"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Client Success Stories"
          description="Real feedback from businesses I've helped grow online"
          tag="Client Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "Ahmed Hassan",              role: "Founder",              testimonial: "Working with this young designer was a game-changer. The professionalism, attention to detail, and technical expertise far exceeded my expectations. My sales increased 40% after the website redesign.",              imageSrc: "http://img.b2bpic.net/free-photo/bearded-man-wearing-white-shirt-clenching-fists-hapy-excited-standing-pink-wall_141793-55809.jpg",              imageAlt: "Ahmed Hassan"
            },
            {
              id: "2",              name: "Fatima Al-Mansouri",              role: "Business Owner",              testimonial: "I was skeptical about the age, but the results speak for themselves. The SEO optimization brought my site to page 1 in 3 months. Highly recommended!",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5391.jpg",              imageAlt: "Fatima Al-Mansouri"
            },
            {
              id: "3",              name: "Mohammed Al-Zahra",              role: "CEO",              testimonial: "The e-commerce platform delivered exactly what we needed. User-friendly, fast, and it converts. Outstanding work!",              imageSrc: "http://img.b2bpic.net/free-photo/serene-businessman-with-glasses_1098-719.jpg",              imageAlt: "Mohammed Al-Zahra"
            },
            {
              id: "4",              name: "Layla Karim",              role: "Marketing Manager",              testimonial: "Best investment we made. The website is beautiful, fast, and our Google rankings improved significantly. Thank you!",              imageSrc: "http://img.b2bpic.net/free-photo/successful-senior-businessman-standing-window_1262-3120.jpg",              imageAlt: "Layla Karim"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Impact & Results"
          description="Proven metrics demonstrating real business growth"
          tag="Success Metrics"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="depth-3d"
          metrics={[
            { id: "1", value: "20+", description: "Successful Projects" },
            { id: "2", value: "15+", description: "Happy Clients" },
            { id: "3", value: "40%", description: "Avg Sales Growth" },
            { id: "4", value: "#1", description: "Google Rankings" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to transform your digital presence? Let's collaborate on your next project."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          animationType="entrance-slide"
          buttons={[
            { text: "Send Email", href: "mailto:contact@webdesigner.pro" },
            { text: "Schedule Call", href: "#" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/business-people-doing-teamwork-startup-presentation-anlayzing-research-data-information-documents-planning-report-project-with-notes-paperwork-files-office-with-big-windows_482257-49771.jpg"
          imageAlt="Professional workspace"
          logoText="Web Designer Pro"
          copyrightText="© 2024 Web Designer Pro. All rights reserved."
          columns={[
            {
              title: "Services",              items: [
                { label: "WordPress Development", href: "#services" },
                { label: "SEO Optimization", href: "#services" },
                { label: "E-Commerce", href: "#services" },
                { label: "Performance", href: "#services" }
              ]
            },
            {
              title: "Quick Links",              items: [
                { label: "Portfolio", href: "#portfolio" },
                { label: "About", href: "#about" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Disclaimer", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}