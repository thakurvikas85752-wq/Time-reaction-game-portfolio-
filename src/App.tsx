import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Waves, 
  Monitor, 
  Layers, 
  Zap, 
  Smartphone, 
  Activity, 
  Timer, 
  ArrowRight,
  Code,
  Info,
  CheckCircle2,
  AlertCircle,
  Users,
  X,
  UserCheck,
  Heart,
  Play
} from 'lucide-react';

// --- Types ---
interface TeamMember {
  name: string;
  role: string;
  contribution: string;
  initials: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Patel Pari",
    role: "Hardware Systems Architect",
    contribution: "Led the physical fabrication and structural assembly of the IoT module, ensuring modular efficiency.",
    initials: "PP"
  },
  {
    name: "Gaurav Bhadoriya",
    role: "Embedded Systems Lead",
    contribution: "Architected the C++ firmware logic and developed the high-precision circuit schematics for sensor integration.",
    initials: "GB"
  },
  {
    name: "Mohannad Hasroumi",
    role: "Principal Design Director",
    contribution: "Defined the visual language of the mobile application and handled the ergonomic design of the physical interface.",
    initials: "MH"
  },
  {
    name: "Jaydeep Patel",
    role: "Cloud Data Architect",
    contribution: "Engineered the real-time synchronization layer and optimized the dashboard for ultra-low latency data visualization.",
    initials: "JP"
  }
];

interface ComponentInfo {
  id: string;
  name: string;
  icon: React.ReactNode;
  specs: string[];
  description: string;
  imageUrl?: string;
}

// --- Constants ---
const HARDWARE_COMPONENTS: ComponentInfo[] = [
  {
    id: 'arduino',
    name: 'Arduino Uno R3',
    icon: <Cpu className="w-8 h-8" />,
    specs: ['Microcontroller: ATmega328P', 'Operating Voltage: 5V', 'Digital I/O Pins: 14'],
    description: 'The high-performance industrial brain of the project, handling logic and timing with sub-microsecond precision.',
    imageUrl: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'ultrasonic',
    name: 'HC-SR04 Sensor',
    icon: <Waves className="w-8 h-8" />,
    specs: ['Range: 2cm – 400cm', 'Resolution: 0.3cm', 'Effectual Angle: < 15°'],
    description: 'Precision ultrasonic transducer that measures timing by bouncing high-frequency sound waves off a target.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'display',
    name: '16x2 I2C LCD',
    icon: <Monitor className="w-8 h-8" />,
    specs: ['Interface: I2C Serial', 'Capacity: 32 Characters', 'Backlight: High Contrast Blue'],
    description: 'High-contrast character display providing physical feedback of the reaction metrics and system logs.',
    imageUrl: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=1000'
  }
];

// --- Components ---

const TeamModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 translate-z-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-xl cursor-not-allowed"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-3xl bg-zinc-900 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh]"
          >
            <div className="absolute top-6 right-6 z-20">
              <button 
                onClick={onClose}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-110 active:scale-95 transition-all text-white cursor-pointer group"
                aria-label="Close Modal"
              >
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            <div className="p-8 md:p-12 overflow-y-auto no-scrollbar scroll-smooth">
              <div className="mb-12 pr-12">
                <h2 className="text-4xl font-bold tracking-tighter mb-3 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                  The Engineering Team
                </h2>
                <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em]">Precision Hardware x Modern Software</p>
              </div>

              <div className="grid gap-6">
                {TEAM_MEMBERS.map((member, i) => (
                  <motion.div 
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="group relative flex flex-col md:flex-row gap-8 p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/[0.02] transition-all duration-500"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-zinc-800 flex-shrink-0 flex items-center justify-center text-3xl font-bold text-zinc-600 group-hover:text-blue-500 group-hover:bg-zinc-700 transition-all duration-500 shadow-xl overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="relative">{member.initials}</span>
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3">
                        <h3 className="text-xl font-bold tracking-tight">{member.name}</h3>
                        <div className="inline-flex px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[9px] font-mono whitespace-nowrap self-start md:self-auto">
                          {member.role}
                        </div>
                      </div>
                      <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors">
                        {member.contribution}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 text-center">
                <button 
                  onClick={onClose}
                  className="px-10 py-4 bg-white text-black rounded-2xl font-bold hover:bg-blue-500 hover:text-white hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center gap-2 mx-auto"
                >
                  Return to Project
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Header = ({ onShowTeam }: { onShowTeam: () => void }) => (
  <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
          <Zap className="text-white w-5 h-5 fill-current" />
        </div>
        <span className="font-mono font-bold tracking-tighter text-xl text-white">TIME REACTION</span>
      </div>
      <nav className="flex gap-4 md:gap-8 items-center text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-400">
        <div className="hidden md:flex gap-8 items-center">
          <a href="#hardware" className="hover:text-blue-400 transition-colors">Hardware</a>
          <a href="#software" className="hover:text-blue-400 transition-colors">Software</a>
          <a href="#visualization" className="hover:text-blue-400 transition-colors">Visualization</a>
        </div>
        <button 
          onClick={onShowTeam}
          className="flex items-center gap-1.5 md:gap-2 text-white hover:text-blue-400 transition-colors cursor-pointer bg-white/5 px-3 py-1.5 rounded-full border border-white/10"
        >
          <Users className="w-3.5 h-3.5 md:w-4 md:h-4" /> <span className="md:inline">Team</span>
        </button>
        <button className="hidden sm:block px-4 py-2 bg-white text-black rounded hover:bg-blue-500 hover:text-white transition-all duration-300">
          Case Study
        </button>
      </nav>
    </div>
  </header>
);

const Hero = ({ onShowTeam }: { onShowTeam: () => void }) => (
  <section className="pt-32 pb-20 px-6 overflow-hidden relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)] pointer-events-none" />
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-mono mb-6 uppercase tracking-widest">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          IOT Project Showcase
        </div>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6 text-white">
          PRECISION <br />
          <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8">REACTION</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-lg mb-8 leading-relaxed">
          An IoT solution designed to measure human reflexes using ultrasonic detection, 
          synced with an Arduino Uno R3 for microsecond-level accuracy and a cloud-integrated mobile dashboard.
        </p>
        
        <div className="flex flex-wrap gap-4 mb-10">
          <button 
            onClick={onShowTeam}
            className="px-6 py-4 bg-blue-500 text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-blue-600 hover:scale-105 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            <Users className="w-5 h-5" />
            Meet the Team
          </button>
          <a 
            href="#visualization"
            className="px-6 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-white/10 transition-all font-sans"
          >
            <Zap className="w-5 h-5 text-blue-500" />
            Try Live Demo
          </a>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <Cpu className="text-blue-500" />
            <div>
              <div className="text-[10px] text-zinc-500 uppercase font-mono tracking-tighter">Controller</div>
              <div className="text-sm font-medium">Arduino Uno R3</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <Waves className="text-blue-500" />
            <div>
              <div className="text-[10px] text-zinc-500 uppercase font-mono tracking-tighter">Sensor</div>
              <div className="text-sm font-medium">Ultrasonic HC-SR04</div>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative"
      >
        <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700 shadow-2xl relative group">
          <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
             <div className="w-[80%] h-[80%] border-[2px] border-dashed border-blue-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
             <div className="w-[60%] h-[60%] border-[2px] border-dashed border-zinc-500/20 rounded-full absolute animate-[spin_15s_linear_infinite_reverse]" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl z-10"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="text-xs font-mono text-zinc-500">SYSTEM_READY</div>
                <div className="text-xs font-mono text-blue-500">ONLINE</div>
              </div>
              <div className="text-6xl font-mono text-center mb-2">245<span className="text-blue-500 uppercase text-xl ml-1">ms</span></div>
              <div className="text-[10px] text-center text-zinc-500 uppercase tracking-[0.2em]">Reaction Speed</div>
              <div className="mt-8 grid grid-cols-5 gap-1 h-8 items-end">
                {[40, 70, 45, 90, 65].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-blue-500/50 rounded-sm"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
        {/* Abstract Floating Elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/20 blur-3xl" />
      </motion.div>
    </div>
  </section>
);

const ComponentCard = ({ component, index }: { component: ComponentInfo; index: number; key?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group p-0 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition-all duration-500 flex flex-col h-full overflow-hidden"
    id={component.id}
  >
    <div className="relative h-48 overflow-hidden bg-white/5 flex items-center justify-center p-6">
      {component.imageUrl ? (
        <img 
          src={component.imageUrl} 
          alt={component.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
          <div className="text-zinc-600 group-hover:text-blue-500 transition-colors duration-500">
            {component.icon}
          </div>
        </div>
      )}
      <div className="absolute top-4 left-4 p-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 z-10">
        <div className="text-blue-400">
          {component.icon}
        </div>
      </div>
    </div>
    
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{component.name}</h3>
      <p className="text-zinc-500 text-sm mb-6 flex-grow leading-relaxed">{component.description}</p>
      
      <div className="space-y-2 pt-4 border-t border-zinc-800">
        {component.specs.map((spec, i) => (
          <div key={i} className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-500 transition-colors" />
            {spec}
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const ReactionGame = ({ onComplete }: { onComplete: (time: number) => void }) => {
  const [gameState, setGameState] = useState<'idle' | 'waiting' | 'active' | 'result' | 'cheated'>('idle');
  const [startTime, setStartTime] = useState(0);
  const [resultTime, setResultTime] = useState(0);
  const timerRef = React.useRef<any>(null);

  const startTest = () => {
    setGameState('waiting');
    const delay = Math.floor(Math.random() * 3000) + 2000; // 2-5 seconds
    timerRef.current = setTimeout(() => {
      setGameState('active');
      setStartTime(performance.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState('cheated');
    } else if (gameState === 'active') {
      const endTime = performance.now();
      const diff = Math.round(endTime - startTime);
      setResultTime(diff);
      setGameState('result');
      onComplete(diff);
    }
  };

  const reset = () => {
    setGameState('idle');
    setResultTime(0);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {gameState === 'idle' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="text-center"
          >
            <Zap className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Reflex Tester</h3>
            <p className="text-zinc-500 text-xs mb-6">Click when the screen turns GREEN</p>
            <button 
              onClick={startTest}
              className="px-8 py-3 bg-blue-500 rounded-xl font-bold hover:bg-blue-600 transition-colors"
            >
              Start Game
            </button>
          </motion.div>
        )}

        {gameState === 'waiting' && (
          <motion.div 
            key="waiting"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-zinc-900 cursor-pointer flex items-center justify-center"
            onClick={handleClick}
          >
            <div className="text-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping mx-auto" />
              <p className="mt-4 text-xs font-mono text-zinc-500 uppercase tracking-widest">Wait for it...</p>
            </div>
          </motion.div>
        )}

        {gameState === 'active' && (
          <motion.div 
            key="active"
            initial={{ opacity: 1 }}
            className="absolute inset-0 bg-green-500 cursor-pointer flex items-center justify-center"
            onClick={handleClick}
          >
            <div className="text-center text-black">
              <h2 className="text-4xl font-black italic tracking-tighter">CLICK NOW!</h2>
            </div>
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="text-6xl font-mono mb-2">{resultTime}<span className="text-blue-500 text-xl ml-1">ms</span></div>
            <p className="text-zinc-500 text-xs mb-8 uppercase tracking-widest">Reaction Time</p>
            <div className="flex gap-2 justify-center">
              <button 
                onClick={startTest}
                className="px-6 py-2 bg-blue-500 rounded-lg text-sm font-bold"
              >
                Try Again
              </button>
              <button 
                onClick={reset}
                className="px-6 py-2 bg-white/10 rounded-lg text-sm font-bold"
              >
                Menu
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'cheated' && (
          <motion.div 
            key="cheated"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-center px-6"
          >
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Too Early!</h3>
            <p className="text-zinc-500 text-xs mb-8 italic">You must wait for the signal.</p>
            <button 
              onClick={reset}
              className="px-8 py-3 bg-red-500/20 border border-red-500/50 text-red-500 rounded-xl font-bold"
            >
              Reset Timer
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AppMockup = () => {
  const [data, setData] = useState([245, 230, 267, 240, 225, 255]);
  const [speed, setSpeed] = useState(245);
  const [view, setView] = useState<'dashboard' | 'game'>('dashboard');

  const addTrial = (time: number) => {
    setData(prev => [...prev.slice(1), time]);
    setSpeed(Math.round([...data.slice(1), time].reduce((a, b) => a + b, 0) / 6));
  };

  return (
    <section className="py-24 px-6 bg-zinc-950 relative" id="visualization">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-mono text-blue-500 uppercase tracking-widest mb-4">Interactive Demo</h2>
          <div className="text-4xl md:text-5xl font-bold tracking-tight">Try the Experience</div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <Activity className="w-6 h-6 text-zinc-700" />
              </div>
              <h4 className="text-2xl font-bold mb-4">Precision Logic Simulator</h4>
              <p className="text-zinc-400 leading-relaxed mb-8">
                We've built a web-based simulator to demonstrate the latency handling of our Arduino firmware. 
                Use the mobile mockup to test your actual reaction time and see how the data is processed in real-time.
              </p>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                <Info className="text-blue-500 flex-shrink-0" />
                <p className="text-xs text-zinc-400">
                  <span className="text-white font-bold underline decoration-blue-500/30">Note:</span> On hardware, the Arduino calculates timing at the interrupt level, ensuring sub-1ms jitter that exceeds typical browser performance.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                <Activity className="text-blue-500 mb-4" />
                <div className="text-2xl font-bold">Interrupt</div>
                <div className="text-[10px] uppercase font-mono text-zinc-500">Mechanism</div>
              </div>
              <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                <Smartphone className="text-blue-500 mb-4" />
                <div className="text-2xl font-bold">API</div>
                <div className="text-[10px] uppercase font-mono text-zinc-500">Live Feedback</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            {/* Phone Mockup */}
            <div className="w-[320px] h-[610px] rounded-[3rem] bg-zinc-900 border-[8px] border-zinc-800 shadow-[0_0_100px_rgba(59,130,246,0.1)] relative overflow-hidden ring-1 ring-white/5">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-2xl z-20" />
              <div className="p-6 h-full flex flex-col bg-black relative">
                <AnimatePresence mode="wait">
                  {view === 'dashboard' ? (
                    <motion.div 
                      key="dashboard"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="h-full flex flex-col"
                    >
                      <div className="mt-8 flex justify-between items-center mb-8">
                        <div>
                          <div className="text-[10px] text-zinc-500 uppercase font-mono">Profile Dashboard</div>
                          <div className="text-lg font-bold">Gaurav Bhadoriya</div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden border border-white/10" />
                      </div>

                      <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 mb-6">
                        <div className="text-[10px] text-zinc-500 uppercase font-mono mb-4 text-center">Rolling Average</div>
                        <div className="text-5xl font-mono text-center flex items-baseline justify-center">
                          {scoreWithTrend(speed, data)}
                        </div>
                      </div>

                      <div className="flex-grow space-y-3 overflow-y-auto no-scrollbar pb-4">
                        {data.map((val, i) => (
                          <motion.div 
                            key={`${i}-${val}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-3 rounded-xl bg-zinc-900/30 border border-white/5 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${val < speed ? 'bg-green-500' : 'bg-blue-500'}`} />
                              <div className="text-xs text-zinc-400">Event #{i + 1}</div>
                            </div>
                            <div className="font-mono text-xs">{val}ms</div>
                          </motion.div>
                        )).reverse()}
                      </div>

                      <button 
                        onClick={() => setView('game')}
                        className="mt-4 w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-2"
                      >
                        <Zap className="w-4 h-4 fill-current" />
                        START TRIAL
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="game"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="h-full flex flex-col"
                    >
                      <div className="mt-8 flex items-center justify-between mb-4">
                        <button onClick={() => setView('dashboard')} className="text-zinc-500 font-mono text-[10px] uppercase flex items-center gap-1">
                          <ArrowRight className="w-3 h-3 rotate-180" /> Back
                        </button>
                        <div className="text-[10px] font-mono text-blue-500">H/W SIMULATOR</div>
                      </div>
                      <div className="flex-grow bg-zinc-900/40 rounded-3xl border border-white/5 overflow-hidden">
                        <ReactionGame onComplete={(t) => {
                          addTrial(t);
                          // Optionally switch back after a delay
                        }} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const scoreWithTrend = (speed: number, data: number[]) => {
  const last = data[data.length - 1];
  const isBetter = last < speed;
  return (
    <>
      {speed}
      <span className="text-blue-500 text-lg ml-1">ms</span>
      <div className={`text-[10px] ml-2 ${isBetter ? 'text-green-500' : 'text-blue-400 opacity-60'}`}>
        {isBetter ? '↑ Improving' : '• Stable'}
      </div>
    </>
  );
};

const VideoSection = () => {
  return (
    <section className="py-24 px-6 bg-zinc-950 relative overflow-hidden" id="video">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-mono mb-4 uppercase tracking-[0.2em]">
            <Play className="w-3 h-3 fill-current" />
            Project Showcase
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            WATCH THE <span className="text-blue-500 italic">DEMO</span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl leading-relaxed">
            Experience the full potential of our hardware-to-cloud ecosystem. Click below to view the working demonstration in high-resolution.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group outline outline-1 outline-white/10 rounded-[2.5rem] overflow-hidden bg-zinc-900 aspect-video shadow-2xl"
        >
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
          >
            <source src="https://videos.pexels.com/video-files/3129671/3129671-uhd_3840_2160_30fps.mp4" type="video/mp4" />
          </video>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="absolute top-6 right-6 px-3 py-1 bg-blue-500 rounded-full text-[10px] font-bold text-white shadow-lg animate-pulse"
            >
              EXTERNAL SHOWCASE
            </motion.div>

            <a 
              href="https://play.google.com/store" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-24 h-24 rounded-full bg-blue-500/90 backdrop-blur-sm text-white flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.5)] z-10 group/btn relative cursor-pointer"
            >
              <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20" />
              <Play className="w-10 h-10 fill-current ml-1" />
            </a>
            <div className="mt-8 text-center px-6">
              <h4 className="text-xl font-bold tracking-tight mb-2">Redirect to Full Demo</h4>
              <p className="text-zinc-400 text-sm font-mono uppercase tracking-widest">Opening External Source • 4K Resolution</p>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-4">
               <div className="flex flex-col">
                 <div className="text-[10px] text-blue-500 font-mono">SIGNAL_STRENGTH</div>
                 <div className="flex gap-0.5 mt-1">
                   {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-2 bg-blue-500/50 rounded-full" />)}
                 </div>
               </div>
            </div>
            <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              Encryption: 256-bit AES
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProcessSection = () => (
  <section className="py-24 px-6 border-t border-zinc-900" id="software">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
           <div className="flex items-center gap-4 mb-8">
             <div className="px-3 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-mono">FIRMWARE</div>
             <div className="h-px flex-grow bg-zinc-800" />
           </div>
           <h2 className="text-4xl font-bold mb-6 tracking-tight">The Algorithm of Reflex</h2>
           <p className="text-zinc-400 leading-relaxed mb-8">
             The system utilizes the HC-SR04 ultrasonic sensor with a custom C++ library for the Arduino environment. 
             By calculating the "Time of Flight" of sound waves, we can detect an object's introduction into a 
             specified field with a resolution of 16 microseconds.
           </p>

           <div className="space-y-6">
             <div className="flex gap-4">
               <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-mono">01</div>
               <div>
                  <div className="font-bold mb-1">Pulse Emission</div>
                  <div className="text-xs text-zinc-500">Arduino sends a 10µs High pulse to the Trig pin.</div>
               </div>
             </div>
             <div className="flex gap-4">
               <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-mono">02</div>
               <div>
                  <div className="font-bold mb-1">Object Detection</div>
                  <div className="text-xs text-zinc-500">Sonic burst reflects off the target and is captured by the Echo pin.</div>
               </div>
             </div>
             <div className="flex gap-4">
               <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-mono">03</div>
               <div>
                  <div className="font-bold mb-1">Time Calculation</div>
                  <div className="text-xs text-zinc-500">Distance = (HighTime * SoundSpeed) / 2. Synced via mobile API.</div>
               </div>
             </div>
           </div>
        </div>

        <div className="relative">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 font-mono text-sm overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              <div className="ml-2 text-zinc-500 text-[10px]">TIME_REACTION.INO</div>
            </div>
            <pre className="text-blue-500 leading-relaxed overflow-x-auto">
{`const int trigPin = 9;
const int echoPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH);
  long distance = duration * 0.034 / 2;

  if (distance < 20) {
    // TRIGGER_REACTION
    Serial.println(duration);
  }
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SpecsGrid = () => (
    <section className="py-24 px-6 relative" id="hardware">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-xs font-mono text-blue-500 uppercase tracking-widest mb-4">The Stack</h2>
            <div className="text-4xl md:text-5xl font-bold tracking-tight">Core Hardware Assembly</div>
          </div>
          <p className="text-zinc-400 max-w-sm text-sm">
            Engineered with original components for reliable voltage management and sensor accuracy across all prototyping stages.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HARDWARE_COMPONENTS.map((comp, i) => (
            <ComponentCard key={comp.id} component={comp} index={i} />
          ))}
        </div>
      </div>
    </section>
);

const Footer = () => (
  <footer className="py-12 bg-black border-t border-zinc-900">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-2 opacity-50">
        <Cpu className="w-5 h-5" />
        <span className="font-mono text-xs uppercase tracking-widest">Time Reaction x Arduino</span>
      </div>
      <div className="text-zinc-600 text-[10px] font-mono uppercase tracking-[0.2em]">
        © 2026 Developed by Gaurav Bhadoriya • IoT Prototyping Finalist
      </div>
      <div className="flex gap-6 uppercase font-mono text-[10px] tracking-widest">
        <a href="#" className="hover:text-blue-500">Github</a>
        <a href="#" className="hover:text-blue-500">LinkedIn</a>
        <a href="#" className="hover:text-blue-500">Documentation</a>
      </div>
    </div>
  </footer>
);


export default function App() {
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500 selection:text-white font-sans scroll-smooth">
      <Header onShowTeam={() => setIsTeamModalOpen(true)} />
      <TeamModal isOpen={isTeamModalOpen} onClose={() => setIsTeamModalOpen(false)} />
      <Hero onShowTeam={() => setIsTeamModalOpen(true)} />
      <SpecsGrid />
      <ProcessSection />
      <VideoSection />
      <AppMockup />
      
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center p-12 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 shadow-[0_0_100px_rgba(59,130,246,0.3)]">
           <Zap className="w-12 h-12 mx-auto mb-6 text-white animate-pulse" />
           <h2 className="text-4xl font-bold mb-6 tracking-tight">Ready to test your reflexes?</h2>
           <p className="text-blue-100 mb-8 max-w-lg mx-auto">
             Collaborate with our team or get the firmware source code to build your own reaction timer using Arduino Uno R3.
           </p>
           <div className="flex flex-wrap justify-center gap-4">
             <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform">
               <ArrowRight className="w-5 h-5" />
               Get Source Code
             </button>
             <button 
               onClick={() => setIsTeamModalOpen(true)}
               className="px-8 py-4 bg-black text-white font-bold rounded-2xl hover:bg-white/10 transition-colors flex items-center gap-2"
             >
               <Users className="w-4 h-4" />
               Meet the Team
             </button>
           </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-zinc-950 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-[2rem] bg-zinc-900 border border-white/5 shadow-2xl flex flex-col items-center gap-4 text-center max-w-lg"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-blue-500 font-bold text-2xl border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
            SAL
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">SAL Institute of Technology and Research</h3>
            <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em]">(SALITER)</p>
          </div>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-4" />
          <p className="text-zinc-500 text-xs italic mt-2">Ahmedabad, Gujarat</p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
