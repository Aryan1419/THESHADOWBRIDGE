'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildBreadcrumbSchema, FOUNDER_PERSON_SCHEMA } from '@/lib/schema';
import { 
  Heart, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Quote, 
  ShieldCheck, 
  Users, 
  GraduationCap
} from 'lucide-react';

const timelineSteps = [
  {
    stepNumber: "01",
    title: "Where It Began",
    tagline: "Observing Classroom Challenges",
    description: "Working with children in classrooms made me realize that many families struggled to find trained, dependable Shadow Teachers they could truly trust.",
    borderColor: "border-brand-border",
    badgeBg: "bg-brand-light text-primary border-brand-border",
  },
  {
    stepNumber: "02",
    title: "The Isolation Families Faced",
    tagline: "Overcoming Uncertainty",
    description: "Parents often felt overwhelmed trying to coordinate between teachers, schools, and therapists, while passionate educators lacked structured training.",
    borderColor: "border-brand-border",
    badgeBg: "bg-brand-light text-primary border-brand-border",
  },
  {
    stepNumber: "03",
    title: "Building The Shadow Bridge",
    tagline: "Clinical Supervision & Trust",
    description: "I created The Shadow Bridge to connect families with verified educators through a transparent, professional, and child-centered placement model.",
    borderColor: "border-brand-border",
    badgeBg: "bg-brand-light text-primary border-brand-border",
  },
  {
    stepNumber: "04",
    title: "Classroom Inclusion Across India",
    tagline: "Confidence in Learning",
    description: "Every child deserves the precise support required to participate in classrooms, build peer connections, and develop long-term learning autonomy.",
    borderColor: "border-brand-border",
    badgeBg: "bg-brand-light text-primary border-brand-border",
  }
];

export default function FounderStoryPage() {
  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: FOUNDER_PERSON_SCHEMA,
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Founder Story', path: '/founder-story' },
  ]);

  return (
    <main className="min-h-screen bg-brand-light flex flex-col font-sans text-brand-dark overflow-hidden">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero Banner */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div 
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-brand-light text-primary font-semibold text-xs border border-brand-border"
          >
            Founder's Journey • Pratibha Mishra
          </div>

          <h1 
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-primary leading-tight"
          >
            Why I Started <br />
            <span>The Shadow Bridge</span>
          </h1>

          <p 
            className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            A personal mission born out of classroom observations, family struggles, and a deep dedication to inclusive education.
          </p>
        </div>

        {/* Founder Bio Card */}
        <div 
          className="mt-12 max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-brand-border shadow-xs flex flex-col md:flex-row items-center gap-8 relative"
        >
          {/* Founder Image */}
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-xl overflow-hidden shrink-0 border border-brand-border">
            <Image
              src="/images/founder_pratibha.jpg"
              alt="Pratibha Mishra - Founder of The Shadow Bridge"
              width={192}
              height={192}
              className="w-full h-full object-cover object-top"
              priority
            />
          </div>

          {/* Quote & Bio Details */}
          <div className="space-y-4 text-center md:text-left flex-grow">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light text-primary rounded-lg text-xs font-semibold border border-brand-border">
              <Quote size={13} className="text-accent" />
              <span>Founder's Perspective</span>
            </div>

            <p className="font-serif text-lg sm:text-xl text-primary font-bold italic leading-snug">
              "No child should ever feel invisible or left behind in a classroom simply because they learn differently."
            </p>

            <div>
              <h2 className="font-serif text-lg font-bold text-primary">Pratibha Mishra</h2>
              <p className="text-xs text-brand-muted font-normal mt-0.5">Founder &amp; Lead Educational Mentor • The Shadow Bridge</p>
            </div>

            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-brand-dark">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-light text-primary border border-brand-border font-medium">
                <ShieldCheck size={14} className="text-accent" /> Verified Selection
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-light text-primary border border-brand-border font-medium">
                <Users size={14} className="text-primary" /> 1000+ Consultations
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-light text-primary border border-brand-border font-medium">
                <GraduationCap size={14} className="text-accent" /> 11+ Years Experience
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full relative">
        <div className="text-center mb-14 space-y-2">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">Founding Milestones</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">The Journey Behind Our Mission</h2>
          <p className="text-xs sm:text-sm text-brand-muted max-w-lg mx-auto">Key observations that shaped our child-centered placement framework.</p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Central Vertical Connecting Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-brand-border" />

          {/* Left Vertical Line (Mobile) */}
          <div className="block md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-brand-border" />

          <div className="space-y-10 sm:space-y-12">
            {timelineSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.stepNumber}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Icon Node Center */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-lg bg-primary text-white border-2 border-white shadow-xs flex items-center justify-center z-20 text-xs font-bold tabular-nums">
                    {step.stepNumber}
                  </div>

                  {/* Card Container */}
                  <div className="w-full md:w-1/2 pl-14 md:pl-0 md:px-8">
                    <div className="bg-white rounded-xl p-6 sm:p-7 border border-brand-border shadow-2xs hover:border-primary/40 transition-colors">
                      {/* Header Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold border bg-brand-light text-primary border-brand-border">
                          Step {step.stepNumber}
                        </span>
                        <span className="text-xs text-brand-muted font-medium">{step.tagline}</span>
                      </div>

                      {/* Step Title */}
                      <h3 className="font-serif text-xl font-bold text-primary mb-2">
                        {step.title}
                      </h3>

                      {/* Step Description */}
                      <p className="text-brand-dark text-sm sm:text-base leading-relaxed font-normal bg-brand-light/40 p-4 rounded-lg border border-brand-border/60">
                        "{step.description}"
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision Summary Card */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div 
          className="bg-primary text-white rounded-2xl p-8 sm:p-12 shadow-sm text-center space-y-5"
        >
          <div className="w-12 h-12 bg-white/10 text-white rounded-xl flex items-center justify-center mx-auto border border-white/20">
            <Heart size={24} className="text-accent" />
          </div>

          <div className="space-y-2.5 max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Every Child Deserves to Thrive Confidently
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              We bridge the gap between classroom challenges and personalized learning success through structured IEPs, background-verified educators, and continuous clinical oversight.
            </p>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row gap-3.5 justify-center">
            <Link
              href="/register/parent"
              className="px-6 py-3 bg-white text-primary hover:bg-brand-light rounded-xl font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Book Parent Consultation (₹99)</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/shadow-teachers"
              className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/20 rounded-xl font-medium text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Shadow Teacher Services</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
