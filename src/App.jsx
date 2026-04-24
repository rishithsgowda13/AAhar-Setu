import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Eye, 
  Settings, 
  Target, 
  Zap, 
  Shield, 
  Globe, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Cpu,
  Layers,
  ChevronRight,
  Menu,
  X,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';

// --- Sub-components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-lg py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-sky-500 rounded-lg group-hover:rotate-12 transition-transform">
            <Eye size={24} color="white" />
          </div>
          <span className="text-2xl font-bold tracking-tighter">EYEP</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#problem" className="hover:text-white transition-colors">Problem</a>
          <a href="#solution" className="hover:text-white transition-colors">Technology</a>
          <a href="#demo" className="hover:text-white transition-colors">Demo</a>
          <a href="#roadmap" className="hover:text-white transition-colors">Roadmap</a>
          <button className="btn-primary py-2 px-6 text-sm">Join Waitlist</button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#problem" className="text-lg">Problem</a>
              <a href="#solution" className="text-lg">Technology</a>
              <a href="#demo" className="text-lg">Demo</a>
              <button className="btn-primary w-full">Join Waitlist</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold mb-6">
            <Zap size={14} />
            <span>THE FUTURE OF COMPUTATIONAL VISION</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
            Displays Should <br />
            <span className="text-gradient">Adapt to You</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
            2.7 billion people rely on corrective lenses. 
            EYEP brings personalized clarity directly to your screen through real-time computational rendering.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-2">
              Try Demo <ChevronRight size={18} />
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Play size={18} /> Watch How It Works
            </button>
          </div>
        </motion.div>

        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="relative z-10 glass-card p-4 overflow-hidden group">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800">
               <img 
                src="/hero_display_correction_1777058338683.png" 
                alt="EYEP Display Correction" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent pointer-events-none" />
              
              {/* Overlay UI elements */}
              <div className="absolute top-4 left-4 p-3 glass-panel border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Target size={16} color="white" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Vision Engine</div>
                    <div className="text-xs font-bold">Calibration Active</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 blur-[80px] rounded-full animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-sky-500/20 blur-[100px] rounded-full animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

const Problem = () => {
  const stats = [
    { label: 'Need vision correction', value: '2.7B+', icon: Globe },
    { label: 'Digital eye strain', value: '80%', icon: AlertCircle },
  ];

  return (
    <section id="problem" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">The Problem Isn’t Vision — <br /><span className="text-slate-500">It’s Screens</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Screens assume perfect vision, but humans don't. This mismatch causes constant strain and dependency on external hardware.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="glass-card p-8 flex items-center gap-6"
          >
            <div className="p-4 bg-sky-500/10 rounded-2xl text-sky-400">
              <stat.icon size={32} />
            </div>
            <div className="text-left">
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Solution = () => {
  return (
    <section id="solution" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-sky-400 font-bold tracking-widest text-sm mb-4 uppercase">The Solution</div>
          <h2 className="text-5xl font-bold mb-8 leading-tight">Meet EYEP</h2>
          <div className="space-y-6">
            <p className="text-xl text-slate-300 font-medium leading-relaxed">
              "We don't fix the eye. We fix what the eye sees."
            </p>
            <p className="text-slate-400 leading-relaxed">
              EYEP introduces a computational vision layer that adapts screen output to match individual eyesight in real-time. 
              No hardware, no lenses—just intelligent rendering.
            </p>
            <ul className="space-y-4">
              {[
                "Personalized visual rendering",
                "No hardware required",
                "Works across apps and websites"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative">
          <div className="glass-card p-2 aspect-square relative z-10 flex items-center justify-center bg-slate-900/80">
            <img 
              src="/tech_visualization_1777058356180.png" 
              alt="Technology Visualization" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="absolute -inset-4 bg-gradient-to-r from-sky-500/20 to-purple-500/20 blur-3xl rounded-full -z-10" />
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: 'User Vision Profile', desc: 'Input your prescription or use auto-calibration.', icon: Settings },
    { title: 'Vision Simulation', desc: 'Engine simulates your specific blur pattern.', icon: Layers },
    { title: 'Inverse Rendering', desc: 'Calculates the exact correction needed.', icon: Cpu },
    { title: 'Adaptive Output', desc: 'Displays a perceptually clear image.', icon: Target },
  ];

  return (
    <section className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 uppercase tracking-[0.2em] text-slate-500">How It Works</h2>
        
        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sky-500/30 to-transparent -z-10" />
          
          {steps.map((step, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 bg-slate-800 border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:border-sky-500 transition-all duration-300 shadow-xl">
                <step.icon className="text-sky-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed px-4">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LiveDemo = () => {
  const [power, setPower] = useState(0);
  const [isCorrected, setIsCorrected] = useState(true);

  return (
    <section id="demo" className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass-card p-12 overflow-hidden relative">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Interactive Demo</h2>
          <p className="text-slate-400">Experience how EYEP computational layer adapts to your vision power.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <label className="flex justify-between text-sm font-bold text-slate-400 mb-4 uppercase tracking-widest">
                <span>Vision Deficiency Level</span>
                <span className="text-sky-400">+{power.toFixed(1)}D</span>
              </label>
              <input 
                type="range" min="0" max="10" step="0.5" 
                value={power} 
                onChange={(e) => setPower(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-white/5">
              <span className="font-bold">Enable EYEP Engine</span>
              <button 
                onClick={() => setIsCorrected(!isCorrected)}
                className={`w-14 h-8 rounded-full relative transition-colors duration-300 ${isCorrected ? 'bg-sky-500' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-300 ${isCorrected ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>

          <div className="relative aspect-square glass-panel p-6 overflow-hidden flex flex-col justify-center items-center text-center">
             <div 
              className="transition-all duration-500 p-8"
              style={{
                filter: `blur(${!isCorrected ? power * 1.5 : 0}px)`,
                transform: `scale(${isCorrected ? 1 + (power * 0.02) : 1})`,
              }}
            >
              <h3 className="text-2xl font-bold mb-4">Can you read this?</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                EYEP adjusts the pixel distribution and edge sharpness to compensate for your eye's refractive error. 
                With correction enabled, the text remains perceptually sharp even at high blur levels.
              </p>
            </div>
            <div className="absolute top-2 right-2 px-2 py-1 bg-sky-500/20 text-[10px] text-sky-400 rounded border border-sky-500/30">
              {isCorrected ? 'OPTIMIZED OUTPUT' : 'RAW DISPLAY'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Technology = () => {
  const techs = [
    { title: 'PSF Mapping', desc: 'Point Spread Function modeling of your cornea.' },
    { title: 'Inverse Filtering', desc: 'Pre-distorting pixels to cancel out eye blur.' },
    { title: 'Real-time Deconvolution', desc: 'Sub-millisecond processing per frame.' },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-slate-900 to-black">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-16 text-gradient">Computational Vision Compensation Engine</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {techs.map((tech, i) => (
            <div key={i} className="p-8 border border-white/5 rounded-3xl hover:bg-white/5 transition-colors">
              <h3 className="text-xl font-bold mb-4 text-sky-300">{tech.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Roadmap = () => {
  const roadmap = [
    { phase: '2024', title: 'Core Engine', status: 'Complete' },
    { phase: '2025', title: 'Mobile Integration', status: 'In Progress' },
    { phase: '2026', title: 'AR/VR Adaptive Lens', status: 'Planned' },
  ];

  return (
    <section id="roadmap" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Future Roadmap</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {roadmap.map((item, i) => (
            <div key={i} className="glass-card p-8 relative overflow-hidden">
              <div className="text-sky-500 font-black text-6xl opacity-10 absolute -right-4 -bottom-4">{item.phase}</div>
              <div className="text-xs font-bold text-sky-400 mb-2 uppercase tracking-widest">{item.status}</div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-500 text-sm">Scaling the computational vision layer across every device interface.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-sky-500 rounded-lg">
              <Eye size={20} color="white" />
            </div>
            <span className="text-xl font-bold tracking-tighter">EYEP</span>
          </div>
          <p className="text-slate-400 max-w-sm leading-relaxed mb-8">
            Redefining how humans experience digital vision. 
            EYEP is a deep-tech initiative focused on perceptual display optimization.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Twitter size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Linkedin size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Github size={18} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Vision Demo</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Waitlist</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Business</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Trust Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-slate-600 text-xs font-medium">
        <div>&copy; 2024 EYEP Technologies Inc. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---

function App() {
  return (
    <div className="bg-[#0f172a] text-slate-100 min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        <Problem />
        
        <Solution />
        
        <HowItWorks />
        
        <LiveDemo />
        
        <Technology />
        
        <section className="py-24 px-6 text-center bg-slate-900/40">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to see the future clearly?</h2>
            <p className="text-xl text-slate-400 mb-12">
              Join 10,000+ early adopters and developers building the next generation of adaptive displays.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-6 py-4 bg-slate-800 border border-white/10 rounded-full outline-none focus:border-sky-500 min-w-[300px]"
              />
              <button className="btn-primary">Join Waitlist</button>
            </div>
            <div className="mt-8 text-sm text-slate-500 flex items-center justify-center gap-2">
              <TrendingUp size={16} />
              <span>167B market opportunity. First-mover advantage in computational vision.</span>
            </div>
          </div>
        </section>

        <Roadmap />

        {/* Validation Section */}
        <section className="py-24 px-6 bg-slate-950">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="glass-card p-8 border-emerald-500/20 bg-emerald-500/5">
              <div className="flex items-center gap-2 text-emerald-400 mb-4 font-bold text-sm">
                <CheckCircle2 size={16} />
                <span>VALIDATED PROTOTYPE</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-100">Measurable Clarity Gains</h3>
              <p className="text-slate-400 text-sm mb-6">
                Our real-time OpenCV prototype demonstrates a 35% improvement in character recognition accuracy for users with mild myopia.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900/80 rounded-xl border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase mb-1">Before</div>
                  <div className="text-lg font-bold blur-[2px]">Sample Text</div>
                </div>
                <div className="p-4 bg-slate-900/80 rounded-xl border border-emerald-500/20">
                  <div className="text-[10px] text-emerald-500 uppercase mb-1">With EYEP</div>
                  <div className="text-lg font-bold text-emerald-400">Sample Text</div>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-8 border-amber-500/20 bg-amber-500/5">
              <div className="flex items-center gap-2 text-amber-400 mb-4 font-bold text-sm">
                <AlertCircle size={16} />
                <span>BUILDING TRUST</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-100">Responsible Innovation</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                EYEP is a software-based perceptual enhancement system. It is not a replacement for medical lenses or surgery.
              </p>
              <ul className="text-xs text-slate-500 space-y-2">
                <li>• Best for mild to moderate refractive errors</li>
                <li>• Requires initial user calibration</li>
                <li>• Performance varies by display hardware</li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default App;
