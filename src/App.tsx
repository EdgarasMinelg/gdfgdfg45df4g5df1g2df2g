import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Bot, Mail, Globe, MessageSquare, Send, ArrowRight, MonitorSmartphone, Users, Rocket, Quote } from 'lucide-react';
import Consultation from './pages/Consultation';
import { TestimonialsSection } from './components/ui/testimonials-section';
import { SplineSceneBasic } from './components/ui/demo';
import GradientButton from './components/ui/button-1';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);

  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', moveCursor);

    return () => {
      document.body.removeChild(cursor);
      document.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  useEffect(() => {
    if (location.pathname === '/') {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      });

      document.querySelectorAll('section, .timeline-item, .testimonial-card').forEach((element) => {
        observer.observe(element);
      });

      return () => observer.disconnect();
    }
  }, [location.pathname]);

  const testimonials = [
    {
      text: "LCL Automation has completely changed the way we handle customer service. Before, we were missing inquiries and losing potential clients because we couldn't respond fast enough. Now, our AI chatbot handles everything instantly—our leads have gone up by 35% in just the first month! The best part? Our customers love the fast response times.",
      author: {
        name: "Justinas Pakalnis",
        role: "Director of Customer Success"
      }
    },
    {
      text: "We used to spend hours every day manually sending outreach emails, and the results were unpredictable at best. Since switching to LCL Automation's Outreach System, we've been able to send thousands of personalized emails automatically, and our open rates have doubled. It's like having an entire marketing team on autopilot!",
      author: {
        name: "Анастасія Голуб",
        role: "Marketing Director"
      }
    },
    {
      text: "As a small business owner, I wear a lot of hats, and customer service was always a challenge. LCL Automation gave me an AI assistant that responds instantly, making my business look way more professional. I can focus on growing my business while my chatbot handles inquiries and bookings seamlessly.",
      author: {
        name: "Jessica Hollingworth",
        role: "Founder & CEO"
      }
    }
  ];

  return (
    <Routes>
      <Route path="/consultation" element={<Consultation />} />
      <Route path="/" element={
        <div className="min-h-screen bg-[#141414] text-white font-['Space_Mono'] relative">
          {/* Background Spline Animation */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <spline-viewer url="https://prod.spline.design/Z91h6UYb0PklCEfz/scene.splinecode"></spline-viewer>
          </div>

          <div className="relative z-10">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-black backdrop-blur-sm border-b border-[#730404]/30">
              <div className="container mx-auto px-4 md:px-6">
                <div className="flex justify-between items-center h-16 md:h-24">
                  <a href="/" className="flex items-center">
                    <img 
                      src="/images/logo.png" 
                      alt="LCL Automation Logo" 
                      className="h-12 md:h-20 w-auto object-contain"
                    />
                  </a>
                  <GradientButton
                    onClick={() => navigate('/consultation')}
                    width="160px"
                    height="45px"
                  >
                    Book a Call
                  </GradientButton>
                </div>
              </div>
            </nav>

            <main>
              {/* Hero Section */}
              <section className="pt-32 md:pt-48 pb-20 px-4 flex items-center min-h-screen">
                <div className="container mx-auto max-w-6xl">
                  <SplineSceneBasic />
                </div>
              </section>

              {/* RS Construction Case Study Section */}
              <section id="case-study-section" className="py-20 px-4 bg-[#0d0d0d]">
                <div className="container mx-auto max-w-6xl text-center">
                  <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                    RS Construction Didn't Just Upgrade — They Leveled Up Their Entire Operation.
                  </h2>
                  
                  <p className="text-xl md:text-2xl text-white mb-16 max-w-4xl mx-auto leading-relaxed">
                    They wanted clarity, speed, and control.<br />
                    We delivered all three — in one custom-built system.
                  </p>

                  {/* Video Container */}
                  <div className="max-w-4xl mx-auto mb-12">
                    <div className="relative bg-black/80 rounded-xl border border-[#730404]/50 p-8 shadow-[0_0_30px_rgba(115,4,4,0.3)]">
                      <div className="aspect-video bg-black/50 rounded-lg overflow-hidden">
                        <iframe 
                          src="https://player.vimeo.com/video/1093472061?h=a738dfbe91&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1" 
                          width="100%" 
                          height="100%" 
                          frameBorder="0" 
                          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                          title="RS Construction Testimonial"
                          style={{width: '100%', height: '100%'}}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="max-w-3xl mx-auto">
                    <blockquote className="text-xl md:text-2xl italic text-white/90 mb-4 leading-relaxed">
                      "We asked for a system that works. LCL delivered — simple as that."
                    </blockquote>
                    <cite className="text-lg font-bold text-white">
                      — Povilas Zibuda, RS Construction Manager
                    </cite>
                  </div>
                </div>
              </section>

              {/* Growth Optimization Section */}
              <section id="growth-section" className="py-20 px-4">
                <div className="container mx-auto max-w-6xl">
                  <h2 className="text-4xl md:text-5xl font-bold mb-12 glow text-center">So How Do You Optimise Growth?</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-8 gradient-border rounded-lg backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">Manual Handling? Not Ideal.</h3>
                      <p className="text-white text-lg leading-relaxed">
                        We get it. Repetitive tasks aren't fun. Let our AI handle the boring stuff so you can focus on what really matters. Managing everything on your own can lead to burnout and missed opportunities.
                      </p>
                    </div>
                    <div className="p-8 gradient-border rounded-lg backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">Hiring New Staff? Time-Consuming and Costly.</h3>
                      <p className="text-white text-lg leading-relaxed">
                        Finding the right talent takes time, and training them is expensive. Plus, relying on a single person can be risky. Think of AI as your dream team—efficient, affordable, and always ready to go. No onboarding required!
                      </p>
                    </div>
                    <div className="p-8 gradient-border rounded-lg backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">Want Results Without Giving Up Control?</h3>
                      <p className="text-white text-lg leading-relaxed">
                        With AI, you're in charge. You'll have all the tools and insights you need to succeed—without any guesswork.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Our Solutions Section */}
              <section className="py-20 px-4 bg-black/50 backdrop-blur-sm">
                <div className="container mx-auto max-w-6xl">
                  <h2 className="text-4xl md:text-5xl font-bold mb-16 glow text-center">Our Solutions</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
                    {/* Website Creation */}
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#730404]/20 to-transparent rounded-lg transform group-hover:scale-105 transition-all duration-300 blur-xl"></div>
                      <div className="relative p-8 backdrop-blur-sm border border-[#730404]/30 rounded-lg overflow-hidden transition-all duration-300 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(115,4,4,0.3)]">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-[#730404]/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
                        <div className="relative z-10">
                          <div className="flex items-center mb-6">
                            <MonitorSmartphone className="w-12 h-12 text-[#730404]" />
                            <h3 className="text-2xl font-bold ml-4">Website Creation</h3>
                          </div>
                          <div className="text-white space-y-4">
                            <p className="text-lg leading-relaxed">
                              A website isn't just a pretty page—it's your sales engine. We build high-converting, 
                              AI-enhanced websites that attract, engage, and close customers on autopilot. 
                              No fluff, just pure revenue-driving power.
                            </p>
                            <ul className="space-y-3">
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Designed to Dominate – A sleek, high-converting website that turns visitors into customers like clockwork.</span>
                              </li>
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Instant Load, Zero Friction – Engineered for seamless user experience with smooth navigation, fast load times, and no lag—because every second counts.</span>
                              </li>
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Future-Proof & Effortless – Scalable, easy to update, and built to grow with your business—no tech headaches, just results.</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI Chat Agents */}
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-bl from-[#730404]/20 to-transparent rounded-lg transform group-hover:scale-105 transition-all duration-300 blur-xl"></div>
                      <div className="relative p-8 backdrop-blur-sm border border-[#730404]/30 rounded-lg overflow-hidden transition-all duration-300 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(115,4,4,0.3)]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#730404]/10 rounded-full translate-x-16 -translate-y-16 blur-2xl"></div>
                        <div className="relative z-10">
                          <div className="flex items-center mb-6">
                            <Users className="w-12 h-12 text-[#730404]" />
                            <h3 className="text-2xl font-bold ml-4">AI Chat Agents</h3>
                          </div>
                          <div className="text-white space-y-4">
                            <p className="text-lg leading-relaxed">
                              Your tireless virtual assistant, available 24/7 to engage customers, 
                              generate leads, schedule appointments, and answer queries, ensuring 
                              your business never misses an opportunity.
                            </p>
                            <ul className="space-y-3">
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Never Miss a Lead Again – Engages, qualifies, and converts website visitors into customers on autopilot—day or night.</span>
                              </li>
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Slashes Costs, Skyrockets Efficiency – Replaces manual work with AI-powered precision, cutting costs while boosting customer satisfaction.</span>
                              </li>
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Seamless CRM Supercharge – Integrates directly with your CRM, capturing every interaction and fueling long-term customer relationships.</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Automated Outreach */}
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#730404]/20 to-transparent rounded-lg transform group-hover:scale-105 transition-all duration-300 blur-xl"></div>
                      <div className="relative p-8 backdrop-blur-sm border border-[#730404]/30 rounded-lg overflow-hidden transition-all duration-300 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(115,4,4,0.3)]">
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#730404]/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
                        <div className="relative z-10">
                          <div className="flex items-center mb-6">
                            <Rocket className="w-12 h-12 text-[#730404]" />
                            <h3 className="text-2xl font-bold ml-4">Automated Outreach</h3>
                          </div>
                          <div className="text-white space-y-4">
                            <p className="text-lg leading-relaxed">
                              Forget generic emails. Our AI-driven outreach targets, personalizes, 
                              and follows up with laser focus. Every message is crafted to convert, 
                              turning cold leads into hot buyers.
                            </p>
                            <ul className="space-y-3">
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Effortless High-Volume Prospecting – Reach thousands of potential clients daily with hyper-personalized, automated emails.</span>
                              </li>
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Persuasion Perfected – AI-driven messaging that speaks to your prospect's exact pain points, increasing open rates and responses.</span>
                              </li>
                              <li className="flex items-start">
                                <span className="text-[#730404] mr-3 text-lg">•</span>
                                <span className="text-lg leading-relaxed">Follow-Ups That Close Deals – AI nurtures and follows up with leads automatically, turning cold prospects into paying clients without lifting a finger.</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* What Makes Us Different Section */}
              <section className="py-20 px-4">
                <div className="container mx-auto max-w-6xl">
                  <h2 className="text-4xl md:text-5xl font-bold mb-12 glow text-center">OK... So What Makes You So Different?</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-8 gradient-border rounded-lg backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">AI-ENABLED GUARANTEE</h3>
                      <p className="text-white text-lg leading-relaxed">
                        Our success is directly tied to yours. We leverage AI to reduce your risk, sharing in the journey towards achieving your business goals together.
                      </p>
                    </div>
                    <div className="p-8 gradient-border rounded-lg backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">AI-DRIVEN RESULTS</h3>
                      <p className="text-white text-lg leading-relaxed">
                        Results matter most. Our AI-powered strategies deliver results swiftly and efficiently. Less talk, more automated action.
                      </p>
                    </div>
                    <div className="p-8 gradient-border rounded-lg backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">TAILORED TO YOUR BUSINESS</h3>
                      <p className="text-white text-lg leading-relaxed">
                        We don't believe in one-size-fits-all. We'll craft a solution that fits your goals, your style, and your budget.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Testimonials Section */}
              <TestimonialsSection
                title="Real Stories, Real Results"
                testimonials={testimonials}
                className="bg-black/50 backdrop-blur-sm"
              />

              {/* Why Choose LCL Automation Section */}
              <section className="py-20 px-4 bg-black/50 backdrop-blur-sm">
                <div className="container mx-auto max-w-6xl">
                  <h2 className="text-4xl md:text-5xl font-bold mb-16 glow text-center">
                    Why Choose LCL Automation?
                  </h2>
                  
                  <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/2">
                      <div className="gradient-border rounded-lg overflow-hidden">
                        <img 
                          src="images/a.jpg" 
                          alt="Aironas Mazutis - Founder of LCL Automation" 
                          className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    
                    <div className="w-full md:w-1/2">
                      <div className="space-y-6">
                        <p className="text-xl text-white leading-relaxed">
                          At LCL Automation, we believe the future of business lies in seamless automation and intelligent solutions. Our mission is simple: to empower companies like yours with innovative tools that create exceptional customer experiences, eliminate inefficiencies, and drive unstoppable growth.
                        </p>
                        <div className="pt-6 border-t border-[#730404]/30">
                          <p className="text-white font-bold text-xl">Aironas Mazutis</p>
                          <p className="text-white text-lg">Founder of LCL Automation</p>
                        </div>
                        <div className="flex items-center justify-between mt-8">
                          <p className="text-xl text-white">Ready to step into the future?</p>
                          <GradientButton
                            onClick={() => navigate('/consultation')}
                            width="160px"
                            height="45px"
                          >
                            Start Now
                          </GradientButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </main>

            {/* Footer */}
            <footer className="py-8 border-t border-[#730404]/30 relative z-10 bg-black backdrop-blur-sm">
              <div className="container mx-auto px-4 flex justify-center">
                <img 
                  src="/images/logo.png" 
                  alt="LCL Automation Logo" 
                  className="h-12 md:h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </footer>
          </div>
        </div>
      } />
    </Routes>
  );
}

export default App;