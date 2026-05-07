'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Toast from '@/components/Toast';

interface Template {
  id: string;
  specialization: string;
  work_style: string;
  default_sections: string;
}

export default function TemplatePage() {
  const [template, setTemplate] = useState<Template | null>(null);
  const [formData, setFormData] = useState({
    specialization: '',
    workStyle: 'Remote',
    defaultSections: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchTemplate();
  }, []);

  const fetchTemplate = async () => {
    try {
      const res = await fetch('/api/templates');
      if (res.ok) {
        const data = await res.json();
        setTemplate(data);
        if (data) {
          setFormData({
            specialization: data.specialization || '',
            workStyle: data.work_style || 'Remote',
            defaultSections: data.default_sections || '',
          });
        }
      }
    } catch (err) {
      console.error('Failed to fetch template:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const res = await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          specialization: formData.specialization,
          workStyle: formData.workStyle,
          defaultSections: formData.defaultSections,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to save template');
      }

      const savedTemplate = await res.json();
      setTemplate(savedTemplate);
      setSuccess('Template saved successfully!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto page-transition">
        <div className="mb-6">
          <div className="skeleton-shimmer h-4 w-32" />
        </div>
        <div className="skeleton-shimmer h-10 w-64 mb-6" />
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="skeleton-shimmer h-6 w-full mb-4" />
          <div className="skeleton-shimmer h-10 w-full mb-4" />
          <div className="skeleton-shimmer h-6 w-full mb-4" />
          <div className="skeleton-shimmer h-10 w-full mb-4" />
          <div className="skeleton-shimmer h-6 w-full mb-4" />
          <div className="skeleton-shimmer h-20 w-full mb-4" />
          <div className="skeleton-shimmer h-10 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto page-transition">
      {error && <Toast message={error} type="error" onClose={() => setError('')} />}
      {success && <Toast message={success} type="success" onClose={() => setSuccess('')} />}

      <div className="mb-6 animate-fade-in">
        <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to dashboard
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-6 animate-fade-in">
        {template ? 'Edit Template' : 'Create Template'}
      </h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200/60 p-8 animate-fade-in-scale">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-1.5">
              Specialization
            </label>
            <div className="relative">
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <input
                type="text"
                name="specialization"
                id="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
                placeholder="e.g., Full Stack Developer"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50"
              />
            </div>
          </div>

          <div>
            <label htmlFor="workStyle" className="block text-sm font-medium text-gray-700 mb-1.5">
              Work Style
            </label>
            <div className="relative">
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <select
                name="workStyle"
                id="workStyle"
                value={formData.workStyle}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50 appearance-none"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="defaultSections" className="block text-sm font-medium text-gray-700 mb-1.5">
              Default Sections (comma-separated)
            </label>
            <div className="relative">
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              <textarea
                name="defaultSections"
                id="defaultSections"
                value={formData.defaultSections}
                onChange={handleChange}
                required
                rows={4}
                placeholder="e.g., Overview, Goals, Notes, Timeline"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50 resize-none"
              />
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Enter sections separated by commas. These will be used to organize client information.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 btn-press flex items-center justify-center gap-2"
          >
            {saving && (
              <svg className="animate-spin-slow w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            )}
            {saving ? 'Saving...' : template ? 'Update Template' : 'Create Template'}
          </button>
        </form>

        {template && (
          <div className="mt-8 pt-8 border-t border-gray-200/60 animate-fade-in">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Current Template
            </h2>
            <div className="space-y-3">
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
          </div>
        )}
      </div>
    </div>
  );
}
