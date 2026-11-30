import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Handshake, CheckCircle } from 'lucide-react';
import { api } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    type: 'General',
    message: ''
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    try {
      const res = await api.submitContact(form);
      setStatus({ loading: false, success: true, error: '' });
      setForm({ name: '', email: '', subject: '', type: 'General', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.message || 'Failed to submit' });
    }
  };

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Get in Touch
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            CONTACT SEME FC
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Reach out for sponsorship opportunities, youth trials, friendly matches, or general club inquiries.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information & Match Ground Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-950 text-white p-8 rounded-3xl border border-emerald-800 space-y-6">
              <h3 className="font-heading font-black text-2xl text-white">Club Secretarial Office</h3>
              <p className="text-emerald-200 text-xs leading-relaxed">
                Our administrative staff and technical bench respond promptly to inquiries from fans, scouts, prospective partners, and sponsors.
              </p>

              <div className="space-y-4 text-xs">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Seme Sports Ground, Kombewa Town, Kisumu County, Kenya</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>+254 712 345 678</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>info@semefc.co.ke / media@semefc.co.ke</span>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-900 flex items-center space-x-2 text-xs font-bold text-amber-300">
                <Handshake className="w-4 h-4" />
                <span>Open for Kit & Pitchside Sponsorships</span>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-heading font-black text-2xl text-slate-900 mb-2">Send Us an Inquiry</h3>
            <p className="text-xs text-slate-500 mb-6">Fill in the form below and our team will get in touch.</p>

            {status.success && (
              <div className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" /> Message sent successfully! Seme FC officials will reply soon.
              </div>
            )}

            {status.error && (
              <div className="p-4 mb-6 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                {status.error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Inquiry Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  >
                    <option value="General">General Inquiry</option>
                    <option value="Sponsorship">Sponsorship & Partnership</option>
                    <option value="Trials">Youth Academy & Player Trials</option>
                    <option value="Media">Media & Press</option>
                    <option value="Store">Merchandise Order Query</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Short summary"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Message</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Tell us more about your inquiry..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? 'Sending...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
