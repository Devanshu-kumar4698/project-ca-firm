import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Stats from "../components/Stats";
import WhyChooseUs from "../components/WhyChooseUs";
import CTABanner from "../components/CTABanner";
import Testimonials from "../components/Testimonials";
import BlogSection from "../components/BlogSection";
import FAQ from "../components/FAQ";
import ContactForm from "../components/ContactForm";
import Locations from "../components/Locations";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <CTABanner />
      <Testimonials />
      <BlogSection />
      <Locations />
      <FAQ />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default Home;
