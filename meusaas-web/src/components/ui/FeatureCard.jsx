import React from 'react';

export default function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
        <Icon className="h-7 w-7 text-emerald-500" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}