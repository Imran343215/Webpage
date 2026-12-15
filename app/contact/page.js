import Navbar from "@/components/Navbar";
import PageEffects from "@/components/PageEffects";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import EnquirySection from "@/components/EnquirySection";
import { ContactHero, VisitOffice, ContactFAQ, BigMarquee } from "@/components/ContactSections";

export const metadata = {
  title: "Contact — Get a free quote | Webscape",
  description: "Tell us about your project and we'll reply within 24 hours. Call, email or WhatsApp us, or send an enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main>
        <ContactHero />
        <EnquirySection />
        <VisitOffice />
        <ContactFAQ />
        <BigMarquee />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
