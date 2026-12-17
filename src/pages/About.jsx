import {
  Target,
  Eye,
  CheckCircle2,
  Award,
  ShieldCheck,
  HeartPulse,
  ArrowRight,
} from "lucide-react";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services, doctors } from "../data/physioData";

const whyChooseUs = [
  {
    icon: Award,
    title: "Certified Specialists",
    desc: "Every therapist holds a Master's in Physiotherapy (MPT) with clinical specialization.",
  },
  {
    icon: HeartPulse,
    title: "1-on-1 Attention",
    desc: "No crowded rooms—your therapist stays focused on your form and comfort throughout.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Based Care",
    desc: "We follow globally recognized orthopedic and neuro-rehabilitation protocols.",
  },
];

export default function About() {
  return (
    <div>
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-teal-500/20 text-teal-300">
            About PhysioCare
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Dedicated to Restoring Movement & Independence
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Over 12 years of clinical excellence helping patients recover from
            injuries, surgeries, and chronic pain with compassion and precision.
          </p>
        </div>
      </section>

      {/* Detailed Introduction & Experience */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              badge="Our Story"
              title="12+ Years of Trusted Rehabilitation Care"
              center={false}
            />
            <p className="text-slate-600 leading-relaxed mb-4">
              Founded in 2014, PhysioCare Rehabilitation Center was built with a
              simple goal: to bridge the gap between hospital discharge and full
              physical recovery. We treat patients of all ages—from athletes
              recovering from ACL tears to seniors regaining balance and joint
              mobility.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our multidisciplinary clinic integrates manual therapy, dry
              needling, electrotherapy, and progressive strength training under
              one roof so every patient experiences steady, measurable progress.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
            alt="PhysioCare clinic interior"
            className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              To deliver accessible, science-backed physiotherapy that empowers
              every patient to overcome pain, avoid unnecessary surgery, and
              return to the activities they love.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              To be the most trusted community rehabilitation center known for
              clinical excellence, ethical patient care, and long-term wellness
              education.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services & Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Treatments & Methods"
            title="Our Core Specializations"
            subtitle="Every program blends manual mobilization, therapeutic exercises, and modern pain-relief modalities."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Physiotherapist Profiles */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Clinical Team"
            title="Physiotherapist Profiles & Qualifications"
            subtitle="Meet the specialists leading your assessment and recovery sessions."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-64 object-cover object-top"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-sm font-semibold text-teal-600 mt-1">{doc.role}</p>
                  <p className="text-xs text-slate-500 mt-2">{doc.experience}</p>
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      IAP Registered Physiotherapist
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      Certified Manual & Dry Needling Specialist
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Why Choose Us"
            title="Patient-First Care at Every Step"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="p-7 rounded-2xl bg-slate-50 border border-slate-200 text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-teal-600 text-white flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Have Questions About Your Recovery?</h2>
          <p className="mt-3 text-teal-100">
            Speak with our care coordinators or book an in-clinic evaluation today.
          </p>
          <div className="mt-7">
            <Button to="/contact" variant="white">
              Contact Our Clinic <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}