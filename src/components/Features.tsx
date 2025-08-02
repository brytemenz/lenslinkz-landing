import React, { useEffect, useRef, useState } from 'react';
import { Brain, Shield, CheckCircle, Clock, Users, Smartphone, Sparkles, Zap, Star } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Assessments',
    description: 'Advanced artificial intelligence analyzes your vision patterns for accurate preliminary assessments',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-50 to-pink-50',
    details: 'Machine learning algorithms trained on thousands of eye exams',
    benefits: ['Instant Results', '95% Accuracy', 'Real-time Analysis']
  },
  {
    icon: Shield,
    title: 'Secure & HIPAA Compliant',
    description: 'Bank-level encryption ensures your medical information stays private and secure',
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'from-teal-50 to-cyan-50',
    details: 'End-to-end encryption protects your sensitive health data',
    benefits: ['256-bit Encryption', 'HIPAA Certified', 'Secure Storage']
  },
  {
    icon: CheckCircle,
    title: 'Verified Vendors',
    description: 'All eyewear partners are thoroughly vetted for quality, authenticity, and customer satisfaction',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-50 to-emerald-50',
    details: 'Rigorous quality checks and customer review systems',
    benefits: ['Quality Guaranteed', 'Authentic Products', '30-day Returns']
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Book appointments and access your eye care records anytime, anywhere',
    color: 'from-blue-500 to-indigo-500',
    bgColor: 'from-blue-50 to-indigo-50',
    details: 'Round-the-clock access to your vision health dashboard',
    benefits: ['Always Available', 'Instant Booking', 'Live Support']
  },
  {
    icon: Users,
    title: 'Licensed Professionals',
    description: 'Connect with board-certified optometrists and eye care specialists',
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-50 to-red-50',
    details: 'Verified credentials and continuous professional development',
    benefits: ['Board Certified', 'Expert Guidance', 'Personalized Care']
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Seamless experience across all devices with our responsive platform',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'from-violet-50 to-purple-50',
    details: 'Optimized for smartphones, tablets, and desktop computers',
    benefits: ['Cross-Platform', 'Responsive Design', 'Fast Loading']
  }
];

export default function Features() {
  const [visibleFeatures, setVisibleFeatures] = useState<boolean[]>(new Array(features.length).fill(false));
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            features.forEach((_, index) => {
              setTimeout(() => {
                setVisibleFeatures(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="features" className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-cyan-200 to-teal-200 rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-full text-teal-700 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Cutting-edge Technology
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Why Choose Lenslinkz?
          </h2>
          <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the next generation of eye care with cutting-edge technology and personalized service
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform border border-gray-100 cursor-pointer ${visibleFeatures[index] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Interactive Background Pattern */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-100/20 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700"></div>
              </div>
              
              {/* Icon Container */}
              <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${feature.color} rounded-3xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                <feature.icon className="w-10 h-10 text-white" />
                <div className="absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 group-hover:text-teal-700 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Benefits List */}
              <div className="space-y-3 mb-6">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <CheckCircle className="w-4 h-4 text-teal-500 mr-3 flex-shrink-0" />
                    <span className="text-sm font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Expandable Details */}
              <div className={`overflow-hidden transition-all duration-500 ${hoveredFeature === index ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-sm text-teal-600 font-medium">
                    {feature.details}
                  </p>
                </div>
              </div>

              {/* Interactive Hover Elements */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats Section */}
        <div className="mt-16 lg:mt-20 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">4.9/5</h3>
              <p className="text-gray-600 text-sm">Customer Rating</p>
            </div>
            
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">50K+</h3>
              <p className="text-gray-600 text-sm">Happy Customers</p>
            </div>
            
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">100%</h3>
              <p className="text-gray-600 text-sm">Secure & Private</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}