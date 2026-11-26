'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, CheckCircle2, Award, Users, BookOpen, Compass, 
  MapPin, Send, HelpCircle, ArrowRight, Star, Heart, GraduationCap, ShieldCheck, Clock, PhoneCall, Lock
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import FaqAccordion from '@/components/FaqAccordion';
import Button from '@/components/ui/Button';
import { CITIES, HOMEPAGE_CITIES } from '@/lib/constants';

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormSubmitted(true);
        setFormData({ name: '', phone: '', email: '', city: '', message: '' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 5 Feature Cards
  const features = [
    {
      icon: <ShieldCheck className="text-primary" size={22} />,
      title: "Child Assessment & IEP Blueprint",
      desc: "Our lead mentors assess your child's specific academic, behavioral, and sensory needs before designing an individualized support plan."
    },
    {
      icon: <CheckCircle2 className="text-primary" size={22} />,
      title: "Screened & Verified Educators",
      desc: "Every shadow teacher and home tutor is vetted through identity checks, reference verification, and pedagogical screening."
    },
    {
      icon: <GraduationCap className="text-primary" size={22} />,
      title: "Continuous Clinical Mentorship",
      desc: "Educators receive regular case supervision, behavioral management guidance, and mentor check-ins led by Pratibha Mishra."
    },
    {
      icon: <Compass className="text-primary" size={22} />,
      title: "Collaborative Classroom Integration",
      desc: "We coordinate with school counselors, class teachers, and therapists to ensure cohesive support aligned with school routines."
    },
    {
      icon: <Clock className="text-primary" size={22} />,
      title: "Transparent Weekly Progress Logs",
      desc: "Parents receive regular developmental tracking updates, direct lines of communication, and responsive coordinator support."
    }
  ];

  // Cities Section (Centralized in @/lib/constants)
  const cities = HOMEPAGE_CITIES;

  // Timeline Step (How It Works)
  const steps = [
    {
      number: "01",
      title: "Book Consultation (₹99)",
      desc: "Schedule a comprehensive initial assessment video or phone session with our Lead Mentor to discuss your child's learning and school requirements."
    },
    {
      number: "02",
      title: "Intake & Profile Details",
      desc: "Submit your child's developmental background, academic challenges, and school guidelines through our secure parent portal."
    },
    {
      number: "03",
      title: "Candidate Matching & Selection",
      desc: "Our mentors shortlist 2-3 trained educators best suited for your child's profile, location, and specific classroom environment."
    },
    {
      number: "04",
      title: "School Orientation & Training",
      desc: "We align educator training with your child's individualized education plan (IEP) and school classroom rules."
    },
    {
      number: "05",
      title: "Supervised Placement & Support",
      desc: "Benefit from continuous progress reviews, founder mentoring check-ins, and replacement educator coverage if required."
    }
  ];

  // Services Cards
  const services = [
    {
      title: "For Parents & Students",
      desc: "Find trained, verified Shadow Teachers and Home Tutors specialized in Autism, ADHD, and personalized learning support.",
      link: "/register/parent",
      btnText: "Register as Parent"
    },
    {
      title: "For Shadow Teachers",
      desc: "Join our professional educator network, receive continuous clinical supervision, and support inclusive classroom placements.",
      link: "/register/shadow-teacher",
      btnText: "Apply as Shadow Teacher"
    },
    {
      title: "For Home Tutors",
      desc: "Provide structured, 1-on-1 academic tutoring for neurodivergent learners in home environments with clinical guidance.",
      link: "/register/tutor",
      btnText: "Apply as Home Tutor"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-14 lg:pt-36 lg:pb-20 overflow-hidden bg-brand-light/40 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column Text */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-brand-border text-primary text-xs font-medium">
                <ShieldCheck size={14} className="text-accent shrink-0" />
                <span>Special Education &amp; Classroom Integration • Delhi NCR &amp; Metros</span>
              </div>
              
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-[1.18]">
                Dedicated Shadow Teachers &amp; Home Tutors for Special Learning Needs
              </h1>
              
              <p className="text-brand-muted text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Connecting families with vetted, professionally supervised educators who support children with Autism, ADHD, Down Syndrome, and learning differences in classrooms and at home.
              </p>

              {/* Primary Action Buttons */}
              <div className="pt-2">
                <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
                  <Button
                    variant="primary"
                    size="lg"
                    href="/book"
                    icon={<PhoneCall size={18} />}
                    className="font-bold"
                  >
                    Book Consultation (₹99)
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    href="/services"
                    icon={<Compass size={18} className="text-primary" />}
                  >
                    Explore Services
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column Image */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px] h-[360px] sm:h-[460px]">
                <div className="w-full h-full bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-border">
                  <Image
                    src="/images/teacher_child.png"
                    alt="Special Needs Home Tutor assisting student with inclusive learning in home setting"
                    width={480}
                    height={460}
                    className="w-full h-full object-cover"
                    priority
                    fetchPriority="high"
                  />
                </div>

                {/* Grounded Experience Card */}
                <div className="absolute -bottom-4 left-4 sm:-bottom-5 sm:left-4 bg-white p-4 sm:p-5 rounded-xl border border-brand-border shadow-md flex items-center gap-3.5 max-w-[280px]">
                  <div className="p-2.5 bg-brand-light rounded-lg text-primary border border-brand-border shrink-0">
                    <Award size={22} className="text-accent" />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-primary text-base leading-none">11+ Years Experience</div>
                    <p className="text-xs text-brand-muted font-normal mt-1 leading-snug">In Special Education &amp; Child Support Mentorship</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-5 sm:py-6 bg-brand-light/60 border-y border-brand-border text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-brand-dark">
          <div className="flex items-center gap-2">
            <span className="text-accent font-bold">✓</span>
            <span>Serving families across Delhi NCR, Mumbai, Ahmedabad, Hyderabad, Bangalore &amp; Pune</span>
          </div>
          <div className="hidden sm:block text-brand-border">•</div>
          <div className="flex items-center gap-2">
            <span className="text-accent font-bold">✓</span>
            <span>1000+ Consultations &amp; Educator Placements</span>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-3">
              Why Parents Choose The Shadow Bridge
            </h2>
            <p className="text-brand-muted text-base sm:text-lg">
              Structured educator matching, continuous clinical supervision, and child-centered learning support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="bg-brand-light/30 border border-brand-border p-7 rounded-xl hover:border-primary/40 hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-lg border border-brand-border flex items-center justify-center mb-5 shadow-2xs">
                  {feat.icon}
                </div>
                <h3 className="font-serif font-bold text-primary text-lg mb-2">
                  {feat.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed font-sans">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <section className="py-16 sm:py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3">
              Operational Across 6 Indian Metros
            </h2>
            <p className="text-white/80 text-base sm:text-lg">
              Our verified special needs educators and academic home tutors are active locally, coordinating directly with school teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {cities.map((city, idx) => (
              <div
                key={idx}
                className="w-full bg-white/10 border border-white/10 p-6 rounded-xl text-left flex flex-col justify-between min-h-[160px] hover:bg-white/15 transition-colors"
              >
                <div>
                  <div className="text-xs text-accent font-semibold tracking-wide mb-1.5">{city.skyline}</div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">{city.name}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{city.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Founder Image Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] h-[450px]">
                <div className="w-full h-full bg-brand-light rounded-2xl overflow-hidden shadow-sm border border-brand-border">
                  <Image
                    src="/images/founder_pratibha.jpg"
                    alt="Pratibha Mishra - Founder & Lead Educational Mentor at The Shadow Bridge"
                    width={380}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-5 left-4 right-4 bg-white p-4 rounded-xl border border-brand-border shadow-md text-center">
                  <div className="font-serif font-bold text-primary text-base">Pratibha Mishra</div>
                  <p className="text-xs text-accent font-semibold">Founder &amp; Lead Educational Mentor</p>
                  <p className="text-xs text-brand-muted mt-0.5">11+ Years in Special Education &amp; Child Psychological Support</p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-brand-light border border-brand-border text-primary text-xs font-semibold">
                <span>Educational Leadership</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-tight">
                Guided by Experience. <br />
                Committed to Inclusive Learning.
              </h2>
              <p className="text-brand-muted text-base sm:text-lg leading-relaxed font-sans">
                At The Shadow Bridge, our mission is built on the belief that every child can learn and grow when given the correct support system. Founded and led by <strong>Pratibha Mishra</strong>, who brings 11+ years of special education practice along with diplomas in <strong>Child Psychology</strong>, <strong>School Counselling</strong>, and <strong>Special Education</strong>, we align educators, parents, and school ecosystems to construct an optimal developmental pathway.
              </p>
              
              {/* Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  "Diploma in Child Psychology",
                  "Diploma in School Counselling",
                  "Diploma in Special Education",
                  "11+ Years of Hands-on Experience",
                  "Vetted & Professionally Trained Shadows",
                  "Individualized Child Support Blueprints"
                ].map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-brand-dark text-sm sm:text-base font-medium">{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors"
                >
                  <span>Learn more about our educational approach</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 bg-brand-light/30 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-3">
              Our 5-Step Placement Process
            </h2>
            <p className="text-brand-muted text-base sm:text-lg">
              A structured process from initial consultation through educator training and weekly classroom progress reviews.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline center line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-border/80 transform -translate-x-1/2 z-0"></div>

            <div className="space-y-8 lg:space-y-10">
              {steps.map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`relative flex flex-col lg:flex-row items-center z-10 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Empty block for layout spacer in desktop */}
                    <div className="hidden lg:block lg:w-1/2"></div>

                    {/* Content Box with attached overlapping circle */}
                    <div
                      className="relative w-full lg:w-[46%] bg-white p-6 sm:p-7 rounded-xl border border-brand-border shadow-xs mt-6 lg:mt-0"
                    >
                      {/* Step Number indicator */}
                      <div className={`absolute -top-4 left-6 ${isEven ? 'lg:-right-4 lg:left-auto lg:top-7' : 'lg:-left-4 lg:top-7'} w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-xs z-20 tabular-nums`}>
                        {step.number}
                      </div>

                      <h3 className="font-serif font-bold text-primary text-lg mb-2">
                        {step.title}
                      </h3>
                      {idx === 1 && (
                        <p className="text-xs text-accent font-medium mb-2">
                          Unlocks automatically once your consultation is marked complete
                        </p>
                      )}
                      <p className="text-brand-muted text-sm leading-relaxed font-sans">
                        {step.desc}
                      </p>
                      {idx === 0 && (
                        <div className="mt-4">
                          <Link
                            href="/book"
                            className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:underline"
                          >
                            <span>Book Consultation now</span>
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      )}
                      {idx === 1 && (
                        <div className="mt-4">
                          <div
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-light border border-brand-border text-xs font-medium text-brand-muted cursor-default select-none"
                            aria-label="Available after Step 1"
                          >
                            <Lock size={12} className="text-brand-muted" />
                            <span>Available after Step 1</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Explore Section (Contained subtle block) */}
      <section className="py-5 sm:py-6 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-light/40 border border-brand-border rounded-xl py-3.5 px-4 sm:px-6 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
            <span className="text-xs font-semibold text-brand-muted shrink-0">
              Quick explore by service:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <Link
                href="/shadow-teachers"
                className="px-3 py-1 rounded-lg bg-white border border-brand-border text-primary hover:border-primary text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <Users size={14} className="text-accent" />
                <span>Shadow Teachers</span>
              </Link>
              <Link
                href="/tutors"
                className="px-3 py-1 rounded-lg bg-white border border-brand-border text-primary hover:border-primary text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <GraduationCap size={14} className="text-primary" />
                <span>Home Tutors</span>
              </Link>
              <Link
                href="/therapies"
                className="px-3 py-1 rounded-lg bg-white border border-brand-border text-primary hover:border-primary text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <Heart size={14} className="text-accent" />
                <span>Therapy Sessions</span>
                <span className="bg-brand-light text-primary text-2xs font-semibold px-1.5 py-0.5 rounded border border-brand-border">Delhi NCR</span>
              </Link>
              <Link
                href="/schools"
                className="px-3 py-1 rounded-lg bg-white border border-brand-border text-primary hover:border-primary text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <BookOpen size={14} className="text-primary" />
                <span>For Schools</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-3">
              Services Structured for Every Learning Goal
            </h2>
            <p className="text-brand-muted text-base sm:text-lg">
              We connect parents with trained professionals, and provide educators with rewarding community placements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {services.map((srv, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-brand-border p-7 shadow-2xs hover:border-primary/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 bg-brand-light rounded-lg border border-brand-border flex items-center justify-center mb-5 text-primary">
                    {idx === 0 ? <Users size={22} className="text-accent" /> : idx === 1 ? <GraduationCap size={22} className="text-primary" /> : <BookOpen size={22} className="text-accent" />}
                  </div>
                  <h3 className="font-serif font-bold text-primary text-xl mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-6 font-sans">
                    {srv.desc}
                  </p>
                </div>
                <div className="mt-auto">
                  <Button
                    variant="primary"
                    size="md"
                    href={srv.link}
                    className="w-full"
                  >
                    {srv.btnText}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-20 bg-brand-light/40 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-3">
              Parent Feedback &amp; Case Experiences
            </h2>
            <p className="text-brand-muted text-base sm:text-lg">
              Read how parents have experienced measurable developmental progress and inclusion in classrooms.
            </p>
          </div>

          <TestimonialCarousel />

          <div className="text-center mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="outline"
              size="md"
              href="/testimonials"
            >
              Read More Reviews
            </Button>
            <Button
              variant="ghost"
              size="md"
              href="/leave-review"
              icon={<Star size={16} className="text-accent fill-accent" />}
            >
              Leave a Review
            </Button>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-14 sm:py-16 bg-primary text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Book Your Consultation Today – ₹99
          </h2>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
            Take the first step towards understanding your child's needs. Let's plan their inclusive pathway together.
          </p>
          <div className="pt-2">
            <Button
              variant="white"
              size="lg"
              href="/book"
              icon={<PhoneCall size={18} className="text-primary" />}
              className="px-8 py-3.5 font-bold"
            >
              Book Consultation Now
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 bg-white" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
                  Get In Touch
                </h2>
                <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                  Have questions about special education tutors, shadow teacher pricing, or registrations? Send a query and our team will get back to you within 24 hours.
                </p>
                <div className="space-y-2 pt-1 text-xs text-brand-muted">
                  <p className="flex items-center gap-2">
                    <span className="text-accent font-bold">✓</span> Direct Founder Mentorship &amp; Case Review
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent font-bold">✓</span> Quick 24-48hr Matching Turnaround
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent font-bold">✓</span> Active in Delhi NCR, Mumbai, Ahmedabad, Hyderabad, Bangalore &amp; Pune
                  </p>
                </div>
              </div>

              {/* Email Support Card */}
              <a
                href="mailto:theshadowbridgesupport@gmail.com"
                className="block bg-brand-light/30 border border-brand-border rounded-xl p-5 hover:border-primary/40 transition-colors group cursor-pointer"
                title="Send email to The Shadow Bridge Support"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white text-primary flex items-center justify-center border border-brand-border shrink-0">
                    <Send size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-dark text-sm group-hover:text-primary transition-colors">Email Support</h3>
                    <p className="text-brand-muted text-xs font-medium break-all mt-0.5">
                      theshadowbridgesupport@gmail.com
                    </p>
                  </div>
                </div>
              </a>
            </div>

            {/* Quick Query Form Column */}
            <div className="lg:col-span-7 bg-white border border-brand-border p-6 sm:p-7 rounded-xl shadow-2xs">
              <h3 className="font-serif font-bold text-primary text-xl mb-5">Send Us a Message</h3>
              
              {formSubmitted ? (
                <div
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center space-y-3"
                >
                  <CheckCircle2 className="mx-auto text-emerald-600" size={36} />
                  <h4 className="font-bold text-base">Thank You</h4>
                  <p className="text-xs sm:text-sm">Your message was sent successfully. Our support desk will call you back shortly.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-primary font-semibold text-xs underline hover:text-accent pt-1"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="name" className="text-xs font-semibold text-brand-dark">Full name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        aria-label="Your Name"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Meera Sharma"
                        className="p-2.5 border border-brand-border bg-white rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary text-brand-dark"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="phone" className="text-xs font-semibold text-brand-dark">Phone number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        aria-label="Phone Number"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 9876543210"
                        className="p-2.5 border border-brand-border bg-white rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary text-brand-dark"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="email" className="text-xs font-semibold text-brand-dark">Email address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        aria-label="Email Address"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. meera@gmail.com"
                        className="p-2.5 border border-brand-border bg-white rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary text-brand-dark"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="city" className="text-xs font-semibold text-brand-dark">Preferred city</label>
                      <select
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        className="p-2.5 border border-brand-border bg-white rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary text-brand-dark"
                      >
                        <option value="">Select City</option>
                        {CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="message" className="text-xs font-semibold text-brand-dark">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please describe your child's age, grade, and support requirements..."
                      className="p-2.5 border border-brand-border bg-white rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary text-brand-dark"
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={loading}
                    className="w-full py-3"
                    icon={<Send size={15} />}
                    iconPosition="right"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-brand-light/30 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-primary mb-4 flex items-center justify-center gap-2">
              <HelpCircle className="text-secondary" /> Frequently Asked Questions
            </h2>
            <p className="text-brand-muted text-base sm:text-lg">
              Here are answers to some of the common inquiries we receive from parents.
            </p>
          </div>

          <FaqAccordion />

          <div className="text-center mt-12 text-sm text-brand-muted">
            Have more questions? <Link href="/faqs" className="text-primary font-bold hover:underline">Read the full FAQ directory</Link> or <Link href="/contact" className="text-primary font-bold hover:underline">Contact Support</Link>.
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
