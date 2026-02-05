'use client';
import React, { useEffect } from 'react';

export default function AdvisoryMenu() {

  useEffect(() => {
    // Smooth scrolling for anchor links (if any)
    const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    const handleAnchorClick = (e: MouseEvent) => {
      e.preventDefault();
      const target = document.querySelector((e.currentTarget as HTMLAnchorElement).getAttribute('href') || '');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    };
    anchors.forEach(anchor => anchor.addEventListener('click', handleAnchorClick));

    // Alert for demo service cards
    const serviceCards = document.querySelectorAll<HTMLDivElement>('.service-card');
    const handleServiceClick = (e: MouseEvent) => {
      const serviceName = (e.currentTarget as HTMLElement).querySelector('h3')?.textContent;
      alert(`Navigating to: ${serviceName}\n\nThis would link to the respective service page.`);
    };
    serviceCards.forEach(card => card.addEventListener('click', handleServiceClick));

    return () => {
      anchors.forEach(anchor => anchor.removeEventListener('click', handleAnchorClick));
      serviceCards.forEach(card => card.removeEventListener('click', handleServiceClick));
    };
  }, []);

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #2958a0; min-height: 100vh; }

        .hero { max-width: 1200px; margin: 4rem auto; padding: 0 2rem; text-align: center; color: white; }
        .hero h2 { font-size: 3rem; margin-bottom: 1rem; color: white; }
        .hero .highlight { color: #0ea5e9; }

        .services-grid { max-width: 1200px; margin: 3rem auto; padding: 0 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; justify-content: center; }
        .service-card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); transition: transform 0.3s, box-shadow 0.3s; width: 100%; max-width: 400px; cursor: pointer; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
        .service-card h3 { color: #1e3c72; margin-bottom: 0.5rem; font-size: 1.25rem; }
        .service-card p { color: #666; line-height: 1.6; }
      `}</style>

      {/* Hero Section */}
      <section className="hero">
        <h2>Secure Your <span className="highlight">Future</span></h2>
        <h2>with Expert Tax Solutions</h2>
      </section>

      {/* Services Grid */}
      <section className="services-grid">
        <div className="service-card">
          <h3>Business Feasibility & Financial Projections</h3>
          <p>Expert analysis to evaluate your business ideas and create detailed financial forecasts for informed decision-making.</p>
        </div>

        <div className="service-card">
          <h3>Compliance & Due Diligence Advisory</h3>
          <p>Comprehensive compliance support and thorough due diligence services to mitigate risks and ensure regulatory adherence.</p>
        </div>

        <div className="service-card">
          <h3>Exit & Business Strategy Structuring</h3>
          <p>Strategic guidance for business exits, mergers, and acquisitions with optimal structuring for maximum value.</p>
        </div>

        <div className="service-card">
          <h3>FEMA & International Business Advisory</h3>
          <p>Navigate complex foreign exchange regulations and international business transactions with confidence.</p>
        </div>

        <div className="service-card">
          <h3>Fundraising Strategies & Investment Advisory</h3>
          <p>Tailored fundraising solutions and investment strategies to fuel your business growth and expansion.</p>
        </div>
      </section>

      {/* Extra spacing */}
      <div style={{ height: '4rem' }}></div>
      <div style={{ height: '4rem' }}></div>
      <div style={{ height: '4rem' }}></div>
      <div style={{ height: '4rem' }}></div>
    </>
  );
}
