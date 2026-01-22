import React from "react";
import { Heart, Users, Award, TrendingUp } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";

const AboutPage = () => {
  return (
    <AppLayout>
      <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6" data-testid="about-title">
            About <span className="text-black">Navya Clothingo</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Where comfort meets confidence - Crafting premium clothing that celebrates your unique style
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded with a passion for fashion and a commitment to quality, Navya Clothingo has been redefining the clothing industry with our unique blend of traditional craftsmanship and contemporary design.
                </p>
                <p>
                  What started as a small women's wear collection has now grown into a comprehensive fashion brand serving women, men, and children. Our journey is built on the belief that everyone deserves to feel confident and comfortable in what they wear.
                </p>
                <p>
                  Every piece in our collection is carefully curated to ensure the perfect balance of style, comfort, and quality. From elegant kurtas to trendy casuals, we bring you clothing that tells your story.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
                  alt="Fashion Store"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">What drives us every day</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-none p-8 text-center border border-gray-200 hover:border-gray-400 transition-all group">
              <div className="bg-gray-100 rounded-full p-4 inline-block mb-6 group-hover:bg-gray-200 transition-colors">
                <Heart className="h-8 w-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">Quality First</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Premium materials and impeccable craftsmanship in every piece
              </p>
            </div>

            <div className="bg-white rounded-none p-8 text-center border border-gray-200 hover:border-gray-400 transition-all group">
              <div className="bg-gray-100 rounded-full p-4 inline-block mb-6 group-hover:bg-gray-200 transition-colors">
                <Users className="h-8 w-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">Customer Focus</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Your satisfaction and comfort are our top priorities
              </p>
            </div>

            <div className="bg-white rounded-none p-8 text-center border border-gray-200 hover:border-gray-400 transition-all group">
              <div className="bg-gray-100 rounded-full p-4 inline-block mb-6 group-hover:bg-gray-200 transition-colors">
                <Award className="h-8 w-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">Excellence</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Striving for perfection in design, quality, and service
              </p>
            </div>

            <div className="bg-white rounded-none p-8 text-center border border-gray-200 hover:border-gray-400 transition-all group">
              <div className="bg-gray-100 rounded-full p-4 inline-block mb-6 group-hover:bg-gray-200 transition-colors">
                <TrendingUp className="h-8 w-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">Innovation</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Constantly evolving with the latest fashion trends
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="border-b border-gray-200 pb-8">
              <p className="text-5xl sm:text-6xl font-light text-gray-900 mb-3 tracking-tight">
                500+
              </p>
              <p className="text-sm text-gray-600 font-medium uppercase tracking-wider">Premium Designs</p>
            </div>
            <div className="border-b border-gray-200 pb-8">
              <p className="text-5xl sm:text-6xl font-light text-gray-900 mb-3 tracking-tight">
                50K+
              </p>
              <p className="text-sm text-gray-600 font-medium uppercase tracking-wider">Happy Customers</p>
            </div>
            <div className="border-b border-gray-200 pb-8">
              <p className="text-5xl sm:text-6xl font-light text-gray-900 mb-3 tracking-tight">
                98%
              </p>
              <p className="text-sm text-gray-600 font-medium uppercase tracking-wider">Satisfaction Rate</p>
            </div>
            <div className="border-b border-gray-200 pb-8">
              <p className="text-5xl sm:text-6xl font-light text-gray-900 mb-3 tracking-tight">
                5+
              </p>
              <p className="text-sm text-gray-600 font-medium uppercase tracking-wider">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block mb-6">
              <div className="w-16 h-0.5 bg-black mx-auto mb-4"></div>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Our Mission</h2>
              <div className="w-16 h-0.5 bg-black mx-auto mt-4"></div>
            </div>
          </div>
          <div className="bg-white rounded-none border border-gray-200 p-12 sm:p-16 shadow-sm">
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed font-light tracking-wide">
              To empower individuals through fashion by providing high-quality, stylish, and comfortable clothing that makes everyone feel confident and beautiful. We believe that great fashion should be accessible to all, and we're committed to making that a reality.
            </p>
          </div>
        </div>
      </section>
      </div>
    </AppLayout>
  );
};

export default AboutPage;
