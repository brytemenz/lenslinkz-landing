import React from 'react';
import { Eye, Mail, Phone, MapPin, ArrowRight, Sparkles, Shield, Users, Star, CheckCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-teal-400/20 to-blue-400/20 rounded-full blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-3 rounded-2xl shadow-lg">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                  Lenslinkz
                </span>
                <div className="flex items-center mt-1">
                  <div className="flex items-center mr-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <span className="text-sm text-gray-300 ml-2">4.9/5</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="text-sm">50K+ Users</span>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-8 text-lg leading-relaxed max-w-md">
              Revolutionizing eye care with AI-powered assessments, virtual consultations, and seamless eyewear shopping. Your vision health, reimagined.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center text-gray-300 hover:text-white transition-colors duration-300 group">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <span>hello@lenslinkz.com</span>
              </div>
              <div className="flex items-center text-gray-300 hover:text-white transition-colors duration-300 group">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <span>1-800-LENS-LINK</span>
              </div>
              <div className="flex items-center text-gray-300 hover:text-white transition-colors duration-300 group">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
          
          {/* Product Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Product</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>Features</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>How it Works</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>Pricing</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>FAQ</span>
                </a>
              </li>
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Company</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>About</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>Blog</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>Careers</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group">
                  <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-white">HIPAA Compliant</h4>
                <p className="text-sm text-gray-300">Your data is secure</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-4">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-white">FDA Approved</h4>
                <p className="text-sm text-gray-300">Medical grade tools</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-white">AI Powered</h4>
                <p className="text-sm text-gray-300">Advanced technology</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Lenslinkz. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}