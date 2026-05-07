'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Client {
  id: string;
  name: string;
  status: string;
}

interface Template {
  specialization: string;
  work_style: string;
  default_sections: string;
}

export default function DashboardPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/clients').then((r) => r.json()),
      fetch('/api/templates').then((r) => r.json()),
    ])
      .then(([clientsData, templateData]) => {
        setClients(Array.isArray(clientsData) ? clientsData : []);
        setTemplate(templateData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 page-transition">
        <div>
          <div className="skeleton-shimmer h-8 w-48 mb-2" />
          <div className="skeleton-shimmer h-4 w-64" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="skeleton-shimmer h-6 w-32 mb-4" />
            <div className="skeleton-shimmer h-4 w-full mb-3" />
            <div className="skeleton-shimmer h-4 w-3/4 mb-3" />
            <div className="skeleton-shimmer h-4 w-1/2" />
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="skeleton-shimmer h-6 w-32 mb-4" />
            <div className="skeleton-shimmer h-4 w-full mb-3" />
            <div className="skeleton-shimmer h-4 w-3/4 mb-3" />
            <div className="skeleton-shimmer h-4 w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 page-transition">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Manage your template and clients.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Template Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200/60 p-6 card-lift animate-fade-in stagger-1" style={{ opacity: 0 }}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Your Template</h2>
            </div>
            <Link
              href="/dashboard/template"
              className="text-sm text-blue-600 hover:underline font-medium flex items-center gap-1"
            >
              {template ? 'Edit' : 'Create'}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {template ? (
            <div className="space-y-4">
              <div className="p-3 bg-gray-50/80 rounded-lg">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Specialization</p>
                <p className="text-gray-900 font-semibold">{template.specialization}</p>
              </div>
              <div className="p-3 bg-gray-50/80 rounded-lg">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Work Style</p>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium bg-blue-50 text-blue-700">
                  {template.work_style}
                </span>
              </div>
              <div className="p-3 bg-gray-50/80 rounded-lg">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Default Sections</p>
                <div className="flex flex-wrap gap-1.5">
                  {template.default_sections.split(',').map((s) => (
                    <span key={s} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-xs text-gray-700">
                      {s.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm mb-3">No template yet</p>
              <Link href="/dashboard/template" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
                Create your template
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Link>
            </div>
          )}
        </div>

        {/* Clients Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200/60 p-6 card-lift animate-fade-in stagger-2" style={{ opacity: 0 }}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Clients</h2>
            </div>
            <Link
              href="/dashboard/clients/new"
              className="text-sm text-blue-600 hover:underline font-medium flex items-center gap-1"
            >
              + New
            </Link>
          </div>

          {clients.length > 0 ? (
            <div className="space-y-2">
              {clients.slice(0, 5).map((client, i) => (
                <Link
                  key={client.id}
                  href={`/dashboard/clients/${client.id}`}
                  className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-gray-50 transition group animate-fade-in"
                  style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}
                >
                  <span className="text-gray-900 font-medium group-hover:text-blue-600 transition">{client.name}</span>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium transition ${
                      client.status === 'Active'
                        ? 'bg-green-100 text-green-700 badge-active'
                        : client.status === 'Paused'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {client.status}
                  </span>
                </Link>
              ))}
              {clients.length > 5 && (
                <Link
                  href="/dashboard/clients"
                  className="block pt-2 text-sm text-blue-600 hover:underline font-medium text-center"
                >
                  View all {clients.length} clients
                </Link>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm mb-3">No clients yet</p>
              <Link href="/dashboard/clients/new" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
                Add your first client
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 animate-fade-in stagger-3" style={{ opacity: 0 }}>
        {[
          { label: 'Total Clients', value: clients.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'Active', value: clients.filter(c => c.status === 'Active').length, color: 'bg-green-50 text-green-700' },
          { label: 'Completed', value: clients.filter(c => c.status === 'Completed').length, color: 'bg-gray-100 text-gray-700' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200/60 p-4 text-center card-lift">
            <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
