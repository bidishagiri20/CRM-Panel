'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Toast from '@/components/Toast';

interface Client {
  id: string;
  name: string;
  project_summary: string;
  goals: string;
  status: string;
}

export default function EditClientPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [clientId, setClientId] = useState<string>('');
  const [form, setForm] = useState({
    name: '',
    projectSummary: '',
    goals: '',
    status: 'Active',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    params.then(({ id }) => {
      setClientId(id);
      fetch(`/api/clients/${id}`)
        .then((r) => {
          if (!r.ok) throw new Error('Not found');
          return r.json();
        })
        .then((data: Client) => {
          setForm({
            name: data.name,
            projectSummary: data.project_summary,
            goals: data.goals,
            status: data.status,
          });
          setLoading(false);
        })
        .catch(() => {
          setError('Client not found');
          setLoading(false);
        });
    });
  }, [params]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const res = await fetch(`/api/clients/${clientId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to update client');
      }

      router.push('/dashboard/clients');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto page-transition">
        <div className="mb-6">
          <div className="skeleton-shimmer h-4 w-32" />
        </div>
        <div className="skeleton-shimmer h-10 w-48 mb-6" />
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="skeleton-shimmer h-6 w-full mb-4" />
          <div className="skeleton-shimmer h-10 w-full mb-4" />
          <div className="skeleton-shimmer h-6 w-full mb-4" />
          <div className="skeleton-shimmer h-20 w-full mb-4" />
          <div className="skeleton-shimmer h-6 w-full mb-4" />
          <div className="skeleton-shimmer h-20 w-full mb-4" />
          <div className="skeleton-shimmer h-10 w-full mb-4" />
          <div className="skeleton-shimmer h-10 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto page-transition">
      {error && <Toast message={error} type="error" onClose={() => setError('')} />}

      <div className="mb-6 animate-fade-in">
        <Link href="/dashboard/clients" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to clients
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-6 animate-fade-in">Edit Client</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200/60 p-8 space-y-6 animate-fade-in-scale">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Client Name
          </label>
          <div className="relative">
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50"
            />
          </div>
        </div>

        <div>
          <label htmlFor="projectSummary" className="block text-sm font-medium text-gray-700 mb-1.5">
            Project Summary
          </label>
          <div className="relative">
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <textarea
              id="projectSummary"
              name="projectSummary"
              value={form.projectSummary}
              onChange={handleChange}
              required
              rows={4}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50 resize-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="goals" className="block text-sm font-medium text-gray-700 mb-1.5">
            Goals
          </label>
          <div className="relative">
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <textarea
              id="goals"
              name="goals"
              value={form.goals}
              onChange={handleChange}
              required
              rows={4}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50 resize-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1.5">
            Status
          </label>
          <div className="relative">
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition bg-gray-50/50 appearance-none"
            >
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition disabled:opacity-50 shadow-lg shadow-blue-600/20 btn-press flex items-center gap-2"
          >
            {saving && (
              <svg className="animate-spin-slow w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            )}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <Link
            href="/dashboard/clients"
            className="px-6 py-2.5 rounded-xl font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
