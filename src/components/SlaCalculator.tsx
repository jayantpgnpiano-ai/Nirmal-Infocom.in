import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Clock, Layers, HelpCircle, Activity, HeartHandshake } from 'lucide-react';

interface SlaCalculatorProps {
  onSelectPlan: (domainId: string, scaleId: string, customMessage: string) => void;
}

export default function SlaCalculator({ onSelectPlan }: SlaCalculatorProps) {
  const [scale, setScale] = useState<'sme' | 'corporate' | 'datacenter'>('corporate');
  const [speed, setSpeed] = useState<'24h' | '8h' | '4h'>('8h');
  const [selectedModules, setSelectedModules] = useState<string[]>(['compute', 'network']);

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  // Determine SLA Tier based on choices
  let recommendedTier = 'Gold SLA Plan';
  let maintenanceCycle = 'Bi-Monthly (6x / year)';
  let uptimeGoal = '99.9% Uptime';
  let priceEstimate = 'Custom Enterprise Plan';
  let colorClass = 'text-amber-400 border-amber-400/30 bg-amber-500/5';
  let glowClass = 'box-glow-orange';

  if (scale === 'datacenter' || speed === '4h') {
    recommendedTier = 'Platinum Mission Critical';
    maintenanceCycle = 'Monthly Preventative (12x / year)';
    uptimeGoal = '99.99% Guaranteed';
    colorClass = 'text-cyan-400 border-cyan-400/30 bg-cyan-500/5';
    glowClass = 'box-glow-electric';
  } else if (scale === 'sme' && speed === '24h') {
    recommendedTier = 'Silver Basic Support';
    maintenanceCycle = 'Quarterly (4x / year)';
    uptimeGoal = '99.0% High Availability';
    colorClass = 'text-slate-400 border-slate-700 bg-slate-800/10';
    glowClass = '';
  }

  const handleApply = () => {
    const scaleLabel = scale === 'sme' ? 'SME' : scale === 'corporate' ? 'Enterprise' : 'Datacenter';
    const msg = `Custom SLA calculation request for ${scaleLabel} scale. Selected response target: ${speed}. Covered modules: ${selectedModules.join(', ')}. Target plan recommendation: ${recommendedTier}.`;
    
    // Auto map to domain ID
    const primaryDomain = selectedModules[0] || 'network';
    onSelectPlan(primaryDomain, scale, msg);
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 relative overflow-hidden">
      {/* Absolute glow background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left column: Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">Interactive AMC Designer</span>
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-100">Configure Your Corporate AMC</h3>
            <p className="text-sm text-slate-400 mt-1">
              Select your IT integration needs and security parameters to instantly map your enterprise Annual Maintenance Contract.
            </p>
          </div>

          {/* Org scale selection */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase">1. System Hardware Scale</label>
            <div className="grid grid-cols-3 gap-2">
              {(['sme', 'corporate', 'datacenter'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setScale(s)}
                  className={`py-2.5 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                    scale === s
                      ? 'border-cyan-500 bg-cyan-500/10 text-white'
                      : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {s === 'sme' && 'Branch (10-75)'}
                  {s === 'corporate' && 'Office (75-450)'}
                  {s === 'datacenter' && 'Datacenter (450+)'}
                </button>
              ))}
            </div>
          </div>

          {/* Response time selection */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase">2. On-Site Emergency Speed SLA</label>
            <div className="grid grid-cols-3 gap-2">
              {(['24h', '8h', '4h'] as const).map((sp) => (
                <button
                  key={sp}
                  onClick={() => setSpeed(sp)}
                  className={`py-2.5 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                    speed === sp
                      ? 'border-orange-500 bg-orange-500/10 text-white'
                      : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {sp === '24h' && '24-Hour Standard'}
                  {sp === '8h' && '8-Hour Next-Day'}
                  {sp === '4h' && '4-Hour Platinum'}
                </button>
              ))}
            </div>
          </div>

          {/* Hardware modules selection */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase">3. Covered Hardware Domains</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'compute', label: 'Compute & Storage' },
                { id: 'network', label: 'Network & Firewalls' },
                { id: 'surveillance', label: 'AI Surveillance/Gates' },
                { id: 'power', label: 'UPS & Climate Systems' },
              ].map((mod) => {
                const isSelected = selectedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    onClick={() => toggleModule(mod.id)}
                    className={`py-2 px-3 text-xs text-left rounded-lg border flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-slate-600 bg-slate-800 text-slate-100'
                        : 'border-slate-800 bg-slate-950/40 text-slate-500 hover:border-slate-800'
                    }`}
                  >
                    <span>{mod.label}</span>
                    <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                      isSelected ? 'bg-cyan-500 border-cyan-500 text-slate-950' : 'border-slate-700'
                    }`}>
                      {isSelected && (
                        <svg className="w-2.5 h-2.5 stroke-[3]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Interactive SLA Tier display output */}
        <div className="relative h-full flex flex-col justify-between">
          <div className={`border rounded-xl p-6 h-full flex flex-col justify-between transition-all duration-300 ${colorClass} ${glowClass}`}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider opacity-80">SLA ASSESSMENT DIAGNOSIS</span>
                <ShieldCheck className="w-5 h-5 opacity-90 animate-pulse" />
              </div>

              <div>
                <div className="text-[10px] uppercase font-mono opacity-60">RECOMMENDED TIER</div>
                <h4 className="text-2xl font-display font-bold leading-tight tracking-tight mt-0.5">{recommendedTier}</h4>
              </div>

              <div className="space-y-3 border-t border-slate-800/60 pt-4">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <Clock className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-slate-100">Response SLA Time:</span>
                    {speed === '4h' ? 'Within 4 hours on-site physical dispatch (24/7/365)' : speed === '8h' ? '8-hour business day on-site response (8x5)' : 'Next business day standby diagnostics'}
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <Layers className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-slate-100">Uptime Assurance Guarantee:</span>
                    {uptimeGoal} SLA compliance target
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-slate-100">Maintenance & Preventative:</span>
                    {maintenanceCycle} with thermal analysis
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-800/60">
              <button
                onClick={handleApply}
                className="w-full py-3 bg-slate-100 hover:bg-white text-slate-950 font-bold rounded-lg transition-colors shadow-lg cursor-pointer text-sm"
              >
                Apply SLA to Consultation Request
              </button>
              <div className="text-[10px] text-center text-slate-500 mt-2 font-mono uppercase">
                *Subject to pre-installation physical site survey
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
