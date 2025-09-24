import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import FAQsSection from "@/components/sections/FAQsSection";
import BookingSection from "@/components/sections/BookingSection";

const App: React.FC = () => {
  return (
    <Router>
      <div className="bg-white text-gray-800 min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Container>
            <Routes>
              <Route path="/" element={
                <>
                  <HeroSection />
                  <AboutSection />
                  <ServicesSection />
                  <TestimonialsSection />
                  <ContactSection />
                  <FAQsSection />
                  <BookingSection />
                </>
              } />
            </Routes>
          </Container>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;