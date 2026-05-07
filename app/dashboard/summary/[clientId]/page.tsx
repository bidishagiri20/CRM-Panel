'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Client {
  id: string;
  name: string;
  project_summary: string;
  goals: string;
  status: string;
}

interface Template {
  specialization: string;
  work_style: string;
  default_sections: string;
}

export default function SummaryPage({ params }: { params: Promise<{ clientId: string }> }) {
  const [client, setClient] = useState<Client | null>(null);
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    params.then(({ clientId }) => {
      fetch(`/api/summary/${clientId}`)
        .then((r) => {
          if (!r.ok) throw new Error('Not found');
          return r.json();
        })
        .then((data) => {
          setClient(data.client);
          setTemplate(data.template);
          setLoading(false);
        })
        .catch(() => {
          setError('Summary not found');
          setLoading(false);
        });
    });
  }, [params]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto page-transition">
        <div className="mb-6">
          <div className="skeleton-shimmer h-4 w-32" />
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-8 md:p-10">
          <div className="skeleton-shimmer h-10 w-3/4 mb-4" />
          <div className="flex gap-3 mb-8">
            <div className="skeleton-shimmer h-6 w-24 rounded-full" />
            <div className="skeleton-shimmer h-6 w-20 rounded-full" />
          </div>
          <div className="space-y-6">
            <div className="skeleton-shimmer h-6 w-32" />
            <div className="skeleton-shimmer h-4 w-full" />
            <div className="skeleton-shimmer h-4 w-3/4" />
            <div className="skeleton-shimmer h-6 w-32 mt-8" />
            <div className="skeleton-shimmer h-4 w-full" />
            <div className="skeleton-shimmer h-4 w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="max-w-2xl mx-auto page-transition">
        <div className="mb-6 animate-fade-in">
          <Link href="/dashboard/clients" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to clients
          </Link>
        </div>
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm animate-fade-in">
          {error || 'Client not found'}
        </div>
      </div>
    );
  }

  const sections = template?.default_sections
    ? template.default_sections.split(',').map((s) => s.trim()).filter(Boolean)
    : ['Project Summary', 'Goals'];

  return (
    <div className="max-w-3xl mx-auto page-transition">
      <div className="mb-6 animate-fade-in">
        <Link href="/dashboard/clients" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to clients
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden animate-fade-in-scale">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 md:p-10 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{client.name}</h1>
          <div className="flex flex-wrap gap-2.5">
            {template && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-white/20 backdrop-blur-sm text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {template.specialization}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-white/20 backdrop-blur-sm text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {template.work_style}
                </span>
              </>
            )}
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium ${
                client.status === 'Active'
                  ? 'bg-green-400/30 text-green-100'
                  : client.status === 'Paused'
                  ? 'bg-yellow-400/30 text-yellow-100'
                  : 'bg-gray-400/30 text-gray-100'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${
                client.status === 'Active'
                  ? 'bg-green-300'
                  : client.status === 'Paused'
                  ? 'bg-yellow-300'
                  : 'bg-gray-300'
              }`} />
              {client.status}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10">
          <div className="space-y-10">
            {sections.map((section, i) => {
              const content = section.toLowerCase().includes('goal')
                ? client.goals
                : section.toLowerCase().includes('summary') || section.toLowerCase().includes('overview') || section.toLowerCase().includes('project')
                ? client.project_summary
                : '';

              return (
                <div key={section} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
                    <h2 className="text-lg font-bold text-gray-900">{section}</h2>
                  </div>
                  {content ? (
                    <div className="text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50/60 rounded-xl p-5 border border-gray-100">
                      {content}
                    </div>
                  ) : (
                    <div className="text-gray-400 italic bg-gray-50/40 rounded-xl p-5 border border-dashed border-gray-200">
                      No content defined for this section
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
