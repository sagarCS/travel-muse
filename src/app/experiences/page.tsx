import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Experiences | TravelMuse',
  description: 'Discover unique travel experiences curated just for you.',
};

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="section-padding">
        <div className="container-custom mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                           bg-gradient-to-r from-terracotta-100 to-ocean-100 
                           text-terracotta-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Coming Soon</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-display font-bold text-sand-900 mb-6">
              Unique{' '}
              <span className="gradient-text">Experiences</span>
            </h1>

            <p className="text-lg text-sand-600 mb-8">
              We&apos;re curating extraordinary travel experiences from around the world. 
              From cooking classes with local chefs to private cultural tours, 
              get ready to discover something amazing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/destinations" className="btn-primary">
                Explore Destinations
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/personalize" className="btn-secondary">
                Get Personalized Picks
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
