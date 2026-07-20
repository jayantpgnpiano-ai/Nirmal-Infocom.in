import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Server, Shield, Eye, Zap, Landmark, CheckCircle2, Copy, Send, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { ConsultationRequest } from '../types';

interface ConsultationWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (ticket: ConsultationRequest) => void;
  initialDomain?: string;
}

const DOMAINS = [
  { id: 'compute', label: 'Devices & Compute', icon: Server, desc: 'Enterprise servers, SAN/NAS, VMware, blade enclosures' },
  { id: 'network', label: 'Network & Security', icon: Shield, desc: 'Core switches, Fortinet firewalls, SD-WAN, campus Wi-Fi' },
  { id: 'surveillance', label: 'Surveillance & AI Analytics', icon: Eye, desc: 'CCTV, smart facial access, plate scanning, perimeter defense' },
  { id: 'power', label: 'Power & Infrastructure', icon: Zap, desc: 'Modular double-conversion Online UPS, CRAC precision cooling' },
  { id: 'amc', label: 'Annual Maintenance (AMC)', icon: Landmark, desc: 'Full-infrastructure AMC SLAs, emergency engineer contracts' },
];

const SCALES = [
  { id: 'sme', label: 'SME / Branch Office', range: '10 - 75 Active Endpoints', desc: 'Standard business hours SLA, routine security updates, local NAS' },
  { id: 'enterprise', label: 'Mid-to-Large Enterprise', range: '75 - 450 Active Endpoints', desc: 'Dual redundant firewalls, Gold SLA 8hr response, virtual nodes' },
  { id: 'datacenter', label: 'Mission-Critical Datacenter', range: '450+ Endpoints / Multiple Sites', desc: 'True hot-spare clustering, Platinum SLA 4hr response, double-conversion UPS' },
];

export default function ConsultationWizard({ isOpen, onClose, onSuccess, initialDomain = 'network' }: ConsultationWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedDomain, setSelectedDomain] = useState(initialDomain);
  const [selectedScale, setSelectedScale] = useState('enterprise');
  
  // Form details
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [requirements, setRequirements] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedTicket, setCompletedTicket] = useState<ConsultationRequest | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 3));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const generateTicketNumber = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `NI-2026-${code}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!companyName || !contactName || !email || !phone) {
      alert('Please fill out all required corporate fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate complex infrastructure calculation
    await new Promise((resolve) => setTimeout(resolve, 1800));

    const ticket: ConsultationRequest = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(),
      domain: DOMAINS.find((d) => d.id === selectedDomain)?.label || selectedDomain,
      scale: SCALES.find((s) => s.id === selectedScale)?.label || selectedScale,
      companyName,
      contactName,
      email,
      phone,
      message: requirements,
      createdTime: new Date().toISOString(),
      status: 'Pending',
      ticketNumber: generateTicketNumber(),
    };

    // Save ticket in Local Storage
    const existingTicketsStr = localStorage.getItem('nirmal_infocom_tickets');
    const existingTickets = existingTicketsStr ? JSON.parse(existingTicketsStr) : [];
    localStorage.setItem('nirmal_infocom_tickets', JSON.stringify([ticket, ...existingTickets]));

    setIsSubmitting(false);
    setCompletedTicket(ticket);
    setStep(4);
    onSuccess(ticket);
  };

  const handleCopyCode = () => {
    if (completedTicket) {
      navigator.clipboard.writeText(completedTicket.ticketNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const resetWizard = () => {
    setStep(1);
    setCompanyName('');
    setContactName('');
    setEmail('');
    setPhone('');
    setRequirements('');
    setCompletedTicket(null);
    onClose();
  };

  return (
    <div id="wizard-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl"
      >
        {/* Header decoration bar */}
        <div className="h-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-orange-500" />

        {/* Close Button */}
        <button
          onClick={resetWizard}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Area */}
        <div className="p-6 md:p-8">
          {/* Progress Header */}
          {step <= 3 && (
            <div className="mb-6">
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">Step {step} of 3</span>
              <div className="flex items-center justify-between mt-1 mb-4">
                <h3 className="text-xl font-display font-bold text-slate-100">
                  {step === 1 && 'Select Target Solutions Domain'}
                  {step === 2 && 'Define Operational Scale'}
                  {step === 3 && 'Corporate Identity Verification'}
                </h3>
              </div>
              {/* Process Bar indicator */}
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-500 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* STEP 1: CHOOSE DOMAIN */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-slate-400 mb-2">
                  Select the specialized systems category requiring systems integration design, deployment, or active AMC maintenance.
                </p>
                <div className="grid grid-cols-1 gap-3 max-h-[320px] overflow-y-auto pr-1">
                  {DOMAINS.map((domain) => {
                    const Icon = domain.icon;
                    const isSelected = selectedDomain === domain.id;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => setSelectedDomain(domain.id)}
                        className={`flex items-start gap-4 p-4 text-left rounded-xl border transition-all ${
                          isSelected
                            ? 'border-cyan-500 bg-cyan-500/10 text-white'
                            : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900 text-slate-300'
                        }`}
                      >
                        <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-cyan-400'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-100">{domain.label}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{domain.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-end pt-4 border-t border-slate-800/60 mt-4">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500 text-slate-950 font-medium rounded-lg hover:bg-cyan-400 transition-colors cursor-pointer"
                  >
                    Configure Scale <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: DEFINE OPERATIONAL SCALE */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-slate-400 mb-2">
                  Specify the estimated scale of your IT environment. This guides the deployment complexity and triggers the appropriate SLA tier recommendations.
                </p>
                <div className="space-y-3">
                  {SCALES.map((scale) => {
                    const isSelected = selectedScale === scale.id;
                    return (
                      <button
                        key={scale.id}
                        type="button"
                        onClick={() => setSelectedScale(scale.id)}
                        className={`w-full flex items-start gap-4 p-4 text-left rounded-xl border transition-all ${
                          isSelected
                            ? 'border-cyan-500 bg-cyan-500/10 text-white'
                            : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900 text-slate-300'
                        }`}
                      >
                        <div className="mt-1">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-cyan-500' : 'border-slate-600'
                          }`}>
                            {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-cyan-500" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-100">{scale.label}</span>
                            <span className="text-xs font-mono bg-slate-800 px-2 py-0.5 rounded-md text-cyan-400">{scale.range}</span>
                          </div>
                          <div className="text-xs text-slate-400 mt-1">{scale.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between pt-4 border-t border-slate-800/60 mt-4">
                  <button
                    onClick={handlePrev}
                    className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500 text-slate-950 font-medium rounded-lg hover:bg-cyan-400 transition-colors"
                  >
                    Contact Details <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONTACT FORM */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                        Company Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Nirmal Enterprise Corp"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                        Contact Person <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                        Corporate Email <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="johndoe@nirmalcorp.com"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                        Direct Work Phone <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg px-4 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Technical Requirements / Current Painpoints
                    </label>
                    <textarea
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="e.g. Requiring dual FortiGate firewalls with SD-WAN configured across three storage branches, or 10kVA Online UPS replacement."
                      rows={3}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg p-4 text-sm text-slate-100 placeholder-slate-600 outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="flex justify-between pt-4 border-t border-slate-800/60 mt-4">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                          Processing Topology...
                        </>
                      ) : (
                        <>
                          Request Architect Consult <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS WITH TICKETING CARD */}
            {step === 4 && completedTicket && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4 space-y-6"
              >
                <div className="flex justify-center">
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-full animate-pulse">
                    <CheckCircle2 className="w-12 h-12 text-cyan-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-slate-100">Consultation Authorized</h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Your architecture inquiry has been parsed into our automated ticketing grid. A Senior Systems Integration Architect is reviewing your requirements.
                  </p>
                </div>

                {/* Highly Technical Ticket Card */}
                <div className="relative text-left bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono max-w-md mx-auto overflow-hidden box-glow-electric">
                  <div className="absolute top-0 right-0 p-3 bg-slate-900 border-b border-l border-slate-800 text-[10px] text-cyan-400 rounded-bl-lg font-bold">
                    PRIORITY INQUIRY
                  </div>

                  <div className="text-[10px] text-slate-500 mb-2">NIRMAL INFOCOM // SYSTEMS INTEGRATION GRID</div>
                  
                  <div className="flex items-center justify-between mb-4 mt-2">
                    <div className="text-xs text-slate-400">TICKET NUMBER:</div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-100 font-bold font-mono tracking-wider">{completedTicket.ticketNumber}</span>
                      <button
                        onClick={handleCopyCode}
                        className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                        title="Copy code"
                      >
                        {copied ? <span className="text-[10px] text-emerald-400">Copied!</span> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs border-t border-dashed border-slate-800 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-500">CORP CLIENT:</span>
                      <span className="text-slate-300 font-semibold">{completedTicket.companyName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">DOMAINS:</span>
                      <span className="text-slate-300 font-semibold">{completedTicket.domain}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">SLA DESIGNATION:</span>
                      <span className="text-cyan-400 font-bold">
                        {selectedScale === 'datacenter' ? 'PLATINUM 4-HR RESPONSE' : 'GOLD NEXT-BUSINESS-DAY'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">INITIATED TIME:</span>
                      <span className="text-slate-300">{new Date(completedTicket.createdTime).toLocaleTimeString()}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-center text-slate-400">
                    SLA target code verified. Callback assigned to L2/L3 support desk.
                  </div>
                </div>

                <div className="flex justify-center gap-3 pt-4">
                  <a
                    href={`https://wa.me/917800869099?text=Hi%20Nirmal%20Infocom,%20I%20just%20submitted%20consultation%20ticket%20${completedTicket.ticketNumber}%20from%20your%20website.%20Please%20verify.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm rounded-lg transition-colors"
                  >
                    Ping WhatsApp Support
                  </a>
                  <button
                    onClick={resetWizard}
                    className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-sm rounded-lg transition-colors"
                  >
                    Close & Track Ticket
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
