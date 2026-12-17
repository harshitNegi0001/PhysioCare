import { Bone, Activity, Brain, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const iconMap = {
  Bone: Bone,
  Activity: Activity,
  Brain: Brain,
  ShieldCheck: ShieldCheck,
};

export default function ServiceCard({ title, shortDesc, icon }) {
  const IconComponent = iconMap[icon] || Activity;

  return (
    <div className="group p-6 bg-white border border-slate-200 rounded-2xl hover:border-teal-500 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{shortDesc}</p>
      </div>

      <Link
        to="/contact"
        className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-teal-600 group-hover:gap-2.5 transition-all"
      >
        Book Session <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}