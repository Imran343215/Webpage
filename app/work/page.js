import Navbar from "@/components/Navbar";
import PageEffects from "@/components/PageEffects";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WorkIndex from "@/components/WorkIndex";

export const metadata = {
  title: "Live sites — our work in detail | Webscape",
  description: "Five live websites explained section by section: e-commerce, local business and healthcare.",
};

export default function WorkPage() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <WorkIndex />
      <Footer />
      <Chatbot />
    </>
  );
}
