/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Server,
  Shield,
  Eye,
  Zap,
  Building2,
  HeartPulse,
  Landmark,
  GraduationCap,
  Factory,
  Truck,
  Phone,
  Mail,
  CheckCircle2,
  Activity,
  Award,
  Clock,
  ArrowRight,
  ChevronRight,
  MapPin,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  Layers,
  HeartHandshake,
  Cpu,
  Wifi,
  Monitor,
  Database,
  HelpCircle,
  PhoneCall
} from 'lucide-react';

import { CAPABILITIES, PARTNER_BRANDS, INDUSTRIES, SLA_TIERS } from './data';
import { ConsultationRequest, CapabilityItem } from './types';
import NetworkBackground from './components/NetworkBackground';
import ConsultationWizard from './components/ConsultationWizard';
import SlaCalculator from './components/SlaCalculator';
import RoomConsole from './components/RoomConsole';

export default function App() {
  // Navigation & Menu States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'compute' | 'network' | 'surveillance' | 'power'>('all');
  const [directorPhoto, setDirectorPhoto] = useState('/director.jpg');
  
  // Modal Consultation States
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardInitialDomain, setWizardInitialDomain] = useState('network');
  const [wizardInitialScale, setWizardInitialScale] = useState('enterprise');
  const [wizardPredefinedMessage, setWizardPredefinedMessage] = useState('');

  // Active user tickets loaded from local storage
  const [userTickets, setUserTickets] = useState<ConsultationRequest[]>([]);
  
  // Interactive Active Capability Spec view details
  const [expandedCapability, setExpandedCapability] = useState<string | null>('compute');
  
  // Active partner focus state for B2B details panel
  const [activePartnerIndex, setActivePartnerIndex] = useState<number | null>(null);

  // Load local tickets on startup
  useEffect(() => {
    const existing = localStorage.getItem('nirmal_infocom_tickets');
    if (existing) {
      try {
        setUserTickets(JSON.parse(existing));
      } catch (e) {
        console.error('Failed to parse local tickets', e);
      }
    }
  }, []);

  const handleTicketSuccess = (newTicket: ConsultationRequest) => {
    setUserTickets((prev) => [newTicket, ...prev]);
  };

  const triggerConsultation = (domainId: string = 'network', scaleId: string = 'enterprise', customMsg: string = '') => {
    setWizardInitialDomain(domainId);
    setWizardInitialScale(scaleId);
    setWizardPredefinedMessage(customMsg);
    setWizardOpen(true);
  };

  // Helper to get matching icons dynamically from lucide
  const renderIcon = (name: string, className: string = "w-6 h-6") => {
    switch (name) {
      case 'Server': return <Server className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'Eye': return <Eye className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Building2': return <Building2 className={className} />;
      case 'HeartPulse': return <HeartPulse className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'Factory': return <Factory className={className} />;
      case 'Truck': return <Truck className={className} />;
      default: return <Cpu className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
              <Cpu className="w-5.5 h-5.5 text-slate-950 transition-transform duration-300 group-hover:rotate-45" />
              <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg blur-sm opacity-30 -z-10 group-hover:opacity-60 transition-opacity" />
            </div>
            <div>
              <div className="font-display font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
                NIRMAL <span className="text-cyan-400 font-medium">INFOCOM</span>
              </div>
              <div className="text-[9px] font-mono uppercase tracking-widest text-slate-400 -mt-1">IT Systems Integrator</div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#capabilities" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Capabilities</a>
            <a href="#partners" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">OEM Partners</a>
            <a href="#industries" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Industries Served</a>
            <a href="#why-choose-us" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">SLA Support</a>
            <a href="#leadership" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Leadership</a>
            <a href="#contact" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          {/* Consultation Primary Call To Action */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => triggerConsultation('network')}
              className="relative px-5 py-2.5 bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-cyan-400 hover:text-white rounded-lg text-xs font-semibold tracking-wide uppercase transition-all duration-300 box-glow-electric cursor-pointer"
            >
              Request Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU PANEL */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-20 left-0 right-0 z-30 bg-slate-950 border-b border-slate-900 p-6 space-y-4 shadow-2xl backdrop-blur-lg"
          >
            <nav className="flex flex-col gap-4">
              <a
                href="#capabilities"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1.5"
              >
                Capabilities
              </a>
              <a
                href="#partners"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1.5"
              >
                OEM Partners
              </a>
              <a
                href="#industries"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1.5"
              >
                Industries Served
              </a>
              <a
                href="#why-choose-us"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1.5"
              >
                SLA Support
              </a>
              <a
                href="#leadership"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1.5"
              >
                Leadership
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1.5"
              >
                Contact
              </a>
            </nav>
            <div className="pt-4 border-t border-slate-900">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  triggerConsultation('network');
                }}
                className="w-full text-center py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-sm transition-colors cursor-pointer"
              >
                Request Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-10 pb-20 overflow-hidden grid-lines">
        {/* Dynamic Slow-moving connecting data nodes canvas */}
        <NetworkBackground />

        {/* Technical abstract shadow effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            
            {/* Super Header / Tech Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono text-cyan-400 tracking-wide uppercase"
            >
              <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Enterprise IT Systems Integrator</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping" />
            </motion.div>

            {/* Core Animated Hero Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.1] sm:leading-tight"
            >
              From the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400">server room</span> <br className="hidden sm:inline" /> to the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-orange-600 font-bold glow-orange">power room</span>.
            </motion.h1>

            {/* Detailed Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
            >
              Nirmal Infocom engineers turnkey IT infrastructures. We consolidate high-compute server virtualization, robust security network backbones, smart AI surveillance, and online double-conversion power grids under unified SLA maintenance.
            </motion.p>

            {/* CTA Triggers */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <button
                onClick={() => triggerConsultation('network')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30 transition-all duration-300 cursor-pointer text-sm tracking-wider uppercase"
              >
                Request a Consultation
              </button>
              <a
                href="#capabilities"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white font-semibold rounded-xl border border-slate-800 hover:border-slate-700 transition-all text-sm flex items-center justify-center gap-2"
              >
                Explore Capabilities <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>
            </motion.div>

            {/* Micro Tech Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-10 border-t border-slate-900/60 font-mono text-center"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">7+</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Years Experience</div>
              </div>
              <div className="border-x border-slate-900">
                <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">30+</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">OEM Brand Partners</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-orange-500">24/7</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">AMC Support</div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Ambient bottom server rack pulsing simulation graphics */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-slate-950 to-transparent z-10" />
      </section>

      {/* INDUSTRIES SERVED DYNAMIC TICKER MARQUEE */}
      <section className="bg-slate-900/60 border-y border-slate-900 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Consolidated Industries Served</span>
        </div>

        {/* Ticker Container */}
        <div className="relative w-full overflow-hidden flex whitespace-nowrap mask-gradient">
          <div className="animate-marquee flex items-center gap-12 text-slate-300 font-display">
            {/* First sequence */}
            {INDUSTRIES.map((ind, i) => (
              <div key={`ind1-${i}`} className="flex items-center gap-3.5 px-6 py-2.5 bg-slate-950/40 border border-slate-800/40 rounded-xl">
                {renderIcon(ind.iconName, "w-5 h-5 text-cyan-400")}
                <span className="font-bold text-slate-200 text-sm tracking-wide">{ind.name}</span>
                <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-500 border border-slate-800">SLA Active</span>
              </div>
            ))}
            {/* Double buffer for seamless loop */}
            {INDUSTRIES.map((ind, i) => (
              <div key={`ind2-${i}`} className="flex items-center gap-3.5 px-6 py-2.5 bg-slate-950/40 border border-slate-800/40 rounded-xl">
                {renderIcon(ind.iconName, "w-5 h-5 text-cyan-400")}
                <span className="font-bold text-slate-200 text-sm tracking-wide">{ind.name}</span>
                <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-500 border border-slate-800">SLA Active</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES SECTION WITH SCROLL TRIGGER ANIMATIONS */}
      <section id="capabilities" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/5 border border-cyan-500/10 rounded-md">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">Core Expertise & Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Comprehensive Systems Integration
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            We operate across four specialized technical sectors, ensuring hardware selection, configurations, security policies, and power backups mesh seamlessly together.
          </p>
        </div>

        {/* Scroll Animated Grid wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Segment Selector & Detailed Capabilities */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase text-slate-500 block mb-2">SELECT CORE DOMAIN</span>
            
            {CAPABILITIES.map((cap) => {
              const Icon = cap.category === 'compute' ? Server : cap.category === 'network' ? Shield : cap.category === 'surveillance' ? Eye : Zap;
              const isExpanded = expandedCapability === cap.id;
              
              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isExpanded
                      ? 'border-cyan-500/50 bg-slate-900/60 box-glow-electric'
                      : 'border-slate-900 bg-slate-950 hover:border-slate-800'
                  }`}
                >
                  <button
                    onClick={() => setExpandedCapability(isExpanded ? null : cap.id)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl transition-colors ${isExpanded ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-cyan-400'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-100">{cap.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{cap.shortDesc}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-90 text-cyan-400' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 border-t border-slate-900 space-y-4 text-slate-300 text-xs leading-relaxed">
                          <p>{cap.description}</p>
                          
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">Sub-Systems Handled</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {cap.subCapabilities.map((sub, sIdx) => (
                                <div key={sIdx} className="flex items-center gap-2 text-[11px] text-slate-400 bg-slate-950/40 p-2 rounded border border-slate-900">
                                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                  <span>{sub}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 flex items-center justify-between gap-4">
                            <button
                              onClick={() => triggerConsultation(cap.category)}
                              className="px-4 py-2 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                            >
                              Consult on {cap.title}
                            </button>
                            <span className="text-[10px] font-mono text-slate-500">Certified Engineers Available</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Side: Interactive High-Fidelity Architecture Map Panel */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              {expandedCapability ? (
                (() => {
                  const activeCap = CAPABILITIES.find((c) => c.id === expandedCapability)!;
                  const Icon = activeCap.category === 'compute' ? Server : activeCap.category === 'network' ? Shield : activeCap.category === 'surveillance' ? Eye : Zap;
                  
                  return (
                    <motion.div
                      key={activeCap.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 h-full relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-60 h-60 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

                      {/* Architecture Panel Header */}
                      <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                            <Icon className="w-4 h-4" />
                            <span>SYSTEM SCHEMATIC INTEGRATION</span>
                          </div>
                          <h4 className="text-xl font-display font-bold text-white mt-1">{activeCap.title} Architecture Map</h4>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                          REDUNDANCY: ACTIVE/PASSIVE
                        </span>
                      </div>

                      {/* Flowchart Schematic representation */}
                      <div className="space-y-4">
                        <span className="text-xs font-mono uppercase text-slate-500 block">Engineering Topology Flow</span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                          
                          {/* Step 1 */}
                          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2 relative">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">01 // INGRESS</div>
                            <div className="text-xs font-semibold text-slate-200 leading-snug">{activeCap.architectureDetails.input}</div>
                            <div className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 z-10 w-5 h-5 bg-slate-900 rounded-full border border-slate-800 flex items-center justify-center text-[10px] text-cyan-400 font-bold">
                              →
                            </div>
                          </div>

                          {/* Step 2 */}
                          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2 relative">
                            <div className="text-[10px] font-mono text-cyan-400 uppercase">02 // PROCESSING</div>
                            <div className="text-xs font-semibold text-slate-200 leading-snug">{activeCap.architectureDetails.processing}</div>
                            <div className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 z-10 w-5 h-5 bg-slate-900 rounded-full border border-slate-800 flex items-center justify-center text-[10px] text-cyan-400 font-bold">
                              →
                            </div>
                          </div>

                          {/* Step 3 */}
                          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2 relative">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">03 // EGRESS</div>
                            <div className="text-xs font-semibold text-slate-200 leading-snug">{activeCap.architectureDetails.output}</div>
                            <div className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 z-10 w-5 h-5 bg-slate-900 rounded-full border border-slate-800 flex items-center justify-center text-[10px] text-cyan-400 font-bold">
                              →
                            </div>
                          </div>

                          {/* Step 4 */}
                          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                            <div className="text-[10px] font-mono text-orange-400 uppercase">04 // DISASTER SLA</div>
                            <div className="text-xs font-semibold text-slate-200 leading-snug">{activeCap.architectureDetails.backup}</div>
                          </div>

                        </div>
                      </div>

                      {/* Technical Specs Box Grid */}
                      <div className="space-y-3">
                        <span className="text-xs font-mono uppercase text-slate-500 block">System Engineering Specifications</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeCap.techSpecs.map((spec, sIdx) => (
                            <div key={sIdx} className="bg-slate-950/80 border border-slate-800/60 p-4 rounded-xl flex flex-col justify-between">
                              <span className="text-[10px] font-mono text-slate-500 uppercase">{spec.label}</span>
                              <span className="text-sm font-semibold text-slate-100 mt-1">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Callout */}
                      <div className="bg-slate-950 border border-slate-800/40 p-4 rounded-xl flex items-center gap-4 text-xs text-slate-400 leading-relaxed">
                        <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0" />
                        <p>
                          This topology matches our certified manufacturer guidelines. Custom modifications are configured based on structural cabling layouts, network segmentation policies, and server room climate thresholds.
                        </p>
                      </div>

                    </motion.div>
                  );
                })()
              ) : (
                <div className="bg-slate-900/40 border border-slate-800 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                  <Database className="w-12 h-12 text-slate-700 mb-3" />
                  <h4 className="font-display font-semibold text-slate-300">Select a Capability Domain</h4>
                  <p className="text-xs text-slate-500 max-w-sm mt-1">
                    Click any expertise panel on the left to review its system topology, live flow chart, and industrial engineering hardware specifications.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </section>

      {/* INTERACTIVE SERVER ROOM TO POWER ROOM CONSOLE */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoomConsole />
      </section>

      {/* 30+ OEM BRAND PARTNERS SECTION */}
      <section id="partners" className="py-24 bg-slate-900/30 border-y border-slate-900/80 grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/5 border border-orange-500/10 rounded-md">
              <Award className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-mono uppercase tracking-wider text-orange-500 font-bold">Authorized Systems Integrator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              30+ OEM Brand Partners
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              We hold active tier certifications with the world&apos;s leading hardware manufacturers. Hover over any brand to reveal their specialized strengths and active infrastructure focus.
            </p>
          </div>

          {/* Grayscale to color brand logo cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PARTNER_BRANDS.map((partner, index) => {
              const isActive = activePartnerIndex === index;
              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                  onMouseEnter={() => setActivePartnerIndex(index)}
                  onMouseLeave={() => setActivePartnerIndex(null)}
                  className={`relative p-6 bg-slate-900/60 border rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'border-cyan-500/40 bg-slate-900 box-glow-electric translate-y-[-4px]'
                      : 'border-slate-800/80 grayscale opacity-75 hover:grayscale-0 hover:opacity-100'
                  }`}
                >
                  {/* Decorative faint grid node inside card */}
                  <div className="absolute top-2 right-2 text-[8px] font-mono text-slate-700">OEM CERTIFIED</div>

                  <div className="space-y-3">
                    <span className={`text-lg font-bold font-display ${partner.logoColor} block`}>
                      {partner.name}
                    </span>
                    
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-500 block">CATEGORY</span>
                      <span className="text-xs font-semibold text-slate-300">{partner.category}</span>
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.15 }}
                          className="pt-2 border-t border-slate-800/60 mt-2 space-y-2"
                        >
                          <p className="text-[11px] text-slate-400 leading-relaxed">{partner.description}</p>
                          <div className="bg-slate-950 p-2 rounded text-[10px] font-mono text-cyan-400 border border-slate-900">
                            STRENGTH: {partner.strength}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Micro text mentioning the remaining 30+ brands */}
          <p className="text-center text-xs text-slate-500 font-mono">
            ADDITIONAL BRAND CERTIFICATIONS INCLUDE: SOPHOS, RUUIJIE, TP-LINK ENTERPRISE, CAMBIUM NETWORKS, VALRACK, COOPER, D-LINK, CP-PLUS, MATRIX, AND MORE.
          </p>

        </div>
      </section>

      {/* WHY CHOOSE US & INTEGRATED SLA CALCULATOR */}
      <section id="why-choose-us" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/5 border border-cyan-500/10 rounded-md">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">Engineering Trust Since 2019</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Why Enterprise Leaders Choose Us
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            With 7+ years of dedicated systems integration experience, Nirmal Infocom is built on rigid SLAs, preventative maintenance models, and certified field engineers.
          </p>
        </div>

        {/* 3 Column Grid Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl space-y-4 hover:border-slate-700 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-100">7+ Years of SLA Excellence</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We maintain a 98.6% compliance rating on our Annual Maintenance Contracts. Our diagnostics workflows run on automated ticketing engines, bypassing slow support queues.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl space-y-4 hover:border-slate-700 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-100">Turnkey AMC Support</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We take full responsibility for complex networks, physical surveillance cameras, server clusters, and backup battery banks. A single dedicated coordinator is assigned to handle your SLA.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl space-y-4 hover:border-slate-700 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-100">Certified System Engineers</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our engineering staff hold active Cisco CCNA/CCNP, Fortinet NSE 4/7, VMware VCP, and Honeywell security integrations credentials. We build configurations strictly following official best-practices.
            </p>
          </motion.div>

        </div>

        {/* SLA CALCULATOR INTERACTIVE COMPONENT WIDGET */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pt-8"
        >
          <SlaCalculator onSelectPlan={triggerConsultation} />
        </motion.div>

      </section>

      {/* LEADERSHIP / DIRECTOR MESSAGE SECTION */}
      <section id="leadership" className="py-24 bg-slate-950/40 border-b border-slate-900 grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: Portrait Image with Corner Accents */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative p-4 w-full max-w-sm"
              >
                {/* L-Shaped Corner Highlights */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange-500" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-orange-500" />
                
                {/* Image Container with Custom Framing */}
                <div className="border border-slate-800 bg-slate-900/50 p-2.5 backdrop-blur-sm">
                  <div className="overflow-hidden border border-slate-800/80">
                    <img
                      src={directorPhoto}
                      onError={() => setDirectorPhoto('https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600&h=800')}
                      alt="Vishal Keshav Gupta - Director of Nirmal Infocom"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover aspect-[3/4] filter brightness-95 contrast-105 hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Side: Quote, Name, and Monospace Message */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Subsection Header */}
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-8 bg-orange-500" />
                <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
                  §05 — Leadership
                </span>
              </div>

              {/* Message Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase leading-none">
                A Message From Management
              </h2>

              {/* Blockquote Quote block */}
              <div className="border-l-2 border-orange-500 pl-6 space-y-4">
                <blockquote className="text-base sm:text-lg md:text-xl text-slate-300 font-light italic leading-relaxed">
                  “We believe in building lasting partnerships by delivering innovative technology solutions, exceptional service quality, and dependable support that empower businesses to grow confidently.”
                </blockquote>
              </div>

              {/* Leadership Signoff */}
              <div className="pt-2">
                <h4 className="text-lg font-display font-bold text-white tracking-wide">
                  Vishal Keshav Gupta
                </h4>
                <p className="text-xs font-mono text-slate-500 uppercase mt-0.5 tracking-wider">
                  Director, Nirmal Infocom
                </p>
              </div>

              {/* Badge Button */}
              <div className="pt-4">
                <div className="inline-block px-4 py-2 border border-orange-500/30 text-[10px] font-mono text-orange-400 tracking-widest bg-orange-500/5 hover:bg-orange-500/10 hover:border-orange-500/50 transition-all uppercase rounded-sm">
                  Always happy to assist you.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* RECENT USER TICKETS (TRACKING ENQUIRIES STATE) */}
      <AnimatePresence>
        {userTickets.length > 0 && (
          <section className="bg-slate-900/40 border-y border-slate-800 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-display font-bold text-lg text-white">Your Active Consultation Tickets</h3>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                  {userTickets.length} Request{userTickets.length > 1 ? 's' : ''} Tracked
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userTickets.map((ticket) => (
                  <div key={ticket.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3 font-mono text-xs">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                      <span className="text-cyan-400 font-bold">{ticket.ticketNumber}</span>
                      <span className="text-[10px] uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">
                        {ticket.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-500">SYSTEM:</span>
                        <span className="text-slate-300 truncate max-w-[150px]">{ticket.domain}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">SCALE:</span>
                        <span className="text-slate-300">{ticket.scale}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">INITIATED:</span>
                        <span className="text-slate-300">{new Date(ticket.createdTime).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="bg-slate-900/60 p-2.5 rounded text-[10px] text-slate-400 leading-normal border border-slate-900">
                      An enterprise security specialist has been notified. Direct hotline priority queued.
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>
        )}
      </AnimatePresence>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid-lines">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Corporate Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/5 border border-cyan-500/10 rounded-md">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">Enterprise Support Desk</span>
              </div>
              <h2 className="text-3xl font-display font-extrabold text-white tracking-tight">
                Establish Direct Contact
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Contact our systems engineering desk to retrieve tender documentation, request virtual design reviews, or configure custom AMC contracts.
              </p>
            </div>

            {/* Support Metrics & Addresses */}
            <div className="space-y-4 font-sans text-sm">

              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900 border border-slate-800 text-cyan-400 rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-slate-200">Email Engineering Desk</div>
                  <a href="mailto:nirmalinfocom@gmail.com" className="text-xs text-cyan-400 hover:underline mt-1 block font-mono">
                    nirmalinfocom@gmail.com
                  </a>
                  <a href="mailto:vishalkeshav2210@gmail.com" className="text-xs text-cyan-400 hover:underline mt-1 block font-mono">
                    vishalkeshav2210@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900 border border-slate-800 text-cyan-400 rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-slate-200">Corporate Phone Desk</div>
                  <a href="tel:+919811002022" className="text-xs text-cyan-400 hover:underline mt-1 block font-mono">
                    Office · +91-9811002022
                  </a>
                  <a href="tel:+917800869099" className="text-xs text-cyan-400 hover:underline mt-1 block font-mono">
                    Mobile · +91-7800869099
                  </a>
                  <span className="text-[10px] text-slate-500 font-mono uppercase block mt-1">
                    Monday to Saturday (09:00 AM - 07:00 PM IST)
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-900 pt-4 mt-2 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 text-orange-400 rounded-xl shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold block mb-1">
                      Corporate Office – Noida
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      311, Ithum Tower, Sector-62,<br />
                      Noida, Uttar Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 text-orange-400 rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold block mb-1">
                      Regional Office – Ghaziabad
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      T2-306, Gulmohar Garden, Raj Nagar,<br />
                      Ghaziabad, Uttar Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: High-tier Quick inquiry Contact Form */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
            <div>
              <h3 className="text-xl font-display font-bold text-white">Direct Enterprise Inquiry</h3>
              <p className="text-xs text-slate-400 mt-1">
                Have a direct inquiry? Populate our priority routing form below. Submissions are instantly filtered to solutions engineers.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const company = (form.elements.namedItem('form_company') as HTMLInputElement).value;
                const name = (form.elements.namedItem('form_name') as HTMLInputElement).value;
                const emailVal = (form.elements.namedItem('form_email') as HTMLInputElement).value;
                const phoneVal = (form.elements.namedItem('form_phone') as HTMLInputElement).value;
                const msgVal = (form.elements.namedItem('form_msg') as HTMLTextAreaElement).value;

                if (!company || !name || !emailVal || !phoneVal) {
                  alert('Please fill out all required fields.');
                  return;
                }

                // Call local tracker
                const ticket: ConsultationRequest = {
                  id: Math.random().toString(),
                  domain: 'General Integration Request',
                  scale: 'Enterprise Scale',
                  companyName: company,
                  contactName: name,
                  email: emailVal,
                  phone: phoneVal,
                  message: msgVal,
                  createdTime: new Date().toISOString(),
                  status: 'Pending',
                  ticketNumber: `NI-2026-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
                };

                const existingTicketsStr = localStorage.getItem('nirmal_infocom_tickets');
                const existingTickets = existingTicketsStr ? JSON.parse(existingTicketsStr) : [];
                localStorage.setItem('nirmal_infocom_tickets', JSON.stringify([ticket, ...existingTickets]));
                setUserTickets([ticket, ...existingTickets]);

                form.reset();
                alert(`Corporate Ticket generated successfully: ${ticket.ticketNumber}. An engineer will reach out within 2 hours.`);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Company Name *</label>
                  <input
                    type="text"
                    name="form_company"
                    required
                    placeholder="e.g. Nirmal Power Ltd"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-xs text-slate-200 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    name="form_name"
                    required
                    placeholder="e.g. Rakesh Kumar"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-xs text-slate-200 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="form_email"
                    required
                    placeholder="e.g. r.kumar@nirmalpower.com"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-xs text-slate-200 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    name="form_phone"
                    required
                    placeholder="e.g. +91 91234 56789"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-xs text-slate-200 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Message Detail *</label>
                <textarea
                  name="form_msg"
                  required
                  rows={4}
                  placeholder="Tell us about your project requirements or specific hardware models you need help integrating..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg p-4 text-xs text-slate-200 outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Submit Priority Request
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Logo and bio */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded flex items-center justify-center font-bold text-slate-950">
                  <Cpu className="w-4 h-4 text-slate-950" />
                </div>
                <div className="font-display font-bold text-base tracking-tight text-white">
                  NIRMAL <span className="text-cyan-400 font-medium">INFOCOM</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed font-sans">
                Turnkey Enterprise IT Systems Integrator. Providing certified designs and double-conversion power grids across Government, Healthcare, Banking, and industrial sectors.
              </p>
              <div className="text-[10px] font-mono text-slate-600">
                © {new Date().getFullYear()} Nirmal Infocom Private Limited. All rights reserved.
              </div>
            </div>

            {/* Quick links */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase text-slate-300 font-bold">Solutions Grid</div>
              <ul className="space-y-2 text-xs text-slate-500 font-medium">
                <li><a href="#capabilities" className="hover:text-cyan-400 transition-colors">Devices & Compute</a></li>
                <li><a href="#capabilities" className="hover:text-cyan-400 transition-colors">Network & Security</a></li>
                <li><a href="#capabilities" className="hover:text-cyan-400 transition-colors">AI Video Analytics</a></li>
                <li><a href="#capabilities" className="hover:text-cyan-400 transition-colors">UPS Power Systems</a></li>
              </ul>
            </div>

            {/* Support metrics */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase text-slate-300 font-bold">Client Support Desk</div>
              <ul className="space-y-2 text-xs text-slate-500 font-medium">
                <li><span className="text-emerald-400 font-bold font-mono">24/7/365</span> SLA Emergency Hot-line</li>
                <li><a href="#why-choose-us" className="hover:text-cyan-400 transition-colors">Interactive SLA Calculator</a></li>
                <li><span className="text-slate-400 font-mono">nirmalinfocom@gmail.com</span></li>
                <li><span className="text-slate-400 font-mono">vishalkeshav2210@gmail.com</span></li>
                <li className="pt-1"><span className="text-slate-400 font-mono">Office: +91-9811002022</span></li>
                <li><span className="text-slate-400 font-mono">Mobile: +91-7800869099</span></li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTONS FOR WHATSAPP AND EMAIL DIRECT CONTACT */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Email Floating Button */}
        <a
          href="mailto:nirmalinfocom@gmail.com?subject=Enterprise%20IT%20Systems%20Integration%20Consultation"
          className="p-3.5 bg-slate-900 border border-slate-800 hover:border-cyan-400 text-cyan-400 hover:text-white rounded-full shadow-2xl transition-all duration-300 group relative flex items-center justify-center hover:scale-105"
          title="Direct Email"
          aria-label="Direct Email Link"
        >
          <Mail className="w-5.5 h-5.5" />
          <span className="absolute right-14 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 px-2 py-1 rounded shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-mono">
            EMAIL ENGINEERING DESK
          </span>
        </a>

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/917800869099?text=Hi%20Nirmal%20Infocom,%20I'm%20visiting%20your%20website%20and%20would%20like%20to%20request%20a%20priority%20consultation%20for%20our%20corporate%20IT%20infrastructure."
          target="_blank"
          rel="noreferrer"
          className="p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all duration-300 group relative flex items-center justify-center hover:scale-105"
          title="Chat on WhatsApp"
          aria-label="WhatsApp Link"
        >
          {/* Custom chat layout */}
          <PhoneCall className="w-5.5 h-5.5" />
          <span className="absolute right-14 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 px-2 py-1 rounded shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-mono">
            WHATSAPP SLA PRIORITY
          </span>
        </a>
      </div>

      {/* STEP-BY-STEP CONSULTATION WIZARD MODAL */}
      <AnimatePresence>
        {wizardOpen && (
          <ConsultationWizard
            isOpen={wizardOpen}
            onClose={() => setWizardOpen(false)}
            onSuccess={handleTicketSuccess}
            initialDomain={wizardInitialDomain}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
