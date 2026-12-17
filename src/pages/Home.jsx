import {
  CheckCircle2,
  Award,
  Users,
  Clock,
  Sparkles,
  Stethoscope,
  Dumbbell,
  HeartHandshake,
  Quote,
  ArrowRight,
} from "lucide-react";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services, doctors, testimonials } from "../data/physioData";

const approaches = [
  {
    step: "01",
    title: "Detailed Assessment",
    desc: "Root-cause biomechanical and posture evaluation before starting any therapy.",
  },
  {
    step: "02",
    title: "Personalized Rehab Plan",
    desc: "Custom recovery roadmap combining manual therapy, exercise, and electrotherapy.",
  },
  {
    step: "03",
    title: "Long-Term Prevention",
    desc: "Home exercise guidance and ergonomic coaching so pain does not return.",
  },
];

const facilities = [
  { icon: Dumbbell, title: "Modern Rehab Gym", desc: "Dedicated functional training & mobility zone." },
  { icon: Stethoscope, title: "Electrotherapy Suite", desc: "Ultrasound, TENS, IFT, and laser therapy units." },
  { icon: HeartHandshake, title: "Private Treatment Rooms", desc: "Clean, calm spaces for one-on-one sessions." },
  { icon: Sparkles, title: "Hygienic Environment", desc: "Sanitized equipment and wheelchair-accessible clinic." },
];

export default function Home() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-400 via-white to-slate-400 py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-5">
              <Award className="w-4 h-4" /> Trusted Physiotherapy & Rehab Center
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
              Move Better, Live Pain-Free with{" "}
              <span className="text-teal-600">Expert Care</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Evidence-based physiotherapy, sports injury rehabilitation, and
              post-surgical recovery tailored to help you regain strength and
              confidence faster.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact">
                Book an Appointment <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/about" variant="outline">
                Explore Our Center
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="text-2xl font-bold text-slate-900">12+</p>
                <p className="text-xs text-slate-500">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">5,000+</p>
                <p className="text-xs text-slate-500">Patients Recovered</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">98%</p>
                <p className="text-xs text-slate-500">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
              alt="Physiotherapist assisting patient during rehabilitation session"
              className="w-full h-[380px] sm:h-[460px] object-cover rounded-3xl shadow-xl"
            />
            <div className="flex items-center gap-3 absolute -bottom-5 left-0 sm:-left-5 bg-white p-2 sm:p-4 rounded-2xl shadow-lg border border-slate-100">
              <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Same-Day Slots</p>
                <p className="text-xs text-slate-500">Mon – Sat, 8 AM – 8 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80"
            alt="Physiotherapy clinic exercise equipment"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
          />
          <div>
            <SectionHeading
              badge="Who We Are"
              title="Holistic Rehabilitation Built Around You"
              subtitle="At PhysioCare, we go beyond temporary pain relief. Our certified physiotherapists combine hands-on manual therapy with targeted exercise science to treat the root cause."
              center={false}
            />
            <ul className="space-y-3 mb-7">
              {[
                "One-on-one dedicated 45-minute therapy sessions",
                "Certified MPT specialists across ortho, sports & neuro",
                "Transparent recovery milestones tracked every week",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button to="/about" variant="outline">
              Learn More About Us
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Services"
            title="Specialized Physiotherapy Treatments"
            subtitle="Comprehensive care programs designed for faster healing, better mobility, and lasting pain relief."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Treatment Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Approach"
            title="How We Guide Your Recovery"
            subtitle="A structured, step-by-step rehabilitation process focused on measurable outcomes."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {approaches.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-500 transition-colors"
              >
                <span className="text-3xl font-extrabold text-teal-600/30">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Experts Preview */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Meet Our Experts"
            title="Experienced Physiotherapists"
            subtitle="Your recovery is in safe hands with our qualified and compassionate specialists."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-64 object-cover object-top"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-sm font-medium text-teal-600 mt-1">{doc.role}</p>
                  <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" /> {doc.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Facilities & Infrastructure */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Facilities"
            title="Modern Clinic & Rehab Infrastructure"
            subtitle="Equipped with advanced modalities to support safe and effective recovery."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac) => (
              <div
                key={fac.title}
                className="p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                  <fac.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1.5">{fac.title}</h3>
                <p className="text-sm text-slate-600">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Patient Stories"
            title="What Our Patients Say"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-7 bg-white rounded-2xl border border-slate-200 shadow-sm"
              >
                <Quote className="w-8 h-8 text-teal-200 mb-4" />
                <p className="text-slate-700 leading-relaxed mb-5">"{t.quote}"</p>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-teal-600 font-medium">{t.treatment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Booking CTA */}
      <section className="py-16 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Start Your Pain-Free Journey?
          </h2>
          <p className="mt-4 text-teal-100 text-base sm:text-lg max-w-2xl mx-auto">
            Book an initial consultation with our senior physiotherapists and
            get a personalized treatment plan today.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="white">
              Schedule Your Appointment <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
