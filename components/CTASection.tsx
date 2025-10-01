import { Button } from '@/components/ui/button';
import Link from "next/link";
export function CTASection() {
  return (
    <section className="bg-primary">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:py-20 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl leading-tight">
          <span className="block">Unlock your potential.</span>
          <span className="block text-lg sm:text-xl font-normal mt-4 max-w-4xl mx-auto">
            Ekta, Deep, Karan, Bhovesh, and many others aced interviews based on their Demo Day projects. 
            It's your time now. Register, become Pro, and showcase your project at Demo Day for portfolio 
            building, interview preparation, and job opportunities.
          </span>
        </h2>
        <div className="mt-8 flex justify-center">
          <Link
            href="https://skillcaptain.app/fe/pro"
            target="_blank"
            className="px-6 py-3 rounded-lg bg-gray-100 text-blue-600 font-semibold shadow-lg hover:bg-blue transition"
          >
            Become a Pro Student
          </Link>
        </div>
      </div>
    </section>
  );
}