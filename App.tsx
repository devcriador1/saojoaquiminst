import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Methodology from './components/Methodology';
import WhyABA from './components/WhyABA';
import Services from './components/Services';
import OurSpace from './components/OurSpace';
import CTA from './components/CTA';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import BlogPreview from './components/BlogPreview';
import InstagramFeed from './components/InstagramFeed';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BlogPostModal from './components/BlogPostModal';
import type { BlogPost } from './types';

const App: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const body = document.body;
    if (selectedPost) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = 'auto';
    }
    return () => {
      body.style.overflow = 'auto';
    };
  }, [selectedPost]);


  const handlePostSelect = (post: BlogPost) => {
    setSelectedPost(post);
  };

  const handleCloseModal = () => {
    setSelectedPost(null);
  };

  return (
    <div className="bg-light font-sans text-dark antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Methodology />
        <WhyABA />
        <Services />
        <OurSpace />
        <Testimonials />
        <Team />
        <CTA />
        <BlogPreview onPostSelect={handlePostSelect} />
        <InstagramFeed />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      {selectedPost && <BlogPostModal post={selectedPost} onClose={handleCloseModal} />}
    </div>
  );
};

export default App;