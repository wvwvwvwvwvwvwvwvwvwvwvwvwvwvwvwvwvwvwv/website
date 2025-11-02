import { ExternalLink, Shield, Zap, Users, Lock, Activity, MessageSquare, ShieldAlert, Link2Off, ScanText, ScrollText, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ParticleBackground from "@/components/ParticleBackground";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/30 rounded-full filter blur-3xl animate-pulse-slow-delay" />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-green-500/20 rounded-full filter blur-3xl animate-pulse-slower" />
        </div>
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        {/* Particle Background */}
        <ParticleBackground />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* Logo/Title */}
            <div className="mb-8 animate-fade-in">
              <h1 className="text-7xl md:text-9xl font-black mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-glow" data-testid="text-hero-title">
                𝖒𝖊𝖙𝖍
              </h1>
              <p className="text-2xl md:text-4xl font-bold text-gray-300 mb-2" data-testid="text-hero-subtitle">Homepage</p>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto" data-testid="text-hero-description">
                Ultimate Discord Protection & Raiding Suite
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
              <a href="https://discord.gg/Jp673FdZ86" target="_blank" rel="noopener noreferrer">
                <Button className="group relative px-8 py-6 text-lg font-bold bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 border-2 border-purple-400 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:scale-105" data-testid="button-discord-join">
                  <MessageSquare className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                  Join Our Discord
                  <ExternalLink className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>

              <a href="https://discord.com/oauth2/authorize?client_id=1427794593818345564&integration_type=1&scope=applications.commands" target="_blank" rel="noopener noreferrer">
                <Button className="group relative px-8 py-6 text-lg font-bold bg-gradient-to-r from-red-600 to-pink-700 hover:from-red-500 hover:to-pink-600 border-2 border-red-400 shadow-lg shadow-red-500/50 hover:shadow-red-500/70 transition-all duration-300 hover:scale-105" data-testid="button-raid-bot-add">
                  <Zap className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                  Add Raid Bot
                  <ExternalLink className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>

              <a href="https://discord.com/oauth2/authorize?client_id=1428375851069866005&permissions=8&integration_type=0&scope=bot" target="_blank" rel="noopener noreferrer">
                <Button className="group relative px-8 py-6 text-lg font-bold bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 border-2 border-cyan-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all duration-300 hover:scale-105" data-testid="button-protector-bot-add">
                  <Shield className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                  Add Protector Bot
                  <ExternalLink className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>

            {/* Stats/Badges */}
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <Badge className="px-6 py-3 text-base bg-purple-500/20 border-purple-500 text-purple-300 hover:bg-purple-500/30" data-testid="badge-247-online">
                <Activity className="w-5 h-5 mr-2" />
                24/7 Online
              </Badge>
              <Badge className="px-6 py-3 text-base bg-cyan-500/20 border-cyan-500 text-cyan-300 hover:bg-cyan-500/30" data-testid="badge-community">
                <Users className="w-5 h-5 mr-2" />
                Trusted Community
              </Badge>
              <Badge className="px-6 py-3 text-base bg-green-500/20 border-green-500 text-green-300 hover:bg-green-500/30" data-testid="badge-security">
                <Lock className="w-5 h-5 mr-2" />
                Maximum Security
              </Badge>
            </div>
          </div>
        </section>

        {/* Raid Bot Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <Card className="bg-gradient-to-br from-red-900/20 to-pink-900/20 border-red-500/30 backdrop-blur-xl shadow-2xl shadow-red-500/20 hover:shadow-red-500/40 transition-all duration-500 overflow-hidden group" data-testid="card-raid-bot">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <CardContent className="p-8 md:p-12 relative">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-shrink-0 text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-lg shadow-red-500/50 group-hover:scale-110 transition-transform duration-300 mx-auto">
                      <Zap className="w-16 h-16 text-white animate-pulse" />
                    </div>
                     <h2 className="text-4xl md:text-5xl font-black mt-4 bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent" data-testid="text-raid-bot-title">
                      Raid Bot
                    </h2>
                  </div>
                  <div className="flex-1 w-full">
                    <p className="text-xl text-center lg:text-left text-gray-300 mb-6" data-testid="text-raid-bot-description">
                      Choose your version. Powerful raiding capabilities with our advanced command suite.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Free Version Card */}
                      <div className="border border-gray-600 rounded-xl p-6 bg-black/20 flex flex-col" data-testid="card-raid-free">
                        <h3 className="text-2xl font-bold text-white mb-4" data-testid="text-raid-free-title">Free</h3>
                        <ul className="space-y-3 text-gray-400 mb-6 flex-grow">
                          <li className="flex items-center gap-3"><Zap className="w-5 h-5 text-green-400 flex-shrink-0" /> Fast Spam</li>
                          <li className="flex items-center gap-3"><Zap className="w-5 h-5 text-green-400 flex-shrink-0" /> Bypass Text/Sentence</li>
                          <li className="flex items-center gap-3"><Zap className="w-5 h-5 text-green-400 flex-shrink-0" /> No-Admin raid bot</li>
                        </ul>
                        <a href="https://discord.com/oauth2/authorize?client_id=1427794593818345564&integration_type=1&scope=applications.commands" target="_blank" rel="noopener noreferrer" className="mt-auto">
                          <Button variant="outline" className="w-full text-white border-red-400 hover:bg-red-500 hover:text-white transition-colors duration-300" data-testid="button-install-free-bot">Install Free Bot</Button>
                        </a>
                      </div>

                      {/* Premium Version Card */}
                      <div className="border-2 border-purple-500 rounded-xl p-6 bg-purple-900/30 relative overflow-hidden flex flex-col" data-testid="card-raid-premium">
                        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-purple-500 rounded-full filter blur-3xl opacity-50"></div>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-2xl font-bold text-white" data-testid="text-raid-premium-title">Premium</h3>
                          <Badge className="bg-purple-500 text-white border-purple-400" data-testid="badge-premium">Premium</Badge>
                        </div>
                        <ul className="space-y-3 text-gray-300 flex-grow">
                          <li className="flex items-center gap-3 font-semibold"><Zap className="w-5 h-5 text-purple-400 flex-shrink-0" /> Faster Spam</li>
                          <li className="flex items-center gap-3 font-semibold"><Zap className="w-5 h-5 text-purple-400 flex-shrink-0" /> Custom Text Spam</li>
                          <li className="flex items-center gap-3 text-gray-400"><span className="font-bold text-purple-400 mr-1">+</span> All Free Features</li>
                        </ul>
                        <p className="text-xs text-center text-purple-300 mb-4">Get by boosting our server, 5€/$, or permanent.</p>
                        <a href="https://discord.gg/Jp673FdZ86" target="_blank" rel="noopener noreferrer" className="mt-auto">
                           <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border-2 border-purple-400 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300" data-testid="button-get-premium">Get Premium</Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Protector Bot Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <Card className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border-cyan-500/30 backdrop-blur-xl shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-500 overflow-hidden group" data-testid="card-protector-bot">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <CardContent className="p-8 md:p-12 relative">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0 order-2 md:order-1">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:scale-110 transition-transform duration-300">
                      <Shield className="w-16 h-16 text-white animate-pulse" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left order-1 md:order-2">
                    <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-3 mb-4">
                      <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent" data-testid="text-protector-bot-title">
                        Protector Bot
                      </h2>
                      <Badge className="bg-green-500/20 border-green-500 text-green-300 text-base px-4 py-1" data-testid="badge-fully-free">
                        Fully Free
                      </Badge>
                    </div>
                    <p className="text-xl text-gray-300 mb-6" data-testid="text-protector-bot-description">
                      Ultimate server protection with advanced auto-moderation.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-bold text-white mb-1">Anti-Slut</h3>
                          <p className="text-sm text-gray-400">Automatically filters inappropriate content.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <ScanText className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-bold text-white mb-1">Anti-Bypass Text</h3>
                          <p className="text-sm text-gray-400">Detects and stops evasive text.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <ScrollText className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-bold text-white mb-1">Moderation Channel Log</h3>
                          <p className="text-sm text-gray-400">Complete moderation activity logging.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-bold text-white mb-1">Auto Mute & Warning Role</h3>
                          <p className="text-sm text-gray-400">Configurable auto-moderation actions.</p>
                        </div>
                      </div>
                    </div>
                    <a href="https://discord.com/oauth2/authorize?client_id=1428375851069866005&permissions=8&integration_type=0&scope=bot" target="_blank" rel="noopener noreferrer">
                      <Button className="group bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border-2 border-cyan-400 px-6 py-3 text-lg font-bold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all duration-300 hover:scale-105" data-testid="button-install-protector-bot">
                        Install Protector Bot
                        <ExternalLink className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-purple-500/20">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-400 mb-4" data-testid="text-footer-copyright">
              © 2025 𝖒𝖊𝖙𝖍 - All rights reserved
            </p>
            <p className="text-sm text-gray-500" data-testid="text-footer-message">
              Join our Discord server for support and updates
            </p>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        
        .animate-pulse-slow-delay {
          animation: pulse-slow 8s ease-in-out infinite 2s;
        }
        
        .animate-pulse-slower {
          animation: pulse-slow 10s ease-in-out infinite 4s;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(168, 85, 247, 0.5)); }
          50% { filter: drop-shadow(0 0 30px rgba(168, 85, 247, 0.8)); }
        }
        
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
