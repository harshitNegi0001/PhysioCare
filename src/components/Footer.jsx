import { Link } from "react-router-dom";
import { HeartPulse, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-white mb-4">
              <div className="p-2 rounded-lg bg-teal-600 text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold">
                Physio<span className="text-teal-400">Care</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Evidence-based physiotherapy and rehabilitation center dedicated to
              restoring mobility, relieving pain, and improving quality of life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-teal-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-teal-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-teal-400 transition-colors">
                  Contact & Appointments
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white font-semibold mb-4">Specializations</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Orthopedic Rehabilitation</li>
              <li>Sports Injury Therapy</li>
              <li>Neurological Physiotherapy</li>
              <li>Spine & Posture Care</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <span>42 Wellness Plaza, Sector 18, New Delhi – 110001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-teal-400">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="mailto:care@physiocare.in" className="hover:text-teal-400">
                  care@physiocare.in
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Mon – Sat: 8:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} PhysioCare Rehabilitation Center. All rights reserved.
        </div>
      </div>
    </footer>
  );
}