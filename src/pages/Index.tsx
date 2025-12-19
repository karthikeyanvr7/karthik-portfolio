import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Karthikeyan D | Software Developer & Data Analyst Portfolio</title>
        <meta name="description" content="Portfolio of Karthikeyan D - Aspiring Software Developer & Data Analyst. Skilled in Python, SQL, PowerBI, MongoDB, and React. Currently pursuing MCA at SRM Institute." />
        <meta name="keywords" content="Karthikeyan D, Software Developer, Data Analyst, Python, SQL, PowerBI, MongoDB, React, MCA, SRM Institute" />
        <meta property="og:title" content="Karthikeyan D | Software Developer & Data Analyst" />
        <meta property="og:description" content="Aspiring Software Developer & Data Analyst passionate about building impactful solutions with Python, SQL, PowerBI, MongoDB & React." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ServicesSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
