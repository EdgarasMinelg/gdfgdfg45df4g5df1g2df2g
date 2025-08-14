import React, { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const services = [
  'AI Agent',
  'Email Automation',
  'Website Creation',
  'Social Media Automation',
  'Other'
];

const WEBHOOK_URL = 'https://hook.eu2.make.com/zx3bs4z9b6537rivd6kh31yenrqg7tk2';

export default function Consultation() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    companyName: '',
    problems: '',
    additionalInfo: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Submit to Supabase
      const { error: supabaseError } = await supabase
        .from('consultations')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            service: formData.service,
            company_name: formData.companyName,
            problems: formData.problems,
            additional_info: formData.additionalInfo || null
          }
        ]);

      if (supabaseError) throw supabaseError;

      // Send to Make.com webhook
      const webhookResponse = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          companyName: formData.companyName,
          problems: formData.problems,
          additionalInfo: formData.additionalInfo || null,
          submittedAt: new Date().toISOString()
        })
      });

      if (!webhookResponse.ok) {
        throw new Error('Failed to trigger webhook');
      }

      setIsSubmitted(true);
    } catch (err) {
      setError('Failed to submit consultation request. Please try again.');
      console.error('Error submitting consultation:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-black text-white font-['Space_Mono'] flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-black/50 backdrop-blur-sm border border-[#730404] rounded-lg p-8 text-center">
            <h1 className="text-4xl font-bold mb-6 glow">Thank You!</h1>
            <p className="text-white text-xl mb-8 leading-relaxed">
              We've received your consultation request and will get back to you within 24 hours.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-8 py-4 bg-[#730404] rounded-lg hover-glow inline-flex items-center space-x-2 text-lg"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white font-['Space_Mono']">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-white hover:text-white mb-8 text-lg"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="bg-black/50 backdrop-blur-sm border border-[#730404] rounded-lg p-8">
          <h1 className="text-4xl font-bold mb-4 glow">Book Your Consultation</h1>
          <p className="text-white mb-8 text-lg leading-relaxed">
            Take the first step towards automating your business. Fill out the form below and we'll get back to you within 24 hours.
          </p>

          {error && (
            <div className="bg-red-900/50 border border-red-500 text-white px-4 py-3 rounded mb-6 text-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-lg mb-2">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-[#730404] rounded focus:outline-none focus:border-white text-lg"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-lg mb-2">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-[#730404] rounded focus:outline-none focus:border-white text-lg"
              />
            </div>

            <div>
              <label htmlFor="service" className="block text-lg mb-2">Select Service *</label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-[#730404] rounded focus:outline-none focus:border-white text-lg"
              >
                <option value="">Select a service...</option>
                {services.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="companyName" className="block text-lg mb-2">Company Name *</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-[#730404] rounded focus:outline-none focus:border-white text-lg"
              />
            </div>

            <div>
              <label htmlFor="problems" className="block text-lg mb-2">What problems are you looking to solve? *</label>
              <textarea
                id="problems"
                name="problems"
                required
                value={formData.problems}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-black border border-[#730404] rounded focus:outline-none focus:border-white text-lg"
              />
            </div>

            <div>
              <label htmlFor="additionalInfo" className="block text-lg mb-2">Additional Information</label>
              <textarea
                id="additionalInfo"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-black border border-[#730404] rounded focus:outline-none focus:border-white text-lg"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-[#730404] rounded hover-glow flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              <span>{isSubmitting ? 'Submitting...' : 'Submit'}</span>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}