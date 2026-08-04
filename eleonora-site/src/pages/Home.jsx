import React from 'react';
import Hero from '../components/Hero';
import Reveal from '../components/Reveal';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import InstagramFeed from '../components/InstagramFeed';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO description="ELEONORA — სტრუქტურული ელეგანტურობა. კორსეტიანი კაბები, ტეილორინგი და დღიური ჯინსის ხაზი." />
      <Hero />

      <Reveal as="section" className="section container">
        <Testimonials />
      </Reveal>

      <section className="section container">
        <InstagramFeed />
      </section>

      <section className="section container">
        <Newsletter />
      </section>
    </>
  );
}
