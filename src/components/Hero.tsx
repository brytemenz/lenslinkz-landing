import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Sparkles, Eye, CheckCircle, Star } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20 lg:py-32 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/70 to-slate-900/90" />
        <div className="absolute top-20 right-10 w-80 h-80 bg-gradient-to-br from-teal-400/30 to-blue-400/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-left">
            <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/40 rounded-full text-teal-300 text-sm font-medium mb-8 transition-all duration-1000 backdrop-blur-sm shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Sparkles className="w-4 h-4 mr-2 animate-spin-slow" />
              <span className="font-semibold">Now accepting early access members</span>
              <div className="ml-3 w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            </div>
            
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 lg:mb-8 transition-all duration-1000 delay-200 leading-tight ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <span className="block mb-2">Clear Vision,</span>
              <span className="bg-gradient-to-r from-teal-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x">
                Simplified Care
              </span>
            </h1>
            
            <p className={`text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 lg:mb-12 leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Connect with licensed optometrists, get AI-powered eye assessments, and shop premium eyewear—all from the comfort of your home. 
              <span className="text-teal-400 font-semibold block mt-2"> Your vision health, reimagined.</span>
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 mb-12 lg:mb-16 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <button className="group relative bg-gradient-to-r from-teal-500 to-blue-600 text-white px-8 sm:px-12 py-4 sm:py-6 rounded-2xl text-lg sm:text-xl font-semibold hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex items-center overflow-hidden hover:scale-105 w-full sm:w-auto justify-center shadow-lg">
                <span className="relative z-10">Join the Waitlist</span>
                <ArrowRight className="relative z-10 ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              
              <button className="group flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 w-full sm:w-auto">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-white/10 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center mr-4 group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 border border-white/20">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 group-hover:scale-110 transition-transform duration-300 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-medium">Watch Demo</span>
              </button>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl">
                  <Eye className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">AI-Powered Assessment</h3>
                <p className="text-gray-300 mb-6">Get instant preliminary eye assessments using our advanced AI technology</p>
                
                <div className="space-y-4">
                  <div className="flex items-center text-gray-300 group">
                    <div className="w-8 h-8 bg-teal-500/20 rounded-full flex items-center justify-center mr-3 group-hover:bg-teal-500/40 transition-colors duration-300">
                      <CheckCircle className="w-4 h-4 text-teal-400" />
                    </div>
                    <span className="text-sm font-medium">Instant Results</span>
                  </div>
                  <div className="flex items-center text-gray-300 group">
                    <div className="w-8 h-8 bg-teal-500/20 rounded-full flex items-center justify-center mr-3 group-hover:bg-teal-500/40 transition-colors duration-300">
                      <CheckCircle className="w-4 h-4 text-teal-400" />
                    </div>
                    <span className="text-sm font-medium">Accurate Analysis</span>
                  </div>
                  <div className="flex items-center text-gray-300 group">
                    <div className="w-8 h-8 bg-teal-500/20 rounded-full flex items-center justify-center mr-3 group-hover:bg-teal-500/40 transition-colors duration-300">
                      <CheckCircle className="w-4 h-4 text-teal-400" />
                    </div>
                    <span className="text-sm font-medium">Professional Grade</span>
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                  <div className="flex items-center mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-300 font-medium">4.9/5 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 