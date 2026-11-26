'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, Heart, BookOpen, Users, 
  ArrowRight, ShieldCheck, Star, Calendar, Smile, Award, ClipboardCheck
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/schema';
import { PRICING } from '@/lib/pricing';

export default function ForTutors() {
  const benefits = [
    {
      title: "Flexible Teaching Opportunities",
      desc: "Select matching client locations, hours, and days that align perfectly with your teaching availability and schedule."
    },
    {
      title: "Make a Real Impact",
      desc: "Provide custom-tailored academic coaching to help students with learning challenges achieve high-growth classroom outcomes."
    },
    {
      title: "Professional Guidance & Support",
      desc: "Receive customized teaching manuals, lesson plan resources, and behavioral tips from special education supervisors."
    },
    {
      title: "Grow Your Career",
      desc: "Upskill through our certified inclusive pedagogy workshops and add specialized remedial teaching to your resume."
    },
    {
      title: "Safe & Transparent Platform",
      desc: "Enjoy regular and verified payment schedules, standard placement agreements, and pre-vetted local parent locations."
    }
  ];

  const subjects = [
    "Remedial Academic Support: Reading, phonics, basic mathematical reasoning, and writing adaptation.",
    "Mainstream Subjects: Mathematics, Science, English, and Social Studies across CBSE, ICSE, and IB curriculums.",
    "Exam Preparation: Test-taking strategies, speed writing, study organization, and time management coaching.",
    "Executive Function: Assisting kids with organization, notebook preservation, and schedule tracking."
  ];

  const guidelines = [
    "Maintain high levels of patience, child-centric pacing, and active encouragement.",
    "Conduct weekly assessment logs to highlight learning bottlenecks and achievements.",
    "Ensure consistent, scheduled sessions to build routine predictability for students.",
    "Involve parent feedback constructively in alignment with school homework."
  ];

  const serviceSchema = buildServiceSchema({
    name: 'Special Education Home Tutoring Program',
    serviceType: 'Special Education Home Tutoring',
    description: '1-on-1 multisensory Special Education and Remedial Home Tutors for Dyslexia, Dysgraphia, Dyscalculia, ADHD, and Autism across 6 Indian cities.',
    path: '/tutors',
    priceInr: PRICING.PLACEMENT.TUTOR,
    priceNote: '₹99 consultation + ₹3,000 one-time tutor placement fee',
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Home Tutors', path: '/tutors' },
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden bg-[#F7F5FC] border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-md text-xs font-semibold mb-4">
            <span>Join Our Tutor Community</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-primary leading-tight max-w-4xl mx-auto">
            Special Education &amp; Remedial Tutoring Network
          </h1>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto mt-4 font-sans">
            Become a verified Home Tutor. Connect with families looking for targeted, empathetic, and custom academic coaching.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="py-16 bg-white flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content Area (8 Columns) */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Teaching Career Description */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
                  Home Tutoring Placements
                </h2>
                <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                  Home Tutors at The Shadow Bridge go beyond conventional memorization techniques. We focus on building learning autonomy, structured understanding, and core subject confidence for students, particularly those who find fast-paced classroom settings overwhelming. We provide our tutors with direct placement opportunities and support frameworks to make every session impactful.
                </p>
              </div>

              {/* Subjects & Focus Areas */}
              <div className="bg-[#F7F5FC] border border-brand-border rounded-xl p-8 space-y-6">
                <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
                  <BookOpen className="text-primary" size={22} />
                  <span>Subjects &amp; Support Areas</span>
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {subjects.map((sub, idx) => {
                    const [title, desc] = sub.split(': ');
                    return (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <strong className="text-brand-dark text-sm sm:text-base">{title}:</strong>
                          <span className="text-brand-muted text-sm sm:text-base pl-1">{desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tutoring Guidelines */}
              <div className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-primary">
                  Our Code of Tutoring Conduct
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {guidelines.map((guide, idx) => (
                    <div key={idx} className="bg-white border border-brand-border p-6 rounded-xl flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow">
                      <ClipboardCheck className="text-primary mt-0.5 flex-shrink-0" size={20} />
                      <p className="text-brand-dark text-sm font-semibold leading-relaxed">{guide}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sidebar (4 Columns) */}
            <div className="lg:col-span-4">
              <div className="bg-[#F7F5FC] border border-brand-border rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary">
                    Why Register With Us
                  </h3>
                  <p className="text-brand-muted text-xs mt-1">Remedial teaching opportunities and verified families.</p>
                </div>

                <div className="space-y-6">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="space-y-1.5 border-b border-brand-border/60 last:border-b-0 pb-4 last:pb-0">
                      <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        <span>{benefit.title}</span>
                      </div>
                      <p className="text-brand-muted text-xs sm:text-sm leading-relaxed pl-3.5">
                        {benefit.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="py-12 bg-white border-t border-brand-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-md">
              Parent &amp; Educator Guides
            </span>
            <h2 className="font-serif text-2xl font-bold text-primary">
              Learn More About Special Needs Tutoring
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Link
              href="/resources/home-tutor-vs-shadow-teacher"
              className="p-5 rounded-xl bg-white border border-brand-border hover:border-primary/40 hover:shadow-md transition-all space-y-2 group"
            >
              <h3 className="font-serif text-base font-bold text-primary group-hover:text-primary transition-colors">
                Home Tutor vs Shadow Teacher
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Determine whether your child needs home academic reinforcement or in-school behavioral assistance.
              </p>
              <div className="pt-2 text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Guide <ArrowRight size={13} />
              </div>
            </Link>

            <Link
              href="/resources/professional-vetting-process"
              className="p-5 rounded-xl bg-white border border-brand-border hover:border-primary/40 hover:shadow-md transition-all space-y-2 group"
            >
              <h3 className="font-serif text-base font-bold text-primary group-hover:text-primary transition-colors">
                Educator Qualifications &amp; Vetting
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Learn how qualifications, certifications, and experience are verified during intake review.
              </p>
              <div className="pt-2 text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Guide <ArrowRight size={13} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Large CTA Section */}
      <section className="py-16 bg-[#F7F5FC] text-center border-t border-brand-border">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Ready to Apply as a Home Tutor?
          </h2>
          <p className="text-brand-muted text-base max-w-xl mx-auto leading-relaxed">
            Apply as a home tutor today. Standardized schedules, supportive mentorship, and premium placement rates are waiting for you.
          </p>
          <div className="pt-2">
            <Link
              href="/register/tutor"
              className="px-8 py-3.5 bg-primary hover:bg-primary/95 text-white font-bold text-base rounded-xl inline-flex items-center gap-2 transition-all shadow-sm"
            >
              Register as a Tutor
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
