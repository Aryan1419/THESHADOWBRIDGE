'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, Check, ArrowRight, MapPin, PhoneCall, ShieldCheck, HeartHandshake, Globe, Laptop,
  Activity, MessageSquare, Brain, GraduationCap, Smile, Dumbbell, Puzzle, HeartPulse, Users,
  Home, Target, TrendingUp
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const THERAPY_TYPES = [
  {
    slug: 'aba-online-therapy',
    name: 'ABA Online Therapy',
    icon: Laptop,
    shortDesc: 'Live 1-on-1 ABA therapy sessions conducted online for children & parents across India. Data-driven behavior plan & guidance.',
    color: 'from-purple-500/10 to-indigo-500/10 border-purple-200 text-purple-900',
    badge: 'PAN INDIA (ONLINE)',
    isPanIndia: true,
    isOnline: true
  },
  {
    slug: 'online-parent-training',
    name: 'Online Parent Training',
    icon: Users,
    shortDesc: 'Empowering parents nationwide with practical ABA tools, routine design, meltdown management, and positive behavior strategies.',
    color: 'from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-900',
    badge: 'PAN INDIA (ONLINE)',
    isPanIndia: true,
    isOnline: true
  },
  {
    slug: 'aba-therapy',
    name: 'ABA Therapy (In-Home)',
    icon: Brain,
    shortDesc: 'Applied Behavior Analysis focusing on communication, social skills, play, and positive behavior management.',
    color: 'from-purple-500/10 to-indigo-500/10 border-purple-200 text-purple-900',
    badge: 'Delhi NCR'
  },
  {
    slug: 'speech-therapy',
    name: 'Speech Therapy',
    icon: MessageSquare,
    shortDesc: 'Enhancing articulation, language expression, comprehension, stuttering support, and functional communication.',
    color: 'from-blue-500/10 to-cyan-500/10 border-blue-200 text-blue-900',
    badge: 'In Demand'
  },
  {
    slug: 'occupational-therapy',
    name: 'Occupational Therapy',
    icon: Activity,
    shortDesc: 'Improving fine & gross motor skills, sensory processing, handwriting, body coordination, and daily independence.',
    color: 'from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-900',
    badge: 'Core Therapy'
  },
  {
    slug: 'special-education',
    name: 'Special Education',
    icon: GraduationCap,
    shortDesc: 'Customized individualized learning plans (IEP), academic adaptation, reading, writing, and math support.',
    color: 'from-amber-500/10 to-orange-500/10 border-amber-200 text-amber-900',
    badge: 'Academic'
  },
  {
    slug: 'behavior-therapy',
    name: 'Behavior Therapy',
    icon: Puzzle,
    shortDesc: 'Addressing tantrums, aggression, emotional regulation, anxiety, and reinforcing positive behavioral habits.',
    color: 'from-rose-500/10 to-pink-500/10 border-rose-200 text-rose-900',
    badge: 'Behavioral'
  },
  {
    slug: 'physical-therapy',
    name: 'Physical Therapy',
    icon: Dumbbell,
    shortDesc: 'Developing muscle strength, posture, balance, gait training, and physical mobility for growing children.',
    color: 'from-sky-500/10 to-blue-500/10 border-sky-200 text-sky-900',
    badge: 'Physical'
  },
  {
    slug: 'play-therapy',
    name: 'Play Therapy',
    icon: Smile,
    shortDesc: 'Therapeutic play interventions promoting emotional expression, social bonding, self-esteem, and cognitive growth.',
    color: 'from-yellow-500/10 to-amber-500/10 border-yellow-200 text-yellow-900',
    badge: 'Child-Centered'
  },
  {
    slug: 'counseling-psychological-support',
    name: 'Counseling & Psychological Support',
    icon: HeartPulse,
    shortDesc: 'Clinical psychological guidance, emotional support, stress management, and parent counseling.',
    color: 'from-violet-500/10 to-purple-500/10 border-violet-200 text-violet-900',
    badge: 'Clinical'
  }
];

export default function TherapiesLandingPage() {
  return (
    <div className="min-h-screen bg-brand-light/30 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-12 bg-gradient-to-b from-white via-purple-50/40 to-white border-b border-brand-border/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-950 text-xs font-extrabold tracking-wider">
                <Sparkles size={13} className="text-secondary" />
                <span>Pediatric Therapies &amp; Behavioral Care</span>
                <span className="px-2 py-0.5 rounded-full bg-secondary text-white text-xs font-black uppercase">PAN INDIA &amp; DELHI NCR</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-primary leading-tight tracking-tight">
                Pediatric Therapies &amp; Online ABA Parent Training
              </h1>

              <p className="text-base sm:text-lg text-purple-950 font-extrabold leading-snug">
                All Therapies • Expert Care • Home Sessions (Delhi NCR) &amp; Online Services (PAN INDIA)
              </p>

              <p className="text-xs sm:text-sm text-brand-dark/80 font-medium leading-relaxed max-w-2xl">
                We connect certified pediatric therapists directly to your family. Enjoy 1-on-1 In-Home Therapy across Delhi NCR or access live <strong>ABA Online Therapy &amp; Online Parent Training anywhere across India (PAN India)</strong>.
              </p>

              {/* 4 Feature Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'In-Home Therapy (Delhi NCR)',
                  'ABA Online Therapy (PAN India)',
                  'Online Parent Training (PAN India)',
                  'Certified & Experienced Experts'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs font-bold text-primary">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/book?service=therapy"
                  className="btn-gradient inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <PhoneCall size={18} />
                  <span>Book a Consultation (₹99)</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="#services-grid"
                  className="px-6 py-3.5 rounded-2xl font-bold text-xs border border-brand-border bg-white text-primary hover:bg-brand-light flex items-center justify-center gap-2"
                >
                  Explore All 10 Services
                </a>
              </div>
            </div>

            {/* Right Card / Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-sm border border-brand-border bg-white p-6 space-y-4 text-left">
                <div className="flex items-center gap-3 border-b border-brand-border/60 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-light text-primary border border-brand-border flex items-center justify-center shrink-0">
                    <Globe size={20} className="text-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider">Comprehensive Therapy Care</span>
                    <h2 className="font-serif text-lg font-bold text-primary">PAN India &amp; Delhi NCR</h2>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-brand-dark/80 leading-relaxed font-normal">
                  <p>• <strong>Online Services (PAN India):</strong> ABA Online Therapy &amp; 1-on-1 Online Parent Training available to families across all states in India.</p>
                  <p>• <strong>In-Home Convenience (Delhi NCR):</strong> Doorstep visits by certified Speech, OT, ABA, &amp; Special Educators across Delhi NCR.</p>
                  <p>• <strong>Customized Progress Reviews:</strong> Structured assessment charts and monthly evaluation reports shared directly with parents.</p>
                </div>

                <div className="p-3 bg-brand-light rounded-xl text-center text-xs font-medium text-primary border border-brand-border">
                  Online Services Available All Over India • In-Home Visits Across Delhi NCR
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Regional Location Banner */}
      <section className="bg-primary text-white py-3.5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center flex flex-col sm:flex-row items-center justify-center gap-2.5 text-xs font-medium">
          <Globe size={15} className="text-accent shrink-0" />
          <span><strong>PAN India:</strong> ABA Online Therapy &amp; Online Parent Training available nationwide &nbsp;|&nbsp; <strong>In-Home:</strong> Delhi NCR (Delhi, Noida, Gurugram, Ghaziabad, Faridabad)</span>
        </div>
      </section>

      {/* Our Therapy Services Grid (8 Types) */}
      <section id="services-grid" className="py-16 sm:py-20 bg-brand-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-brand-light px-3 py-1 rounded-lg border border-brand-border">
              Specialized Care Categories
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
              Our 8 Therapy Services
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted">
              Select any therapy service below to view detailed coverage, targets, and FAQs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {THERAPY_TYPES.map((t) => {
              const IconComp = t.icon;
              return (
                <div 
                  key={t.slug}
                  className="bg-white border border-brand-border rounded-xl p-6 shadow-2xs hover:border-primary/40 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-brand-light text-primary border border-brand-border flex items-center justify-center shadow-2xs">
                        <IconComp size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-brand-light text-primary text-2xs font-semibold border border-brand-border">
                        {t.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-bold text-primary">
                        {t.name}
                      </h3>
                      <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                        {t.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-brand-border/40 mt-5 flex items-center justify-between">
                    <Link
                      href={`/therapies/${t.slug}`}
                      className="text-xs font-semibold text-primary hover:text-accent flex items-center gap-1 transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight size={13} />
                    </Link>
                    <Link
                      href={`/book?service=therapy&type=${t.slug}`}
                      className="px-3 py-1.5 bg-primary text-white rounded-lg font-semibold text-xs hover:bg-primary/90 transition-colors"
                    >
                      Book ₹99
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Home Therapy */}
      <section className="py-14 bg-white border-t border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-brand-light/30 border border-brand-border p-6 rounded-xl space-y-2">
              <div className="w-9 h-9 rounded-lg bg-brand-light text-primary border border-brand-border flex items-center justify-center mb-2">
                <Home size={18} className="text-primary" />
              </div>
              <h3 className="font-serif text-base font-bold text-primary">In-Home Comfort</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Children learn best where they feel safest. Home sessions eliminate travel fatigue and allow therapy in natural daily routines.
              </p>
            </div>

            <div className="bg-brand-light/30 border border-brand-border p-6 rounded-xl space-y-2">
              <div className="w-9 h-9 rounded-lg bg-brand-light text-primary border border-brand-border flex items-center justify-center mb-2">
                <Target size={18} className="text-accent" />
              </div>
              <h3 className="font-serif text-base font-bold text-primary">1-on-1 Dedicated Focus</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                100% undivided attention from certified therapists without classroom distractions or waiting room delays.
              </p>
            </div>

            <div className="bg-brand-light/30 border border-brand-border p-6 rounded-xl space-y-2">
              <div className="w-9 h-9 rounded-lg bg-brand-light text-primary border border-brand-border flex items-center justify-center mb-2">
                <TrendingUp size={18} className="text-primary" />
              </div>
              <h3 className="font-serif text-base font-bold text-primary">Transparent Parent Involvement</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Parents observe sessions directly, learn strategy reinforcement, and receive monthly documented progress metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Therapy Guides & Educational Resources */}
      <section className="py-12 bg-purple-50/40 border-t border-brand-border/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full border border-pink-200">
              Clinical &amp; Parent Resources
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
              Learn More About Therapy Approaches &amp; Parent Training
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm">
              Read comprehensive clinical breakdowns on autism interventions and home coaching strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <Link
              href="/resources/aba-therapy-for-autism"
              className="p-5 rounded-2xl bg-white border border-brand-border hover:border-primary/40 hover:shadow-md transition-all space-y-2 group"
            >
              <h3 className="font-serif text-base font-bold text-primary group-hover:text-secondary transition-colors">
                What is ABA Therapy, and How Does It Help Autism?
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Understand how structured positive reinforcement develops functional communication and daily independence.
              </p>
              <div className="pt-2 text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Guide <ArrowRight size={13} />
              </div>
            </Link>

            <Link
              href="/resources/online-parent-training-explained"
              className="p-5 rounded-2xl bg-white border border-brand-border hover:border-primary/40 hover:shadow-md transition-all space-y-2 group"
            >
              <h3 className="font-serif text-base font-bold text-primary group-hover:text-secondary transition-colors">
                What is Online Parent Training, and Who Is It For?
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Discover how virtual coaching equips parents with meltdown strategies, visual routines, and home therapy reinforcement.
              </p>
              <div className="pt-2 text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Guide <ArrowRight size={13} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
