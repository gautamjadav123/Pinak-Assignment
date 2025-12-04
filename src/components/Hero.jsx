import React from "react";

export default function Hero() {
  return (
    <section className="pt-12 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900">
            Build beautiful interfaces with confidence
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Use reusable components, clear spacing, and responsive design to
            ship fast. This template demonstrates a professional landing page
            built with React and TailwindCSS.
          </p>

          <div className="mt-8 flex gap-4">
            <a href="#contact" className="btn bg-slate-900 text-white">
              Request Demo
            </a>
            <a href="#services" className="btn border border-slate-200">
              Explore Services
            </a>
          </div>

          <div className="mt-6 text-sm text-slate-500">
            Free resources: Unsplash images, Heroicons, and Undraw
            illustrations.
          </div>
        </div>

        <div className="order-first lg:order-last">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=12345"
              alt="Hero"
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
