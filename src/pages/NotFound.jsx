import { AlertCircle, ArrowLeft } from "lucide-react";
import Button from "../components/Button";
import NotFoundIllustration from "../components/NotFoundIllustration";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="text-center max-w-md">
        <div className="w-85 h-75 mx-auto rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-2">
          <NotFoundIllustration className="" />
        </div>
        <p className="text-sm font-bold uppercase tracking-wider text-teal-600">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
          Page Not Found
        </h1>
        <p className="mt-3 text-slate-600 text-sm sm:text-base">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Button to="/">
            <ArrowLeft className="w-4 h-4" /> Back to Homepage
          </Button>
        </div>
      </div>
    </section>
  );
}