import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, CheckCircle, Sparkles, Users, Star, Eye, Shield } from 'lucide-react';

export default function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [memberCount, setMemberCount] = useState(2847);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      setIsSticky(scrollPosition > windowHeight * 0.5 && scrollPosition < documentHeight - windowHeight * 1.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMemberCount(prev => prev + Math.floor(Math.random() * 3));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitted(true);
    setIsLoading(false);
    setEmail('');
    setMemberCount(prev => prev + 1);
  };

  const StickyForm = () => (
    <div className={`fixed bottom-6 left-6 right-6 z-50 transition-all duration-500 ${isSticky && !isSubmitted ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
      <div className="max-w-md mx-auto bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Sparkles className="w-5 h-5 text-teal-500 mr-2" />
            <span className="font-semibold text-gray-900">Join the Waitlist</span>
          </div>
          <button 
            onClick={() => setIsSticky(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50"
          >
            {isLoading ? '...' : 'Join'}
          </button>
        </form>
      </div>
    </div>
  );

  if (isSubmitted) {
    return (
      <>
        <section className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full blur-3xl opacity-30 animate-float"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-cyan-200 to-teal-200 rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
          </div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
              {/* Success Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-teal-50/50 animate-pulse-slow"></div>
              
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Welcome to the Future! 🎉
                </h2>
                
                <p className="text-xl text-gray-600 mb-6">
                  You're now part of an exclusive group of {memberCount.toLocaleString()} early adopters
                </p>
                
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-8">
                  <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mr-3"></div>
                      We'll notify you when Lenslinkz launches
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      Get exclusive early access benefits
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                      Receive special launch discounts
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-teal-600 hover:text-teal-700 font-medium transition-colors duration-200"
                >
                  Add another email →
                </button>
              </div>
            </div>
          </div>
        </section>
        <StickyForm />
      </>
    );
  }

  return (
    <>
      <section id="waitlist" className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full blur-3xl opacity-30 animate-float"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-cyan-200 to-teal-200 rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
            {/* Interactive Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-50/30 to-blue-50/30 opacity-0 hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative">
              {/* Member Count Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-teal-100 to-blue-100 border border-teal-200 rounded-full text-teal-700 text-sm font-medium mb-6">
                <Users className="w-4 h-4 mr-2" />
                {memberCount.toLocaleString()} members and counting
                <div className="ml-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Be the First to Experience the Future
              </h2>
              <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join our exclusive waitlist and get early access to revolutionary eye care technology
              </p>
              
              <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <div className="relative flex flex-col sm:flex-row gap-4 bg-white rounded-2xl p-2">
                    <div className="relative flex-1">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors duration-200" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-200 hover:border-teal-300"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group/btn relative bg-gradient-to-r from-teal-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></div>
                      {isLoading ? (
                        <div className="relative z-10 w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span className="relative z-10">Join Waitlist</span>
                          <ArrowRight className="relative z-10 ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
              
              <p className="text-sm text-gray-500 mb-8">
                No spam, ever. Unsubscribe at any time.
              </p>
              
              {/* Benefits Grid */}
              <div className="grid sm:grid-cols-3 gap-6 text-sm">
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <CheckCircle className="w-8 h-8 text-teal-600 mb-2" />
                  <span className="font-medium text-gray-700">Early Access Benefits</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <Sparkles className="w-8 h-8 text-blue-600 mb-2" />
                  <span className="font-medium text-gray-700">Exclusive Discounts</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <Mail className="w-8 h-8 text-purple-600 mb-2" />
                  <span className="font-medium text-gray-700">Product Updates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <StickyForm />
    </>
  );
}