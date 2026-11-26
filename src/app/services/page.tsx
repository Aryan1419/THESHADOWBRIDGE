'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, GraduationCap, BookOpen, Compass, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/schema';
import { PRICING } from '@/lib/pricing';

export default function Services() {
  const serviceDetails = [
    {
      id: "shadows",
      icon: <Users size={32} className="text-accent" />,
      title: "Special Needs Shadow Teacher",
      subtitle: "Full-Time or Part-Time Classroom Assistance",
      description: "Our Shadow Teachers attend school with your child to support their learning environment. They assist with academic focus, manage behavioral tantrums, facilitate school peer interactions, and act as a professional bridge between teachers, parents, and therapists.",
      features: [
        "ADHD, Autism Spectrum (ASD) & Down Syndrome support",
        "Sensory and behavioral regulation inside the classroom",
        "Social integration coaching for peer groups",
        "Custom school curriculum adaptations",
        "Weekly progress charts and supervisor assessments"
      ],
      ctaLink: "/register/parent",
      ctaText: "Find a Shadow Teacher"
    },
    {
      id: "aba-online",
      icon: <BookOpen size={32} className="text-primary" />,
      title: "ABA Online Therapy (PAN India)",
      subtitle: "Live 1-on-1 ABA Therapy Sessions Across All States of India",
      description: "Connect with certified Applied Behavior Analysis (ABA) experts online from anywhere in India. Our telehealth ABA program provides data-driven behavior plans, functional communication training, task focus, and real-time therapist guidance directly in your home.",
      features: [
        "Available All Over India (PAN India) via live 1-on-1 video calls",
        "Customized Individualized ABA Behavior & Skill Acquisition Plans",
        "Functional Communication & Verbal Behavior Training",
        "Task focus, sensory regulation & meltdown reduction strategies",
        "Regular data tracking and monthly formal progress evaluation reports"
      ],
      ctaLink: "/therapies/aba-online-therapy",
      ctaText: "Explore ABA Online Therapy"
    },
    {
      id: "parent-training",
      icon: <Users size={32} className="text-secondary" />,
      title: "Online Parent Training (PAN India)",
      subtitle: "1-on-1 Parent Coaching & ABA Strategy Training (PAN India)",
      description: "Empowering parents across India with practical behavioral management tools, ABA techniques, routine building, and positive reinforcement strategies to support their child with Autism, ADHD, or speech/learning delays at home.",
      features: [
        "100% Online 1-on-1 sessions available anywhere in India",
        "Step-by-step behavior management & meltdown strategies",
        "Daily home routine design & visual schedule implementation",
        "Positive reinforcement & task compliance tools",
        "Direct guidance from senior behavior analysts & special educators"
      ],
      ctaLink: "/therapies/online-parent-training",
      ctaText: "Explore Parent Training"
    },
    {
      id: "tutors",
      icon: <GraduationCap size={32} className="text-secondary" />,
      title: "Inclusive Home Tutoring",
      subtitle: "Tailored Academic Guidance at Home",
      description: "For children who face challenges in standard classroom pacing or have learning disabilities (e.g., Dyslexia, Dysgraphia, Dyscalculia), our specialized Home Tutors provide custom lessons in the comfort of your home.",
      features: [
        "Multisensory teaching methods tailored to learning styles",
        "Remedial reading, writing, and mathematics focus",
        "Patience-driven academic scaffolding and test prep",
        "Flexible hourly plans (1-2 hours per session)",
        "Frequent updates and cooperation with school counselors"
      ],
      ctaLink: "/register/parent",
      ctaText: "Find a Home Tutor"
    },
    {
      id: "behavioral",
      icon: <BookOpen size={32} className="text-primary" />,
      title: "Behavioral & Learning Assessment",
      subtitle: "Professional Consultations and Custom Support Plans",
      description: "We don't match educators blindly. We begin with a complete child behavior analysis, mapping cognitive abilities, classroom challenges, and social skills to draft a structured, child-centered development plan.",
      features: [
        "Pre-shadow consultation session (₹99)",
        "Goal setting (social, behavioral, and academic checklists)",
        "On-site school evaluation (with school permission)",
        "Personalized training for assigned educators",
        "Founder-led clinical supervision review calls"
      ],
      ctaLink: "/book",
      ctaText: "Book Assessment Plan"
    }
  ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);

  const shadowServiceSchema = buildServiceSchema({
    name: 'Special Needs Shadow Teacher Placement',
    serviceType: 'Shadow Teacher Support',
    description: 'Verified full-time and part-time classroom Shadow Teachers supporting children with Autism, ADHD, Down Syndrome, and learning differences.',
    path: '/services',
    priceInr: PRICING.PLACEMENT.SHADOW,
    priceNote: '₹99 consultation + ₹5,000 one-time placement fee',
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shadowServiceSchema) }}
      />

      {/* Header Banner */}
      <section className="pt-32 pb-16 bg-brand-light/30 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-primary border border-brand-border rounded-lg text-xs font-semibold mb-3">
            <span>Specialized Educational Roles</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Supportive Services
          </h1>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto">
            Providing qualified classroom shadow teachers and empathetic home tutors to support special education and inclusive learning challenges.
          </p>
        </div>
      </section>

      {/* Detail Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {serviceDetails.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-6 sm:p-10 rounded-2xl border border-brand-border bg-brand-light/20 ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Visual Block */}
                <div className="w-full lg:w-1/2 bg-white border border-brand-border rounded-xl p-6 sm:p-8 shadow-2xs flex flex-col justify-between">
                  <div className="w-10 h-10 bg-brand-light rounded-lg border border-brand-border flex items-center justify-center text-primary mb-5">
                    {service.icon}
                  </div>
                  <h2 className="font-serif font-bold text-primary text-xl mb-1">{service.title}</h2>
                  <p className="text-accent font-semibold text-xs mb-3">{service.subtitle}</p>
                  <p className="text-brand-muted text-sm leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>
                  <Link
                    href={service.ctaLink}
                    className="bg-primary hover:bg-primary/90 text-white w-fit px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 shadow-2xs"
                  >
                    <span>{service.ctaText}</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>

                {/* Features Block */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <h3 className="font-serif font-bold text-primary text-lg">What this service includes:</h3>
                  <ul className="space-y-3.5">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" />
                        <span className="text-brand-dark text-sm font-medium leading-snug">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="p-4 bg-white border border-brand-border rounded-lg mt-4">
                    <p className="text-xs text-brand-muted leading-relaxed">
                      *Note: All matches are preceded by our Lead Mentor consultation assessment to formulate an optimal, customized goal plan.
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing / Plan consultation Hook */}
      <section className="py-14 sm:py-16 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="font-serif text-3xl font-bold">Consultation &amp; Matching Process</h2>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            We operate with transparency. The initial assessment call is ₹99. Following the consultation, one-time placement fees are clearly structured (₹5,000 for shadow teachers, ₹3,000 for home tutors, ₹2,000 for therapies), with monthly educator compensation agreed upon directly.
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              className="px-6 py-3 bg-white text-primary hover:bg-brand-light font-bold text-sm rounded-xl inline-block transition-colors shadow-2xs"
            >
              Book ₹99 Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
