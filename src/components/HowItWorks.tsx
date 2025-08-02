import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Video, ShoppingBag, ArrowRight, CheckCircle, Star } from 'lucide-react';

const steps = [
  {
    icon: Calendar,
    title: 'Book Appointment',
    description: 'Schedule your virtual consultation with a licensed optometrist at your convenience',
    color: 'from-teal-500 to-teal-600',
    bgColor: 'from-teal-50 to-teal-100',
    delay: 0,
    features: ['Flexible scheduling', '24/7 availability', 'Quick setup']
  },
  {
    icon: Video,
    title: 'Virtual Consultation',
    description: 'Connect securely for your comprehensive eye examination and professional consultation',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'from-blue-50 to-blue-100',
    delay: 200,
    features: ['AI-powered assessment', 'Real-time analysis', 'Expert guidance']
  },
  {
    icon: ShoppingBag,
    title: 'Get Your Eyewear',
    description: 'Browse our curated collection and receive your prescription glasses at home',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'from-purple-50 to-purple-100',
    delay: 400,
    features: ['Premium frames', 'Fast delivery', '30-day guarantee']
  }
];

export default function HowItWorks() {
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>([false, false, false]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((_, index) => {
              setTimeout(() => {
                setVisibleSteps(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, steps[index].delay);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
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
            <CheckCircle className="w-4 h-4 mr-2" />
            Simple 3-Step Process
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get professional eye care in three simple steps. From booking to delivery, we've made it seamless.
          </p>
        </div>
        
        {/* Steps Grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connection Lines */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 left-full w-full h-0.5 z-0 transform -translate-y-1/2">
                  <div className="h-full bg-gradient-to-r from-gray-200 via-teal-200 to-transparent transform translate-x-6">
                    <div className="h-full bg-gradient-to-r from-teal-400 to-blue-400 transform origin-left scale-x-0 animate-expand-line" style={{ animationDelay: `${index * 0.5 + 1}s` }}></div>
                  </div>
                  <ArrowRight className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-8 w-5 h-5 text-teal-400 opacity-0 animate-fade-in" style={{ animationDelay: `${index * 0.5 + 1.5}s` }} />
                </div>
              )}
              
              {/* Step Card */}
              <div className={`relative bg-white rounded-3xl p-8 lg:p-10 text-center hover:shadow-2xl transition-all duration-500 transform border border-gray-100 group-hover:border-teal-200 group-hover:-translate-y-2 ${visibleSteps[index] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Step Number Badge */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>
                
                {/* Icon Container */}
                <div className={`relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r ${step.color} rounded-3xl mb-8 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                  <step.icon className="w-12 h-12 text-white" />
                  <div className="absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                
                <h3 className="relative text-2xl lg:text-3xl font-bold text-gray-900 mb-4 group-hover:text-teal-700 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="relative text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">
                  {step.description}
                </p>

                {/* Features List */}
                <div className="relative space-y-3">
                  {step.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                      <CheckCircle className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0" />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-16 h-1 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 lg:mt-20">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-2xl text-lg font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
            <span>Get Started Today</span>
            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
          <p className="text-gray-600 mt-4 text-sm">
            Join thousands of satisfied customers who trust us with their vision care
          </p>
        </div>
      </div>
    </section>
  );
}