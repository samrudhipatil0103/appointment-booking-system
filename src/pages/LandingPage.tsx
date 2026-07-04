/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Heart, Calendar, CheckCircle2, ChevronRight, Star, Mail, Phone, 
  MapPin, ShieldCheck, Clock, Users, ArrowRight, Activity, Smile
} from 'lucide-react';
import { Button, Card, Accordion, Avatar } from '../components/UIComponents';
import { ServiceCard, getServiceIcon } from '../components/DisplayComponents';
import { api } from '../services/api';
import { Service, Doctor } from '../types';
import toast from 'react-hot-toast';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const s = await api.services.getServices();
        const d = await api.doctors.getDoctors();
        setServices(s.slice(0, 3)); // show top 3
        setDoctors(d.slice(0, 3)); // show top 3
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Thank you! Your message was sent successfully. We will get back to you shortly.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast.error('Please enter a valid email address');
      return;
    }
    toast.success('Successfully subscribed to our monthly newsletter!');
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- PUBLIC HEADER --- */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs shadow-blue-200">
            <Heart className="w-5 h-5 fill-white/10" />
          </div>
          <div>
            <span className="text-base font-extrabold text-gray-900 tracking-tight">CareSync</span>
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest -mt-1">Scheduler</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Services</a>
          <a href="#doctors" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Our Doctors</a>
          <a href="#why-choose" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Why Us</a>
          <a href="#faqs" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">FAQs</a>
          <a href="#contact" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors px-4 py-2">
            Sign In
          </Link>
          <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
            Book Now
          </Button>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-6 bg-linear-to-b from-blue-50/40 via-white to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100">
              <Activity className="w-3.5 h-3.5 text-blue-600" />
              Smarter Healthcare Scheduling
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Book Your Next Doctor Appointment <span className="text-blue-600">Instantly</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-500 max-w-2xl leading-relaxed">
              Skip the long queues and busy phones. Connect with board-certified primary care physicians and medical specialists directly. Secure booking in less than two minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="primary" size="lg" className="flex items-center gap-2 shadow-lg shadow-blue-100" onClick={() => navigate('/login')}>
                <span>Book Appointment Now</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <a href="#services">
                <Button variant="outline" size="lg" className="w-full">
                  Explore Services
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-gray-100 max-w-lg">
              <div>
                <p className="text-3xl font-extrabold text-gray-900">99.2%</p>
                <p className="text-xs font-medium text-gray-500">Patient Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-gray-900">4.9/5</p>
                <p className="text-xs font-medium text-gray-500">App Store Rating</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-gray-900">2 min</p>
                <p className="text-xs font-medium text-gray-500">Average Booking Time</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-3xl bg-linear-to-tr from-blue-200 to-emerald-200 blur-2xl opacity-40 -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" 
              alt="Healthcare professionals" 
              className="rounded-3xl shadow-xl w-full object-cover aspect-4/3"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto border-t border-gray-100">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold text-gray-900">Our Medical Services</h2>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            From routine checkups to specialized diagnostic services, we connect you with professional and compassionate medical care for every stage of life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-gray-100 animate-pulse" />
            ))
          ) : (
            services.map((service) => (
              <ServiceCard key={service.id} service={service} onClick={() => navigate('/login')} />
            ))
          )}
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-choose" className="py-20 px-6 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Designed For Modern, Seamless Healthcare</h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8">
              We understand that managing your health can be complex. That&apos;s why we&apos;ve built a patient-first portal that eliminates coordination hurdles.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-900 mb-1">HIPAA Secure Privacy</h4>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">Your personal health data, communications, and consult history are fully encrypted.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-900 mb-1">24/7 Digital Booking Calendar</h4>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">Schedule, reschedule, or cancel your appointments directly at any hour of the day.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-900 mb-1">Board-Certified Physicians Only</h4>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">Every professional undergoes a thorough credentials verification and background check.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-linear-to-tr from-blue-200 to-emerald-200 blur-2xl opacity-40 -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600" 
              alt="Medical Team Collaboration" 
              className="rounded-3xl shadow-xl w-full object-cover aspect-4/3"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* --- OUR DOCTORS SECTION --- */}
      <section id="doctors" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold text-gray-900">Meet Our Expert Specialists</h2>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            Our team consists of distinguished specialists, medical leaders, and clinical supervisors dedicated to providing precise diagnoses and customized care pathways.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-gray-100 animate-pulse" />
            ))
          ) : (
            doctors.map((doctor) => (
              <Card key={doctor.id} className="p-6 flex flex-col items-center text-center">
                <Avatar src={doctor.avatar} alt={doctor.name} size="lg" className="rounded-2xl mb-4" />
                <h4 className="text-base font-bold text-gray-900 mb-0.5">{doctor.name}</h4>
                <p className="text-xs text-blue-600 font-bold mb-2">{doctor.specialty}</p>
                <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold mb-3">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span>{doctor.rating}</span>
                  <span className="text-gray-400">({doctor.reviewsCount} reviews)</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-3 mb-6 leading-relaxed px-2">
                  {doctor.bio}
                </p>
                <Button variant="outline" size="sm" className="w-full mt-auto" onClick={() => navigate('/login')}>
                  Book Appointment
                </Button>
              </Card>
            ))
          )}
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-20 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-extrabold text-gray-900">What Our Patients Say</h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Read real feedback from patients who booked consultations and received treatments via our platform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4 bg-white">
              <div className="flex items-center gap-3">
                <Avatar alt="Robert Chen" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" size="sm" />
                <div>
                  <h5 className="text-sm font-bold text-gray-900">Robert Chen</h5>
                  <p className="text-[10px] text-gray-400 font-semibold">Patient since 2024</p>
                </div>
              </div>
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-gray-500 leading-relaxed italic">
                &ldquo;Booking was surprisingly easy. Dr. Jenkins took her time to explain the heart checkup parameters. Excellent application!&rdquo;
              </p>
            </Card>

            <Card className="p-6 space-y-4 bg-white">
              <div className="flex items-center gap-3">
                <Avatar alt="Emily Watson" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" size="sm" />
                <div>
                  <h5 className="text-sm font-bold text-gray-900">Emily Watson</h5>
                  <p className="text-[10px] text-gray-400 font-semibold">Patient since 2025</p>
                </div>
              </div>
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-gray-500 leading-relaxed italic">
                &ldquo;I rescheduled my pediatric consultation at midnight without any hassle. No holding queues, no friction. The reminder notifications are so useful.&rdquo;
              </p>
            </Card>

            <Card className="p-6 space-y-4 bg-white">
              <div className="flex items-center gap-3">
                <Avatar alt="Sarah Miller" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" size="sm" />
                <div>
                  <h5 className="text-sm font-bold text-gray-900">Sarah Miller</h5>
                  <p className="text-[10px] text-gray-400 font-semibold">Patient since 2026</p>
                </div>
              </div>
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-gray-500 leading-relaxed italic">
                &ldquo;The dermatological clinic was top-notch. Finding slots with Dr. Vance was fast and transparent. Saved me so much time!&rdquo;
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faqs" className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
          <p className="text-sm sm:text-base text-gray-500">
            Have questions about booking medical consults? We have compiled the answers to help you navigate.
          </p>
        </div>

        <div className="space-y-4">
          <Accordion title="How can I schedule a consultation?">
            Simply register a patient account or log in if you already have one. Navigate to &ldquo;Book Appointment&rdquo;, choose your desired doctor and service, pick an available slot from the calendar, and confirm.
          </Accordion>
          <Accordion title="Can I cancel or reschedule my appointment later?">
            Yes. You can cancel or reschedule up to 24 hours prior to your scheduled time without incurring any additional charges. Go to &ldquo;My Appointments&rdquo; inside your dashboard to manage bookings.
          </Accordion>
          <Accordion title="Are online health records and messages secure?">
            Absolutely. We employ enterprise-grade security filters and standard end-to-end medical encryption schemas to safeguard user communication, clinical records, and metadata.
          </Accordion>
          <Accordion title="What happens if I miss my scheduled consultation?">
            We highly encourage patients to reschedule early. If you miss a slot without cancelling, we recommend reaching out to customer support to help coordinate a slot priority placement.
          </Accordion>
        </div>
      </section>

      {/* --- CONTACT & NEWSLETTER --- */}
      <section id="contact" className="py-20 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-gray-900">Need Immediate Assistance?</h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Our support team and client supervisors are on standby to help resolve account questions, clinic bookings, or technical feedback.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <div className="p-2.5 bg-white rounded-xl text-blue-600 border border-gray-100">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Call Support</p>
                  <p className="text-sm font-bold text-gray-900">+1 (800) 555-0199</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="p-2.5 bg-white rounded-xl text-blue-600 border border-gray-100">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Email Support</p>
                  <p className="text-sm font-bold text-gray-900">support@caresync.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="p-2.5 bg-white rounded-xl text-blue-600 border border-gray-100">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">HQ Address</p>
                  <p className="text-sm font-bold text-gray-900">100 Medical Plaza, Suite 400, San Francisco, CA</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-6 border-t border-gray-200">
              <h4 className="text-sm font-bold text-gray-900 mb-2">Subscribe to our newsletter</h4>
              <p className="text-xs text-gray-500 mb-4">Stay informed on health bulletins, medical advice, and new specialist clinics.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm w-full focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                />
                <Button variant="primary" size="sm" type="submit">Subscribe</Button>
              </form>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-8 bg-white">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Send us a Message</h4>
            <p className="text-xs text-gray-500 mb-6">Complete this quick inquiry form and our support supervisors will follow up.</p>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Message</label>
                <textarea
                  placeholder="How can we help you?"
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                />
              </div>

              <Button variant="primary" className="w-full py-3" type="submit">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Heart className="w-4.5 h-4.5 fill-white/10" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-gray-900 tracking-tight">CareSync</span>
              <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest -mt-1">Scheduler</span>
            </div>
          </div>

          <p className="text-xs text-gray-400 font-medium">
            &copy; 2026 Appointment Booking System. All rights reserved. HIPAA and GDPR Compliant.
          </p>

          <div className="flex gap-4">
            <span className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer">Terms of Service</span>
            <span className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer">Clinical Standards</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
