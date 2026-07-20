import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Server,
  Zap,
  Cpu,
  Activity,
  Fan,
  Thermometer,
  ShieldCheck,
  BatteryCharging,
  Gauge,
  Sliders,
  Terminal,
  Play,
  Pause,
  AlertTriangle,
  RefreshCw,
  Power,
  RotateCcw
} from 'lucide-react';

interface TerminalLog {
  time: string;
  type: 'OK' | 'WARN' | 'INFO' | 'SEC';
  message: string;
}

export default function RoomConsole() {
  const [activeTab, setActiveTab] = useState<'server' | 'power'>('server');

  // SERVER ROOM STATE
  const [activeRacks, setActiveRacks] = useState<number>(4);
  const [networkLoad, setNetworkLoad] = useState<number>(4.5); // Gbps (1 - 10)
  const [isLogStreaming, setIsLogStreaming] = useState<boolean>(true);
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // POWER ROOM STATE
  const [gridVoltage, setGridVoltage] = useState<number>(230); // Volts (150 - 280)
  const [criticalLoad, setCriticalLoad] = useState<number>(35); // kW (5 - 80)
  const [batteryCharge, setBatteryCharge] = useState<number>(100);
  const [isEpoTriggered, setIsEpoTriggered] = useState<boolean>(false);

  // Auto-generate logs for Server Room
  useEffect(() => {
    // Generate initial logs
    const initialLogs: TerminalLog[] = [
      { time: '13:40:02', type: 'INFO', message: 'Hyper-V Cluster Node 01 initialized successfully.' },
      { time: '13:40:15', type: 'OK', message: 'FortiGate IPS policies loaded. 18,249 rules active.' },
      { time: '13:41:00', type: 'INFO', message: 'VMware vSphere DRS triggered: balancing active compute nodes.' },
      { time: '13:41:22', type: 'SEC', message: 'SSL Deep Packet Inspection active on VLAN 10.' },
      { time: '13:42:01', type: 'OK', message: 'SAN over Fiber Channel connected. Speed: 32Gbps.' }
    ];
    setLogs(initialLogs);
  }, []);

  // Server Room Log Streamer
  useEffect(() => {
    if (!isLogStreaming || activeTab !== 'server' || isEpoTriggered) return;

    const phrases = [
      { type: 'OK', message: 'VLAN 20 core routing switch backbone link negotiated at 10G.' },
      { type: 'INFO', message: 'BGP peering with Tier-1 upstream ISP active & redundant.' },
      { type: 'SEC', message: 'DDoS mitigation system: normal baseline established.' },
      { type: 'INFO', message: 'Active cooling unit fan speed optimized to maintain 21°C ambient.' },
      { type: 'OK', message: 'Daily differential backup verification completed on SAN Target B.' },
      { type: 'INFO', message: 'UPS telemetry status check: clean sine-wave output verified.' },
      { type: 'WARN', message: 'Transient load spike detected on Rack 03 chassis. Automatically distributed.' },
      { type: 'SEC', message: 'RADIUS Authentication server verified LDAP group sync successfully.' }
    ];

    const interval = setInterval(() => {
      const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      
      setLogs((prev) => {
        const updated = [...prev, { time: timeStr, type: randomPhrase.type as any, message: randomPhrase.message }];
        // Keep max 20 logs
        return updated.slice(-20);
      });
    }, 2800);

    return () => clearInterval(interval);
  }, [isLogStreaming, activeTab, isEpoTriggered]);

  // Auto scroll terminal logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Power Room Battery Auto-drain simulation if utility grid fails
  useEffect(() => {
    const isUtilityOff = gridVoltage < 190 || gridVoltage > 255;
    
    if (isUtilityOff) {
      const interval = setInterval(() => {
        setBatteryCharge((prev) => {
          if (prev <= 0) return 0;
          const drainRate = (criticalLoad / 20); // Faster drain for higher loads
          return Math.max(0, Math.round((prev - drainRate) * 10) / 10);
        });
      }, 1000);
      return () => clearInterval(interval);
    } else {
      // Recharge battery slowly
      const interval = setInterval(() => {
        setBatteryCharge((prev) => {
          if (prev >= 100) return 100;
          return Math.min(100, prev + 1);
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [gridVoltage, criticalLoad]);

  // Calculate dynamic metrics
  // Server Room
  const cpuTemp = Math.round(32 + activeRacks * 2.5 + networkLoad * 2.8);
  const totalPowerDraw = Math.round((activeRacks * 0.95 + networkLoad * 0.4) * 10) / 10;
  const fanSpeed = Math.round(1800 + networkLoad * 550);

  // Power Room
  const isUtilityOnline = gridVoltage >= 190 && gridVoltage <= 255 && !isEpoTriggered;
  const systemEfficiency = isEpoTriggered ? 0 : Math.round(97.5 - (criticalLoad * 0.04));
  const runtimeMinutes = Math.round((batteryCharge * 12) / (criticalLoad / 30 + 1));

  const resetAll = () => {
    setActiveRacks(4);
    setNetworkLoad(4.5);
    setGridVoltage(230);
    setCriticalLoad(35);
    setBatteryCharge(100);
    setIsEpoTriggered(false);
  };

  return (
    <div className="w-full bg-slate-950/60 border border-slate-900 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-slate-950 opacity-40 grid-lines pointer-events-none" />
      <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[140px] pointer-events-none transition-all duration-700 ${
        activeTab === 'server' ? 'bg-cyan-500/5' : 'bg-orange-500/5'
      }`} />

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-900 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-cyan-400" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
              Live Infrastructure Dashboard
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-display font-extrabold text-white mt-1">
            Unified Facility Integration Console
          </h3>
          <p className="text-slate-400 text-xs mt-1">
            Simulate and monitor turnkey operations live from the server room to the power room.
          </p>
        </div>

        {/* Global Reset Button */}
        <button
          onClick={resetAll}
          className="self-start md:self-center flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white rounded-lg border border-slate-800 hover:border-slate-700 text-xs font-mono transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* ROOM TAB SWITCHER - Glowing Design */}
      <div className="flex p-1 bg-slate-950/80 border border-slate-900 rounded-2xl max-w-xl mx-auto my-8 relative z-10">
        <button
          onClick={() => setActiveTab('server')}
          className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-mono tracking-wider uppercase transition-all duration-300 relative ${
            activeTab === 'server'
              ? 'text-cyan-400 bg-slate-900 border border-cyan-500/20 shadow-lg shadow-cyan-500/5'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Server className={`w-4 h-4 ${activeTab === 'server' ? 'text-cyan-400' : 'text-slate-500'}`} />
          <span>🖥️ Server Room</span>
          {activeTab === 'server' && (
            <motion.span
              layoutId="activeGlow"
              className="absolute bottom-1 w-8 h-[2px] bg-cyan-400 rounded-full"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab('power')}
          className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-mono tracking-wider uppercase transition-all duration-300 relative ${
            activeTab === 'power'
              ? 'text-orange-400 bg-slate-900 border border-orange-500/20 shadow-lg shadow-orange-500/5'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className={`w-4 h-4 ${activeTab === 'power' ? 'text-orange-400' : 'text-slate-500'}`} />
          <span>⚡ Power Room</span>
          {activeTab === 'power' && (
            <motion.span
              layoutId="activeGlow"
              className="absolute bottom-1 w-8 h-[2px] bg-orange-400 rounded-full"
            />
          )}
        </button>
      </div>

      {/* CONSOLE VIEWPORTS */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'server' ? (
            <motion.div
              key="server-room"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column: Interactive Telemetry Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl space-y-6">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-900/80">
                    <Sliders className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                      Interactive Simulation Inputs
                    </span>
                  </div>

                  {/* Slider 1: Active Racks */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-400 font-medium">Active Server Racks</label>
                      <span className="font-mono text-cyan-400 font-bold bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/10">
                        {activeRacks} / 8 Racks
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="8"
                      value={activeRacks}
                      onChange={(e) => setActiveRacks(parseInt(e.target.value))}
                      className="w-full accent-cyan-400 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
                      disabled={isEpoTriggered}
                    />
                    <p className="text-[10px] text-slate-500 font-mono">
                      Simulates physical cluster density and baseline thermal generation.
                    </p>
                  </div>

                  {/* Slider 2: Network Traffic throughput */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-400 font-medium">Core Network Throughput</label>
                      <span className="font-mono text-cyan-400 font-bold bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/10">
                        {networkLoad.toFixed(1)} Gbps
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="10.0"
                      step="0.5"
                      value={networkLoad}
                      onChange={(e) => setNetworkLoad(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
                      disabled={isEpoTriggered}
                    />
                    <p className="text-[10px] text-slate-500 font-mono">
                      Simulates real-time core switch routing, packet inspect packet-rate and VM processing demand.
                    </p>
                  </div>
                </div>

                {/* Micro Animated Racks Indicator */}
                <div className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-3">
                    Active Rack Chassis LED Telemetry
                  </span>
                  <div className="grid grid-cols-4 gap-3">
                    {Array.from({ length: 8 }).map((_, idx) => {
                      const isActive = idx < activeRacks && !isEpoTriggered;
                      return (
                        <div
                          key={idx}
                          className={`border rounded-xl p-3 flex flex-col items-center justify-between transition-all duration-300 ${
                            isActive
                              ? 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400 shadow-md shadow-cyan-500/5'
                              : 'border-slate-900 bg-slate-950/40 text-slate-600'
                          }`}
                        >
                          <span className="text-[9px] font-mono font-bold">RACK {idx + 1}</span>
                          <span
                            className={`w-2 h-2 rounded-full mt-2 transition-all duration-300 ${
                              isActive ? 'bg-emerald-500 animate-pulse shadow-glow-green' : 'bg-slate-800'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Telemetry Gauges & Terminal */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Gauge Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Gauge 1: CPU Temperature */}
                  <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Core CPU Temp</span>
                      <Thermometer className={`w-4 h-4 ${cpuTemp > 50 ? 'text-red-400' : 'text-cyan-400'}`} />
                    </div>
                    <div className="mt-4">
                      <span className={`text-2xl font-display font-extrabold tracking-tight ${
                        cpuTemp > 52 ? 'text-red-400' : cpuTemp > 45 ? 'text-orange-400' : 'text-white'
                      }`}>
                        {isEpoTriggered ? '0' : cpuTemp}°C
                      </span>
                      {/* Color Bar indicator */}
                      <div className="w-full bg-slate-950 h-1 rounded-full mt-2 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            cpuTemp > 52 ? 'bg-red-500' : cpuTemp > 45 ? 'bg-orange-500' : 'bg-cyan-400'
                          }`}
                          style={{ width: isEpoTriggered ? '0%' : `${Math.min(100, (cpuTemp / 80) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase">
                      {isEpoTriggered ? 'OFFLINE' : cpuTemp > 52 ? '⚠️ THERMAL WARN' : '🟢 COOLING OPTIMAL'}
                    </span>
                  </div>

                  {/* Gauge 2: Fan Speed */}
                  <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Hot-Swap Fan Speed</span>
                      <Fan className={`w-4 h-4 text-cyan-400 ${isEpoTriggered ? '' : 'animate-spin'}`} style={{ animationDuration: isEpoTriggered ? '0s' : `${10 / (fanSpeed / 1000)}s` }} />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-display font-extrabold text-white tracking-tight">
                        {isEpoTriggered ? '0' : fanSpeed.toLocaleString()} <span className="text-xs text-slate-500 font-normal">RPM</span>
                      </span>
                      <div className="w-full bg-slate-950 h-1 rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-cyan-400 transition-all duration-500"
                          style={{ width: isEpoTriggered ? '0%' : `${Math.min(100, (fanSpeed / 8000) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase">
                      {isEpoTriggered ? 'OFFLINE' : 'AUTOMATED CLIMATE CORRELATION'}
                    </span>
                  </div>

                  {/* Gauge 3: Total Load */}
                  <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Est. Power Load</span>
                      <Activity className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-display font-extrabold text-white tracking-tight">
                        {isEpoTriggered ? '0.0' : totalPowerDraw.toFixed(1)} <span className="text-xs text-slate-500 font-normal">kW</span>
                      </span>
                      <div className="w-full bg-slate-950 h-1 rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-cyan-400 transition-all duration-500"
                          style={{ width: isEpoTriggered ? '0%' : `${Math.min(100, (totalPowerDraw / 15) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase">
                      {isEpoTriggered ? 'STANDBY' : 'MEASURED AT DISTRIBUTION PANEL'}
                    </span>
                  </div>
                </div>

                {/* Linux Terminal Logs stream */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 md:p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-900 mb-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
                      <span className="font-mono text-slate-400">root@nirmal-datacore:~# live_telemetry_feed</span>
                    </div>

                    {/* Pause/Play Stream Button */}
                    <button
                      onClick={() => setIsLogStreaming(!isLogStreaming)}
                      className="flex items-center gap-1 px-2.5 py-1 bg-slate-900 hover:bg-slate-850 rounded border border-slate-800 text-[10px] font-mono text-slate-300 hover:text-white transition-colors"
                    >
                      {isLogStreaming ? (
                        <>
                          <Pause className="w-3 h-3 text-cyan-400" />
                          <span>Pause Feed</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 text-emerald-400 animate-pulse" />
                          <span>Stream Feed</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Terminal log panel */}
                  <div
                    ref={logContainerRef}
                    className="h-44 overflow-y-auto font-mono text-[11px] leading-relaxed space-y-2.5 pr-2 custom-scrollbar"
                  >
                    {isEpoTriggered ? (
                      <div className="text-red-500 font-bold flex flex-col items-center justify-center h-full gap-2">
                        <AlertTriangle className="w-8 h-8 animate-bounce text-red-500" />
                        <span>[CRITICAL] SIMULATOR FORCED SHUTDOWN DECLARED VIA EPO INTERFACE</span>
                        <span className="text-slate-500 text-[10px] font-normal">All hypervisors offline. Core database locked safely.</span>
                      </div>
                    ) : (
                      logs.map((log, index) => {
                        const typeColors = {
                          OK: 'text-emerald-400 font-bold',
                          WARN: 'text-orange-400 font-bold',
                          INFO: 'text-blue-400 font-semibold',
                          SEC: 'text-cyan-400 font-bold'
                        };

                        return (
                          <div key={index} className="text-slate-300 hover:bg-slate-900/60 p-1 rounded transition-colors flex items-start gap-2.5">
                            <span className="text-slate-600 shrink-0">[{log.time}]</span>
                            <span className={`shrink-0 ${typeColors[log.type]}`}>{log.type}</span>
                            <span className="text-slate-300 leading-snug">{log.message}</span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ) : (
            <motion.div
              key="power-room"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column: Interactive Power Telemetry Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl space-y-6">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-900/80">
                    <Sliders className="w-4 h-4 text-orange-400" />
                    <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                      Power Input Regulators
                    </span>
                  </div>

                  {/* Slider 1: Grid Input Voltage */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-400 font-medium">Utility Grid Voltage</label>
                      <span className={`font-mono font-bold px-2 py-0.5 rounded border ${
                        !isUtilityOnline ? 'text-red-400 bg-red-500/5 border-red-500/20 animate-pulse' : 'text-orange-400 bg-orange-500/5 border-orange-500/10'
                      }`}>
                        {gridVoltage} V AC
                      </span>
                    </div>
                    <input
                      type="range"
                      min="150"
                      max="280"
                      value={gridVoltage}
                      onChange={(e) => setGridVoltage(parseInt(e.target.value))}
                      className="w-full accent-orange-400 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
                      disabled={isEpoTriggered}
                    />
                    <div className="flex justify-between text-[9px] font-mono text-slate-500">
                      <span>150V (Brownout)</span>
                      <span className="text-emerald-500">220V - 240V (Safe Grid)</span>
                      <span>280V (Surge Peak)</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">
                      Simulates Indian electrical grid shifts. Brownouts (&lt;190V) or spikes (&gt;255V) trigger instant solid-state transfer to active double-conversion backup!
                    </p>
                  </div>

                  {/* Slider 2: Critical Load */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-400 font-medium">Connected Critical Load</label>
                      <span className="font-mono text-orange-400 font-bold bg-orange-500/5 px-2 py-0.5 rounded border border-orange-500/10">
                        {criticalLoad} kW
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="80"
                      value={criticalLoad}
                      onChange={(e) => setCriticalLoad(parseInt(e.target.value))}
                      className="w-full accent-orange-400 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
                      disabled={isEpoTriggered}
                    />
                    <p className="text-[10px] text-slate-500 font-mono">
                      Simulates demand in server virtualization stacks, smart central cameras, and baseline systems.
                    </p>
                  </div>
                </div>

                {/* Emergency Power Off (EPO) Interactive Trigger */}
                <div className="bg-red-950/20 border border-red-900/40 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400 animate-pulse" />
                    <div>
                      <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
                        EMERGENCY POWER OFF (EPO)
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Trigger simulated instant isolate shutdown to protect sensitive structural layers.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsEpoTriggered(!isEpoTriggered)}
                    className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 border cursor-pointer ${
                      isEpoTriggered
                        ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500 shadow-lg'
                        : 'bg-red-600/90 hover:bg-red-500 text-white border-red-500 shadow-md shadow-red-500/10'
                    }`}
                  >
                    <Power className="w-4 h-4 animate-pulse" />
                    <span>{isEpoTriggered ? 'Re-Engage Power Simulator' : 'ACTIVATE EPO TRIGGER'}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Dynamic Visual Gauges & Live UPS telemetry */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Visual Indicators Header */}
                <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-500 ${
                  isEpoTriggered
                    ? 'border-red-900 bg-red-950/20'
                    : !isUtilityOnline
                    ? 'border-orange-500/30 bg-orange-500/5 animate-pulse'
                    : 'border-emerald-500/20 bg-emerald-500/5'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${
                      isEpoTriggered
                        ? 'bg-red-500/10 text-red-400'
                        : !isUtilityOnline
                        ? 'bg-orange-500/10 text-orange-400'
                        : 'bg-emerald-500/10 text-emerald-400'
                    }`}>
                      <BatteryCharging className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase block">Active Power Inverter Path</span>
                      <span className={`text-sm font-mono font-bold ${
                        isEpoTriggered
                          ? 'text-red-500'
                          : !isUtilityOnline
                          ? 'text-orange-400'
                          : 'text-emerald-400'
                      }`}>
                        {isEpoTriggered
                          ? '☠️ EMERGENCY DISCONNECTED'
                          : !isUtilityOnline
                          ? '⚡ DOUBLE-CONVERSION BATTERY ACTIVE (ISOLATED)'
                          : '🟢 UTILITY MAINS ACTIVE (STABLE ONLINE)'}
                      </span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono px-3 py-1 rounded-full border ${
                    isEpoTriggered
                      ? 'border-red-500 text-red-400'
                      : !isUtilityOnline
                      ? 'border-orange-500 text-orange-400'
                      : 'border-emerald-500 text-emerald-400'
                  }`}>
                    {isEpoTriggered ? 'SHUTDOWN' : !isUtilityOnline ? 'DISCHARGING' : 'GRID BYPASS STABLE'}
                  </span>
                </div>

                {/* Gauges Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Gauge 1: Battery Capacity */}
                  <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">UPS Battery Bank</span>
                      <BatteryCharging className="w-4 h-4 text-orange-400 animate-pulse" />
                    </div>
                    <div className="mt-4">
                      <span className={`text-2xl font-display font-extrabold tracking-tight ${
                        batteryCharge < 40 ? 'text-red-400' : 'text-white'
                      }`}>
                        {isEpoTriggered ? '0' : batteryCharge}%
                      </span>
                      <div className="w-full bg-slate-950 h-1 rounded-full mt-2 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            batteryCharge < 40 ? 'bg-red-500' : 'bg-orange-400'
                          }`}
                          style={{ width: isEpoTriggered ? '0%' : `${batteryCharge}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase">
                      {isEpoTriggered ? 'OFFLINE' : !isUtilityOnline ? `🔋 ~${runtimeMinutes} MINS LEFT` : '⚡ FLOAT CHARGE VERIFIED'}
                    </span>
                  </div>

                  {/* Gauge 2: Inverter Efficiency */}
                  <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Power Efficiency</span>
                      <Gauge className="w-4 h-4 text-orange-400" />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-display font-extrabold text-white tracking-tight">
                        {isEpoTriggered ? '0.0' : systemEfficiency.toFixed(1)}%
                      </span>
                      <div className="w-full bg-slate-950 h-1 rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-orange-400 transition-all duration-500"
                          style={{ width: isEpoTriggered ? '0%' : `${systemEfficiency}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase">
                      {isEpoTriggered ? 'OFFLINE' : '🟢 HIGH-TIER ECO MODE'}
                    </span>
                  </div>

                  {/* Gauge 3: Dynamic Sine Wave Waveform simulation */}
                  <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Waveform Harmonics</span>
                      <Activity className="w-4 h-4 text-orange-400" />
                    </div>
                    <div className="mt-3 flex items-center justify-center h-10 overflow-hidden relative">
                      {isEpoTriggered ? (
                        <div className="w-full h-[1px] bg-red-500" />
                      ) : (
                        <svg className="w-full h-8 overflow-visible stroke-orange-400 fill-none stroke-2" viewBox="0 0 100 20">
                          <path d="M 0 10 Q 12.5 -5 25 10 T 50 10 T 75 10 T 100 10" />
                          <path d="M 0 10 Q 12.5 -5 25 10 T 50 10 T 75 10 T 100 10" className="opacity-40 translate-x-2" />
                        </svg>
                      )}
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase">
                      {isEpoTriggered ? 'DEAD FLATLINE' : 'SINE WAVE: &lt;1.8% THD'}
                    </span>
                  </div>
                </div>

                {/* Explanatory callout for Double Conversion power systems */}
                <div className="bg-slate-950 border border-slate-900/80 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-orange-400" />
                    <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
                      Turnkey Power Integration Framework
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Our power integrations employ solid-state online double-conversion, converting dirty utility grid AC power to DC, then reconstructing an exact clean sine-wave AC voltage for server racks. This completely isolates equipment from transients, drops, surges, or phase losses.
                  </p>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
