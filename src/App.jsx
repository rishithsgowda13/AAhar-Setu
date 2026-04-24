import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Eye, 
  Type, 
  Sun, 
  Contrast, 
  Maximize2, 
  Save, 
  Trash2, 
  BookOpen, 
  Code, 
  Moon,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PRESETS = {
  Reading: { fontSize: 24, blur: 0, contrast: 150, brightness: 100, filterMode: 'normal' },
  Coding: { fontSize: 16, blur: 0, contrast: 120, brightness: 80, filterMode: 'warm' },
  Night: { fontSize: 18, blur: 0, contrast: 100, brightness: 60, filterMode: 'night' },
};

function App() {
  const [settings, setSettings] = useState({
    fontSize: 18,
    blur: 0,
    contrast: 100,
    brightness: 100,
    filterMode: 'normal',
  });

  const [profiles, setProfiles] = useState([]);
  const [profileName, setProfileName] = useState('');

  // Load profiles from storage
  useEffect(() => {
    const saved = localStorage.getItem('eyeP_profiles');
    if (saved) setProfiles(JSON.parse(saved));
    
    const lastSession = localStorage.getItem('eyeP_last_settings');
    if (lastSession) setSettings(JSON.parse(lastSession));
  }, []);

  // Save last settings
  useEffect(() => {
    localStorage.setItem('eyeP_last_settings', JSON.stringify(settings));
  }, [settings]);

  const handleSliderChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const applyPreset = (presetName) => {
    setSettings(PRESETS[presetName]);
  };

  const saveProfile = () => {
    if (!profileName.trim()) return;
    const newProfiles = [...profiles, { name: profileName, settings: { ...settings } }];
    setProfiles(newProfiles);
    localStorage.setItem('eyeP_profiles', JSON.stringify(newProfiles));
    setProfileName('');
  };

  const deleteProfile = (index) => {
    const newProfiles = profiles.filter((_, i) => i !== index);
    setProfiles(newProfiles);
    localStorage.setItem('eyeP_profiles', JSON.stringify(newProfiles));
  };

  const resetSettings = () => {
    setSettings({
      fontSize: 18,
      blur: 0,
      contrast: 100,
      brightness: 100,
      filterMode: 'normal',
    });
  };

  const getFilterStyle = () => {
    let filter = `blur(${settings.blur}px) contrast(${settings.contrast}%) brightness(${settings.brightness}%)`;
    if (settings.filterMode === 'warm') filter += ' sepia(30%) hue-rotate(-30deg)';
    if (settings.filterMode === 'night') filter += ' sepia(60%) invert(5%)';
    if (settings.filterMode === 'high-contrast') filter += ' contrast(200%) grayscale(100%)';
    return filter;
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      <header className="w-full max-w-6xl mb-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-sky-500 rounded-2xl shadow-lg shadow-sky-500/30">
            <Eye color="white" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">EyeP</h1>
            <p className="text-sm text-slate-400">Personalized Vision Optimizer</p>
          </div>
        </div>
        <button 
          onClick={resetSettings}
          className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          title="Reset All"
        >
          <RotateCcw size={20} className="text-slate-400" />
        </button>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Panel */}
        <section className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 space-y-6">
            <h2 className="flex items-center gap-2 text-xl font-semibold mb-4 text-sky-400">
              <Settings size={20} /> Controls
            </h2>

            {/* Font Size */}
            <div className="control-group">
              <label className="flex justify-between text-sm font-medium text-slate-300">
                <span className="flex items-center gap-2"><Type size={16} /> Font Size</span>
                <span>{settings.fontSize}px</span>
              </label>
              <input 
                type="range" min="12" max="48" 
                value={settings.fontSize} 
                onChange={(e) => handleSliderChange('fontSize', parseInt(e.target.value))}
              />
            </div>

            {/* Blur */}
            <div className="control-group">
              <label className="flex justify-between text-sm font-medium text-slate-300">
                <span className="flex items-center gap-2"><Maximize2 size={16} /> Focus Blur</span>
                <span>{settings.blur}px</span>
              </label>
              <input 
                type="range" min="0" max="5" step="0.1"
                value={settings.blur} 
                onChange={(e) => handleSliderChange('blur', parseFloat(e.target.value))}
              />
            </div>

            {/* Brightness */}
            <div className="control-group">
              <label className="flex justify-between text-sm font-medium text-slate-300">
                <span className="flex items-center gap-2"><Sun size={16} /> Brightness</span>
                <span>{settings.brightness}%</span>
              </label>
              <input 
                type="range" min="50" max="150" 
                value={settings.brightness} 
                onChange={(e) => handleSliderChange('brightness', parseInt(e.target.value))}
              />
            </div>

            {/* Contrast */}
            <div className="control-group">
              <label className="flex justify-between text-sm font-medium text-slate-300">
                <span className="flex items-center gap-2"><Contrast size={16} /> Contrast</span>
                <span>{settings.contrast}%</span>
              </label>
              <input 
                type="range" min="50" max="200" 
                value={settings.contrast} 
                onChange={(e) => handleSliderChange('contrast', parseInt(e.target.value))}
              />
            </div>

            {/* Filter Modes */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-300">Color Filter</label>
              <div className="grid grid-cols-2 gap-2">
                {['normal', 'warm', 'night', 'high-contrast'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => handleSliderChange('filterMode', mode)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize ${
                      settings.filterMode === mode 
                        ? 'bg-sky-500 text-white' 
                        : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {mode.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Presets */}
          <div className="glass-panel p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Presets</h2>
            <div className="flex gap-3">
              <button onClick={() => applyPreset('Reading')} className="flex-1 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl hover:bg-amber-500/20 transition-all group flex flex-col items-center gap-2">
                <BookOpen className="text-amber-500 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-amber-200">Reading</span>
              </button>
              <button onClick={() => applyPreset('Coding')} className="flex-1 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-all group flex flex-col items-center gap-2">
                <Code className="text-emerald-500 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-emerald-200">Coding</span>
              </button>
              <button onClick={() => applyPreset('Night')} className="flex-1 p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl hover:bg-purple-500/20 transition-all group flex flex-col items-center gap-2">
                <Moon className="text-purple-500 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-purple-200">Night</span>
              </button>
            </div>
          </div>
        </section>

        {/* Preview Panel */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div className="glass-panel p-8 flex-1 relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Live Preview</h2>
              <span className="text-xs px-2 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded">Active Rendering</span>
            </div>
            
            <div 
              className="preview-content flex-1 rounded-xl p-8 bg-white/5 border border-white/5 transition-all duration-300 overflow-auto"
              style={{
                fontSize: `${settings.fontSize}px`,
                filter: getFilterStyle(),
                lineHeight: 1.5
              }}
            >
              <h1 className="mb-4 font-bold border-b border-white/10 pb-2">Better Vision, Better Focus</h1>
              <p className="mb-6 opacity-90 leading-relaxed">
                EyeP is designed to adapt digital interfaces to your unique visual needs. 
                Whether you're coping with digital eye strain, reading late at night, or need 
                higher contrast for clarity, our smart filters and sizing tools create 
                a more comfortable viewing experience.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-2 bg-sky-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-sky-500/30">
                  Sample Action
                </button>
                <button className="px-6 py-2 border border-white/20 rounded-lg font-semibold">
                  Secondary
                </button>
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                  <h3 className="text-sm font-bold mb-1">Visual Comfort</h3>
                  <p className="text-xs opacity-70">Adjust sliders to find your sweet spot for reading without fatigue.</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                  <h3 className="text-sm font-bold mb-1">Night Protection</h3>
                  <p className="text-xs opacity-70">Reduce blue light and brightness to protect your circadian rhythm.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vision Profiles */}
          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold mb-4">My Vision Profiles</h2>
            <div className="flex gap-4 mb-6">
              <input 
                type="text" 
                placeholder="Profile Name (e.g. Work Morning)"
                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none focus:border-sky-500"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
              />
              <button 
                onClick={saveProfile}
                className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 px-6 py-2 rounded-lg font-bold"
              >
                <Save size={18} /> Save
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <AnimatePresence>
                {profiles.map((p, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={idx} 
                    className="flex justify-between items-center p-3 bg-slate-800/50 border border-slate-700 rounded-xl group"
                  >
                    <button 
                      onClick={() => setSettings(p.settings)}
                      className="flex-1 text-left font-medium hover:text-sky-400"
                    >
                      {p.name}
                    </button>
                    <button 
                      onClick={() => deleteProfile(idx)}
                      className="text-slate-500 hover:text-red-400 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {profiles.length === 0 && (
                <div className="col-span-2 text-center py-4 text-slate-500 text-sm">
                  No saved profiles yet. Save your current settings above.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 text-slate-500 text-sm">
        EyeP &copy; 2024 &bull; Designed for Visual Clarity
      </footer>
    </div>
  );
}

export default App;
