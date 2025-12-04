import React from "react";
import {
  BoltIcon,
  ScaleIcon,
  DeviceTabletIcon,
} from "@heroicons/react/24/outline";

const services = [
  {
    id: 1,
    icon: <BoltIcon className="h-6 w-6" />,
    title: "Fast Performance",
    desc: "Optimized components and minimal CSS for fast load times.",
  },
  {
    id: 2,
    icon: <ScaleIcon className="h-6 w-6" />,
    title: "Accessible",
    desc: "Semantic markup and focus states for keyboard users.",
  },
  {
    id: 3,
    icon: <DeviceTabletIcon className="h-6 w-6" />,
    title: "Responsive",
    desc: "Mobile-first layouts that look great on any device.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold">Services we offer</h2>
        <p className="mt-3 text-slate-600">
          Well-crafted UI sections ready to be reused across projects.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.id}
            className="p-6 border rounded-xl shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-slate-100">
              {s.icon}
            </div>
            <h3 className="mt-4 font-semibold text-lg">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
