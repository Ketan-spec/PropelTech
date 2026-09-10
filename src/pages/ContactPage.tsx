import React, { useState } from 'react';
import { Page, B2BInquiryForm } from '../types';
import { PageHero } from '../components/PageHero';
import { Button } from '../components/Button';
import { 
  Send, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: Page) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<B2BInquiryForm>({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: '',
    solutionInterest: [],
    requirement: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const solutionOptions = [
    'AMR & AGV Systems',
    'Automation & Integration',
    'Aerial & UAV Systems',
    'Industrial Rubber & Polymer Solutions',
    'Custom Engineering'
  ];

  const industryOptions = [
    'Automotive & EV Manufacturing',
    'Warehousing & Intralogistics',
    'Manufacturing & Heavy Engineering',
    'Defense & Surveillance',
    'Pharmaceuticals & Medical Devices',
    'Other Industrial Sector'
  ];

  const handleCheckboxToggle = (solution: string) => {
    setFormData((prev) => {
      const exists = prev.solutionInterest.includes(solution);
      return {
        ...prev,
        solutionInterest: exists
          ? prev.solutionInterest.filter((s) => s !== solution)
          : [...prev.solutionInterest, solution]
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.company || !formData.requirement) {
      setErrorMsg('Please complete all required fields (Name, Company, Email, and Requirement).');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    // Simulate reliable engineering intake processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="TALK TO AN ENGINEER"
        title="Have an Industrial"
        highlightedTitle="Challenge?"
        description="Let's engineer the solution. Connect directly with our mechatronic and industrial automation engineers to evaluate application feasibility."
        coordinates="INTAKE // DIRECT TECHNICAL ROUTING"
      />

      {/* 2. MAIN B2B INQUIRY FORM & INFO SECTION */}
      <section className="py-16 md:py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
              
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Engineering Inquiry Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed font-light">
                    Thank you, <strong>{formData.name}</strong>. Your technical requirement for <strong>{formData.company}</strong> has been logged in our application queue. An engineer will review your specifications.
                  </p>

                  <div className="pt-6">
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          industry: '',
                          solutionInterest: [],
                          requirement: ''
                        });
                      }}
                    >
                      Submit Another Technical Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                        DIRECT INTAKE FORM
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
                      Technical Requirement Submission
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Fields marked with <span className="text-amber-600">*</span> are required for engineering evaluation.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3.5 bg-red-50 border border-red-200 flex items-center gap-2 text-xs text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Name & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-1.5">
                        Full Name <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g. Dr. Marcus Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 bg-[#F9F9F7] text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-1.5">
                        Company / Organization <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        placeholder="e.g. Apex Dynamics Corp"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 bg-[#F9F9F7] text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-sans"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-1.5">
                        Work Email <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="marcus@apexdynamics.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 bg-[#F9F9F7] text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 bg-[#F9F9F7] text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-sans"
                      />
                    </div>
                  </div>

                  {/* Industry Selector */}
                  <div>
                    <label htmlFor="contact-industry" className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-1.5">
                      Industry Sector
                    </label>
                    <select
                      id="contact-industry"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 bg-[#F9F9F7] text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-sans"
                    >
                      <option value="">Select an industrial sector...</option>
                      {industryOptions.map((ind, idx) => (
                        <option key={idx} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  {/* Solution Interest Checkboxes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-2">
                      Solution Interests (Select all that apply)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {solutionOptions.map((sol, idx) => {
                        const isChecked = formData.solutionInterest.includes(sol);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleCheckboxToggle(sol)}
                            className={`px-3.5 py-2.5 border text-left text-xs font-medium transition-colors flex items-center justify-between ${
                              isChecked
                                ? 'bg-amber-50 border-amber-600 text-amber-900 font-bold'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span>{sol}</span>
                            <span className={`w-4 h-4 border flex items-center justify-center text-[10px] ${
                              isChecked ? 'bg-amber-600 text-white border-amber-600' : 'border-slate-300 bg-white'
                            }`}>
                              {isChecked && '✓'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Requirement Description */}
                  <div>
                    <label htmlFor="contact-requirement" className="block text-xs font-bold text-slate-900 uppercase font-mono tracking-wider mb-1.5">
                      Technical Requirement / Challenge Overview <span className="text-amber-600">*</span>
                    </label>
                    <textarea
                      id="contact-requirement"
                      required
                      rows={4}
                      placeholder="Please describe payload mass, desired cycle time, physical envelope constraints, or current operational pain points..."
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 bg-[#F9F9F7] text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-sans"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    id="submit-enquiry-btn"
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                    icon={isSubmitting ? undefined : <Send className="w-4 h-4" />}
                  >
                    {isSubmitting ? 'Processing Engineering Submission...' : 'Submit Enquiry'}
                  </Button>

                  <div className="text-[11px] text-slate-500 text-center font-mono">
                    All technical submissions are handled with standard engineering non-disclosure protocols.
                  </div>
                </form>
              )}

            </div>

            {/* Right Column: Direct Engineering Channels & Placeholders */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Direct Engineering Channel Card */}
              <div className="bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                    CONTACT PROTOCOLS
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Engineering Communication
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed font-light">
                  Our core engineering team reviews all technical submissions. We provide initial application assessments within 2 business days.
                </p>

                <div className="mt-6 space-y-4 pt-6 border-t border-slate-100 text-xs">
                  
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Direct Intake Email</span>
                      <a 
                        href="mailto:solutions@propeltech.co.in" 
                        className="text-amber-600 hover:text-amber-700 font-mono font-medium hover:underline transition-colors block mt-0.5"
                      >
                        solutions@propeltech.co.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Direct Engineering Hotline</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <a 
                          href="tel:+919834410962" 
                          className="text-amber-600 hover:text-amber-700 font-mono font-medium hover:underline transition-colors block"
                        >
                          +91 98344 10962
                        </a>
                        <span className="text-slate-300">/</span>
                        <a 
                          href="tel:+919566980125" 
                          className="text-amber-600 hover:text-amber-700 font-mono font-medium hover:underline transition-colors block"
                        >
                          +91 95669 80125
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Engineering Review Hours</span>
                      <span className="text-slate-600 font-mono">Monday – Friday: 08:00 – 18:00 IST</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Manufacturing & R&D Center Address */}
              <div className="bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-8 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-400 uppercase font-bold tracking-wider mb-2">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span>MANUFACTURING FACILITY & R&D LABS</span>
                </div>
                <h4 className="text-lg font-bold text-white">
                  Works & Engineering Center
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed font-light font-mono">
                  No.12/23, SIDCO Industrial Estate, Orikkai,<br />
                  Kancheepuram Dist., Kancheepuram - 631 502
                </p>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs font-mono text-amber-400">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>ISO & INDUSTRIAL SAFETY STANDARDS</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
