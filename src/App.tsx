import { useState, useEffect } from 'react';
import {
  Leaf,
  BarChart3,
  Shield,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle,
  TrendingDown,
  Users,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  Factory,
  Fuel,
  Building,
  Recycle,
  Star,
  Award,
  Target,
  Activity,
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // ...existing code...
  const [animatedNumbers, setAnimatedNumbers] = useState({
    emissions: 0,
    companies: 0,
    reduction: 0,
    savings: 0
  });

  // ...existing code...

  // Animated number counter effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedNumbers({
        emissions: 45,
        companies: 150,
        reduction: 98,
        savings: 2.8
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  // ...existing code...

  type AnimatedCounterProps = {
    end: number;
    duration?: number;
    suffix?: string;
  };

  const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, duration = 2000, suffix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let startTime: number | undefined;
      let animationFrameId: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);

        setCount(Math.floor(end * percentage));

        if (percentage < 1) {
          animationFrameId = requestAnimationFrame(animate);
        }
      };

      animationFrameId = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrameId);
    }, [end, duration]);

    return <span>{count}{suffix}</span>;
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-950 text-white relative overflow-x-hidden">
  {/* Removed polka dots background */}
      
      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-500/5 via-cyan-500/5 to-purple-500/5 animate-pulse pointer-events-none" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-emerald-500/20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4 group">
              <img src="/download.png" alt="EcoX Logo" className="h-16 w-16" />
              <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-pulse">
                EcoX
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Dashboard', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="relative text-white/80 hover:text-white transition-all duration-500 font-semibold focus:outline-none group px-4 py-2"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500 group-hover:w-full rounded-full"></span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
              ))}
            </div>

            {/* Mobile Navigation Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 text-white backdrop-blur-md bg-slate-800/50 rounded-2xl focus:outline-none border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-6 border-t border-emerald-500/20 backdrop-blur-xl bg-slate-900/90">
              <div className="flex flex-col space-y-1">
                {['Home', 'About', 'Dashboard', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left py-4 px-6 text-white/80 hover:text-white hover:bg-emerald-500/10 rounded-2xl transition-all duration-300 font-semibold focus:outline-none border-l-4 border-transparent hover:border-emerald-400"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center pt-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left space-y-8 text-base md:text-lg">
              <div className="space-y-6">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Track Carbon Emissions
                  <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    with Precision
                  </span>
                </h1>
                <div className="relative">
                  <div className="flex justify-start items-center">
                    <p className="text-base md:text-lg text-white/80 leading-relaxed backdrop-blur-xl bg-slate-800/30 p-6 md:p-8 rounded-3xl border border-emerald-500/20 shadow-2xl max-w-xl text-left">
                      By combining advanced IoT with affordable design, we make pollution control and worker safety accessible
                      to all industries—turning regulatory standards into fundamental rights, not corporate privileges.
                    </p>
                  </div>
                  {/* Bubble effect removed */}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <button className="group relative px-10 py-5 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-110 hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] focus:outline-none overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center">
                    Start Tracking <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
                <button className="group relative px-10 py-5 backdrop-blur-xl bg-slate-800/50 border-2 border-emerald-500/30 rounded-2xl font-bold text-lg transition-all duration-500 hover:bg-slate-800/70 hover:scale-110 hover:border-emerald-400 focus:outline-none">
                  <span className="flex items-center justify-center">
                    View Demo
                    <div className="ml-3 w-6 h-6 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full group-hover:scale-125 transition-transform duration-300" />
                    </div>
                  </span>
                </button>
              </div>
            </div>

            {/* Right side - Enhanced Video */}
            <div className="flex items-center justify-center">
              <div className="relative group w-full max-w-xl">
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse" />
                <div className="relative backdrop-blur-xl bg-slate-800/40 p-8 rounded-3xl border border-emerald-500/30 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:scale-105 flex flex-col items-center justify-center">
                  <video
                    className="w-full h-auto rounded-2xl shadow-2xl"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src="/CarbonIotTab.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
                  {/* Floating indicators moved to bottom */}
                  <div className="absolute bottom-4 right-4 backdrop-blur-md bg-emerald-500/20 px-4 py-2 rounded-full border border-emerald-500/30 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-sm font-semibold text-emerald-200">Live Monitoring</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Enhanced */}
      <section id="about" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 to-emerald-900/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block">
              <div className="backdrop-blur-xl bg-slate-800/30 p-12 rounded-3xl border border-emerald-500/20 shadow-2xl relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
                <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                  The Carbon Crisis
                </h2>
                <p className="text-2xl text-white/80 max-w-4xl leading-relaxed">
                  Industrial emissions account for over 70% of global CO2 output, yet most companies lack real-time visibility into their carbon footprint.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-20 items-stretch">
            {/* Problem Section */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-slate-800/40 p-10 rounded-3xl border border-red-500/30 h-full hover:border-red-400/50 transition-all duration-500">
                <div className="flex items-center mb-8">
                  <div className="p-4 bg-gradient-to-br from-red-500/30 to-orange-500/30 rounded-2xl mr-4 backdrop-blur-sm border border-red-500/40">
                    <TrendingDown className="h-8 w-8 text-red-400" />
                  </div>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    The Problem
                  </h3>
                </div>
                
                <div className="space-y-8">
                  {[
                    {
                      icon: <TrendingDown className="h-7 w-7 text-red-400" />,
                      title: "Manual Tracking",
                      description: "Traditional methods are slow, inaccurate, and fail to provide actionable insights for immediate intervention."
                    },
                    {
                      icon: <BarChart3 className="h-7 w-7 text-red-400" />,
                      title: "Delayed Reporting",
                      description: "Companies only discover emission spikes weeks or months after they occur, missing critical optimization windows."
                    },
                    {
                      icon: <Shield className="h-7 w-7 text-red-400" />,
                      title: "Compliance Risk",
                      description: "Inability to meet regulatory requirements and sustainability targets leads to penalties and reputation damage."
                    }
                  ].map((issue, index) => (
                    <div key={index} className="flex items-start space-x-6 p-6 backdrop-blur-md bg-slate-800/30 rounded-2xl border border-red-500/20 hover:border-red-400/40 transition-all duration-300 hover:scale-105">
                      <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 p-3 rounded-xl backdrop-blur-sm border border-red-500/30">
                        {issue.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-3 text-lg">{issue.title}</h4>
                        <p className="text-white/70 leading-relaxed">{issue.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Solution Section */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-slate-800/40 p-10 rounded-3xl border border-emerald-500/30 h-full hover:border-emerald-400/50 transition-all duration-500">
                <div className="flex items-center mb-8">
                  <div className="p-4 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-2xl mr-4 backdrop-blur-sm border border-emerald-500/40">
                    <Leaf className="h-8 w-8 text-emerald-400" />
                  </div>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Our Mission
                  </h3>
                </div>
                
                <p className="text-xl text-white/80 mb-10 leading-relaxed">
                  EcoX leverages advanced AI and IoT sensors to provide real-time carbon emission monitoring,
                  predictive analytics, and automated compliance reporting for industrial operations worldwide.
                </p>
                
                <div className="relative group/card">
                  <div className="absolute -inset-3 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-3xl blur-xl opacity-50 group-hover/card:opacity-80 transition-opacity duration-500" />
                  <div className="relative backdrop-blur-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 p-8 rounded-2xl border border-emerald-500/40 hover:scale-105 transition-all duration-500">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl">
                          <Leaf className="h-10 w-10 text-white" />
                        </div>
                        <div>
                          <span className="text-6xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            <AnimatedCounter end={animatedNumbers.emissions} suffix="%" />
                          </span>
                          <div className="text-sm text-emerald-300 font-semibold">AVERAGE REDUCTION</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-300 font-bold text-lg">Within First Year</div>
                        <div className="text-white/60">Achieved by our clients</div>
                      </div>
                    </div>
                    <div className="w-full bg-emerald-900/30 rounded-full h-3 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-2000 ease-out"
                        style={{ width: `${animatedNumbers.emissions}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <div className="inline-block">
              <div className="backdrop-blur-xl bg-slate-800/30 p-12 rounded-3xl border border-cyan-500/20 shadow-2xl relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse" />
                <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                  Powerful Features
                </h2>
                <p className="text-2xl text-white/80 max-w-4xl leading-relaxed">
                  Advanced AI-powered tools designed to revolutionize how industries track and reduce their carbon footprint.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-14 w-14" />,
                title: "Real-Time Monitoring",
                description: "24/7 continuous tracking of emissions across all industrial processes with instant alerts and predictive maintenance notifications.",
                gradient: "from-yellow-400 to-orange-500",
                bgGradient: "from-yellow-500/10 to-orange-500/10",
                borderGradient: "yellow-500/30"
              },
              {
                icon: <BarChart3 className="h-14 w-14" />,
                title: "AI Analytics",
                description: "Machine learning algorithms predict emission patterns and suggest optimization strategies with 95% accuracy rates.",
                gradient: "from-blue-400 to-purple-500",
                bgGradient: "from-blue-500/10 to-purple-500/10",
                borderGradient: "blue-500/30"
              },
              {
                icon: <Shield className="h-14 w-14" />,
                title: "Compliance Management",
                description: "Automated reporting for regulatory requirements and sustainability certifications with real-time compliance scoring.",
                gradient: "from-emerald-400 to-cyan-500",
                bgGradient: "from-emerald-500/10 to-cyan-500/10",
                borderGradient: "emerald-500/30"
              },
              {
                icon: <Globe className="h-14 w-14" />,
                title: "Multi-Site Tracking",
                description: "Centralized dashboard for monitoring emissions across multiple facilities and locations with unified reporting systems.",
                gradient: "from-purple-400 to-pink-500",
                bgGradient: "from-purple-500/10 to-pink-500/10",
                borderGradient: "purple-500/30"
              },
              {
                icon: <TrendingDown className="h-14 w-14" />,
                title: "Emission Reduction",
                description: "AI-driven recommendations to optimize processes and reduce carbon output with measurable ROI tracking.",
                gradient: "from-red-400 to-orange-500",
                bgGradient: "from-red-500/10 to-orange-500/10",
                borderGradient: "red-500/30"
              },
              {
                icon: <Users className="h-14 w-14" />,
                title: "Team Collaboration",
                description: "Multi-user platform with role-based access and collaborative reporting tools for seamless workflow management.",
                gradient: "from-teal-400 to-cyan-500",
                bgGradient: "from-teal-500/10 to-cyan-500/10",
                borderGradient: "teal-500/30"
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="group relative hover:z-10"
              >
                <div className={`absolute -inset-3 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                <div className={`relative backdrop-blur-xl bg-slate-800/40 p-8 rounded-3xl border border-${feature.borderGradient} hover:border-opacity-60 transition-all duration-500 hover:scale-105 hover:shadow-2xl h-full`}>
                  <div className="absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                  <div className="relative">
                    <div className={`mb-8 p-5 bg-gradient-to-br ${feature.gradient} rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-white/80 transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed text-lg group-hover:text-white/90 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Applications Section */}
      <section id="applications" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-slate-900/50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <div className="inline-block">
              <div className="backdrop-blur-xl bg-slate-800/30 p-12 rounded-3xl border border-emerald-500/20 shadow-2xl relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-pulse" />
                <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                  Industry Applications
                </h2>
                <p className="text-2xl text-white/80 max-w-4xl leading-relaxed">
                  Tailored solutions for high-emission industries, helping them achieve sustainability goals and regulatory compliance.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {[
              {
                icon: <Factory className="h-12 w-12" />,
                title: "Mining Operations",
                description: "Heavy machinery emissions, blast impacts, transportation carbon output monitoring with real-time optimization.",
                metrics: "↓35% emissions",
                gradient: "from-orange-400 to-red-500",
                savings: "$1.2M saved annually"
              },
              {
                icon: <Zap className="h-12 w-12" />,
                title: "Power Plants",
                description: "Coal, gas, renewable energy generation tracking with emission optimization and grid efficiency improvements.",
                metrics: "↓42% CO₂ output",
                gradient: "from-yellow-400 to-orange-500",
                savings: "$3.8M saved annually"
              },
              {
                icon: <Building className="h-12 w-12" />,
                title: "Steel & Cement",
                description: "High-temperature process monitoring with predictive maintenance systems and energy optimization protocols.",
                metrics: "↓28% process emissions",
                gradient: "from-gray-400 to-slate-500",
                savings: "$2.1M saved annually"
              },
              {
                icon: <Fuel className="h-12 w-12" />,
                title: "Oil & Gas",
                description: "Extraction to refining tracking, methane leak detection and prevention with automated response systems.",
                metrics: "↓38% methane leaks",
                gradient: "from-purple-400 to-indigo-500",
                savings: "$4.2M saved annually"
              },
              {
                icon: <Recycle className="h-12 w-12" />,
                title: "Waste Management",
                description: "Landfill methane monitoring and waste processing optimization systems with circular economy integration.",
                metrics: "↓45% methane output",
                gradient: "from-emerald-400 to-cyan-500",
                savings: "$1.8M saved annually"
              }
            ].map((app, index) => (
              <div 
                key={index} 
                className="group relative hover:z-10"
              >
                <div className={`absolute -inset-3 bg-gradient-to-r ${app.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />
                <div className="relative backdrop-blur-xl bg-slate-800/40 p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl h-full">
                  <div className="text-center">
                    <div className={`mb-6 mx-auto p-5 bg-gradient-to-br ${app.gradient} rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                      <div className="text-white">
                        {app.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-white/80 transition-all duration-300">
                      {app.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300">
                      {app.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="inline-block backdrop-blur-md bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 px-4 py-2 rounded-full text-sm font-bold text-emerald-300 group-hover:scale-105 transition-transform duration-300">
                        {app.metrics}
                      </div>
                      <div className="text-xs text-white/60 font-semibold bg-slate-800/50 px-3 py-1 rounded-full border border-white/10">
                        {app.savings}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Dashboard Preview Section */}
      <section id="dashboard" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-emerald-900/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <div className="inline-block">
              <div className="backdrop-blur-xl bg-slate-800/30 p-12 rounded-3xl border border-cyan-500/20 shadow-2xl relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full animate-pulse" />
                <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                  Intuitive Dashboard
                </h2>
                <p className="text-2xl text-white/80 max-w-4xl leading-relaxed">
                  Comprehensive dashboards designed for both industry operators and government regulators with real-time insights.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-full max-w-5xl group">
              <div className="absolute -inset-6 bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-500 rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700 animate-pulse" />
              
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-slate-800/50 to-slate-800/30 p-12 rounded-3xl border border-emerald-500/40 hover:border-emerald-400/60 transition-all duration-700 hover:scale-105 hover:shadow-[0_0_100px_rgba(16,185,129,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 rounded-3xl pointer-events-none" />
                
                <div className="relative text-center">
                  {/* Dashboard Preview Card */}
                  <div className="backdrop-blur-md bg-slate-800/60 p-10 rounded-3xl border border-emerald-500/30 mb-10 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400" />
                    
                    <div className="flex justify-center mb-8">
                      <div className="relative">
                        <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/25 group-hover:scale-110 transition-transform duration-500">
                          <BarChart3 className="h-16 w-16 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                          <Activity className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-4xl font-bold text-white mb-4 bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
                      Live EcoX Dashboard
                    </h3>
                    
                    <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-3xl mx-auto">
                      Experience the power of real-time carbon monitoring and AI analytics. Access our comprehensive dashboard to gain full visibility into your sustainability metrics with predictive insights and automated reporting.
                    </p>
                    
                    {/* Feature highlights */}
                    <div className="grid md:grid-cols-3 gap-6 mb-10">
                      {[
                        { icon: <Target className="h-6 w-6" />, label: "Real-time Tracking", value: "24/7" },
                        { icon: <Award className="h-6 w-6" />, label: "Accuracy Rate", value: "99.2%" },
                        { icon: <Star className="h-6 w-6" />, label: "User Rating", value: "4.9/5" }
                      ].map((feature, index) => (
                        <div key={index} className="backdrop-blur-sm bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20">
                          <div className="flex items-center justify-center mb-2 text-emerald-400">
                            {feature.icon}
                          </div>
                          <div className="text-white font-bold text-xl">{feature.value}</div>
                          <div className="text-emerald-300 text-sm">{feature.label}</div>
                        </div>
                      ))}
                    </div>
                    
                    <a
                      href="https://studio--studio-5053909228-90740.us-central1.hosted.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center px-12 py-6 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-110 hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] focus:outline-none relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center">
                        Access Dashboard 
                        <ArrowRight className="ml-3 h-6 w-6 group-hover/btn:translate-x-2 transition-transform duration-300" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Impact Section */}
      <section id="impact" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-emerald-900/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <div className="inline-block">
              <div className="backdrop-blur-xl bg-slate-800/30 p-12 rounded-3xl border border-purple-500/20 shadow-2xl relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-400 to-emerald-400 rounded-full animate-pulse" />
                <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-purple-200 to-emerald-200 bg-clip-text text-transparent">
                  Global Impact
                </h2>
                <p className="text-2xl text-white/80 max-w-4xl leading-relaxed">
                  Measurable results in emission reduction, regulatory compliance, and cost savings across industries worldwide.
                </p>
              </div>
            </div>
          </div>
          
          {/* Main Impact Infographic - Enhanced */}
          <div className="relative group mb-16">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-slate-800/60 to-slate-800/40 p-16 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/50 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 rounded-3xl pointer-events-none" />
              
              <div className="relative grid md:grid-cols-3 gap-16 text-center">
                <div className="group/card">
                  <div className="relative mb-8">
                    <div className="backdrop-blur-md bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 w-40 h-40 rounded-full mx-auto flex items-center justify-center border border-emerald-500/40 group-hover/card:scale-110 transition-transform duration-700 shadow-2xl shadow-emerald-500/25">
                      <TrendingDown className="h-20 w-20 text-emerald-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center animate-bounce">
                      <div className="w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                  <h3 className="text-7xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                    <AnimatedCounter end={animatedNumbers.emissions} suffix="%" />
                  </h3>
                  <p className="text-2xl font-bold text-white mb-3">Average Emission Reduction</p>
                  <p className="text-white/70 text-lg">Achieved within first 12 months of implementation</p>
                  <div className="w-full bg-emerald-900/30 rounded-full h-2 mt-4 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-2000 ease-out"
                      style={{ width: `${animatedNumbers.emissions}%` }}
                    />
                  </div>
                </div>

                <div className="group/card">
                  <div className="relative mb-8">
                    <div className="backdrop-blur-md bg-gradient-to-br from-blue-500/30 to-purple-500/30 w-40 h-40 rounded-full mx-auto flex items-center justify-center border border-blue-500/40 group-hover/card:scale-110 transition-transform duration-700 shadow-2xl shadow-blue-500/25">
                      <Shield className="h-20 w-20 text-blue-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center animate-bounce">
                      <div className="w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                  <h3 className="text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                    <AnimatedCounter end={animatedNumbers.reduction} suffix="%" />
                  </h3>
                  <p className="text-2xl font-bold text-white mb-3">Compliance Rate</p>
                  <p className="text-white/70 text-lg">Automated reporting ensures regulatory adherence</p>
                  <div className="w-full bg-blue-900/30 rounded-full h-2 mt-4 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-2000 ease-out"
                      style={{ width: `${animatedNumbers.reduction}%` }}
                    />
                  </div>
                </div>

                <div className="group/card">
                  <div className="relative mb-8">
                    <div className="backdrop-blur-md bg-gradient-to-br from-purple-500/30 to-pink-500/30 w-40 h-40 rounded-full mx-auto flex items-center justify-center border border-purple-500/40 group-hover/card:scale-110 transition-transform duration-700 shadow-2xl shadow-purple-500/25">
                      <BarChart3 className="h-20 w-20 text-purple-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center animate-bounce">
                      <div className="w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                  <h3 className="text-7xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                    $<AnimatedCounter end={animatedNumbers.savings} suffix="M" />
                  </h3>
                  <p className="text-2xl font-bold text-white mb-3">Average Cost Savings</p>
                  <p className="text-white/70 text-lg">Per facility through optimization and compliance</p>
                  <div className="w-full bg-purple-900/30 rounded-full h-2 mt-4 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-2000 ease-out"
                      style={{ width: "85%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Statistics - Enhanced */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: "2.5M",
                unit: "tons CO₂",
                description: "Emissions tracked daily",
                icon: <Globe className="h-10 w-10" />,
                gradient: "from-emerald-400 to-cyan-400",
                bgGradient: "from-emerald-500/20 to-cyan-500/20"
              },
              {
                number: String(animatedNumbers.companies)+"+",
                unit: "companies",
                description: "Trust EcoX worldwide",
                icon: <Users className="h-10 w-10" />,
                gradient: "from-blue-400 to-purple-400",
                bgGradient: "from-blue-500/20 to-purple-500/20"
              },
              {
                number: "24/7",
                unit: "monitoring",
                description: "Real-time tracking",
                icon: <Zap className="h-10 w-10" />,
                gradient: "from-yellow-400 to-orange-400",
                bgGradient: "from-yellow-500/20 to-orange-500/20"
              },
              {
                number: "50+",
                unit: "countries",
                description: "Global deployment",
                icon: <MapPin className="h-10 w-10" />,
                gradient: "from-red-400 to-pink-400",
                bgGradient: "from-red-500/20 to-pink-500/20"
              }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="group relative"
              >
                <div className={`absolute -inset-3 bg-gradient-to-r ${stat.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />
                <div className="relative backdrop-blur-xl bg-slate-800/40 p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-110 text-center">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
                  <div className="relative">
                    <div className={`mb-6 mx-auto p-4 bg-gradient-to-br ${stat.gradient} rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                      <div className="text-white">
                        {stat.icon}
                      </div>
                    </div>
                    <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                      {stat.number}
                    </div>
                    <div className="text-lg font-bold text-white/80 mb-2">{stat.unit}</div>
                    <div className="text-white/60 text-sm">{stat.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-slate-900/50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <div className="inline-block">
              <div className="backdrop-blur-xl bg-slate-800/30 p-12 rounded-3xl border border-emerald-500/20 shadow-2xl relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-pulse" />
                <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                  Partner With Us
                </h2>
                <p className="text-2xl text-white/80 max-w-4xl leading-relaxed">
                  Ready to revolutionize your carbon emission tracking? Let's discuss how EcoX can help your organization achieve its sustainability goals.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Enhanced Contact Form */}
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-slate-800/40 p-10 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/50 transition-all duration-500">
                <h3 className="text-4xl font-bold text-white mb-10 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Get In Touch
                </h3>
                <form className="space-y-8">
                  <div className="group/input">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-6 py-4 backdrop-blur-md bg-slate-800/50 border-2 border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 transition-all duration-500 text-lg group-hover/input:bg-slate-800/70"
                    />
                  </div>
                  <div className="group/input">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-6 py-4 backdrop-blur-md bg-slate-800/50 border-2 border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 transition-all duration-500 text-lg group-hover/input:bg-slate-800/70"
                    />
                  </div>
                  <div className="group/input">
                    <input
                      type="text"
                      placeholder="Company"
                      className="w-full px-6 py-4 backdrop-blur-md bg-slate-800/50 border-2 border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 transition-all duration-500 text-lg group-hover/input:bg-slate-800/70"
                    />
                  </div>
                  <div className="group/input">
                    <textarea
                      rows={5}
                      placeholder="Tell us about your project and sustainability goals"
                      className="w-full px-6 py-4 backdrop-blur-md bg-slate-800/50 border-2 border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 transition-all duration-500 resize-none text-lg group-hover/input:bg-slate-800/70"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="group/btn w-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 px-8 py-5 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] focus:outline-none relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      Send Message
                      <ArrowRight className="ml-3 h-6 w-6 group-hover/btn:translate-x-2 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                  </button>
                </form>
              </div>
            </div>

            {/* Enhanced Contact Information */}
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-slate-800/40 p-10 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/50 transition-all duration-500">
                <h3 className="text-4xl font-bold text-white mb-10 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Contact Information
                </h3>
                
                <div className="space-y-8">
                  {[
                    {
                      icon: <Mail className="h-8 w-8 text-white" />,
                      title: "Email",
                      details: ["suryapratik12@gmail.com", "support@ecox.com"],
                      gradient: "from-emerald-400 to-cyan-400"
                    },
                    {
                      icon: <Phone className="h-8 w-8 text-white" />,
                      title: "Phone",
                      details: ["+91-7974560541-ECOX"],
                      gradient: "from-cyan-400 to-blue-400"
                    },
                    {
                      icon: <MapPin className="h-8 w-8 text-white" />,
                      title: "Address",
                      details: ["VIT-AP University", "G-30 Inavolu Beside AP Secretariat", "Andhra Pradesh -522241"],
                      gradient: "from-blue-400 to-purple-400"
                    }
                  ].map((contact, index) => (
                    <div key={index} className="group/contact flex items-start space-x-6 p-6 backdrop-blur-md bg-slate-800/30 rounded-3xl border border-white/10 hover:border-emerald-400/30 transition-all duration-500 hover:scale-105">
                      <div className={`p-4 bg-gradient-to-br ${contact.gradient} rounded-2xl group-hover/contact:scale-110 transition-transform duration-500 shadow-lg`}>
                        {contact.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-bold mb-3 text-xl">{contact.title}</h4>
                        {contact.details.map((detail, idx) => (
                          <p key={idx} className="text-white/70 text-lg leading-relaxed">{detail}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Why Partner Section - Enhanced */}
                <div className="mt-16">
                  <h4 className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">Why Partner With EcoX?</h4>
                  <div className="space-y-6">
                    {[
                      "Industry-leading AI technology with 99.2% accuracy",
                      "24/7 technical support and dedicated account management",
                      "Flexible pricing models tailored to your business",
                      "Proven ROI within 6 months with guaranteed results"
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 backdrop-blur-md bg-emerald-500/10 rounded-2xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300 hover:scale-105 group/benefit">
                        <div className="p-2 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full group-hover/benefit:scale-110 transition-transform duration-300">
                          <CheckCircle className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-white/90 font-medium text-lg">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-12 border-t border-emerald-500/20 backdrop-blur-xl bg-slate-900/60 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-6 md:mb-0 group">
              <img src="/download.png" alt="EcoX Logo" className="h-16 w-16" />
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                EcoX
              </span>
            </div>
            <div className="text-white/70 text-center md:text-right space-y-2">
              <p className="text-lg">&copy; 2025 EcoX. All rights reserved.</p>
              <p className="text-lg bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
                Building a sustainable future through innovation
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;