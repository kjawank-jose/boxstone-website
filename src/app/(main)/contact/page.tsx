"use client";

import { useState } from 'react';
import { submitContactForm } from '@/lib/actions';

export default function ContactPage() {
  const [formState, setFormState] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
  }>({ name: '', email: '', phone: '', message: '' });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitContactForm(formState); // Server Action
      setSubmitSuccess(true);
      setFormState({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      alert('Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Contáctanos</h1>
      
      {submitSuccess ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          <p>¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.</p>
        </div>
      ) : null}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
            Nombre completo
          </label>
          <input
            type="text"
            id="name"
            placeholder="Tu nombre completo"
            value={formState.name}
            onChange={(e) => setFormState({...formState, name: e.target.value})}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              placeholder="tu@email.com"
              value={formState.email}
              onChange={(e) => setFormState({...formState, email: e.target.value})}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="+51 999 999 999"
              value={formState.phone}
              onChange={(e) => setFormState({...formState, phone: e.target.value})}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
            Descripción del requerimiento
          </label>
          <textarea
            id="message"
            placeholder="Cuéntanos sobre tu proyecto o consulta..."
            value={formState.message}
            onChange={(e) => setFormState({...formState, message: e.target.value})}
            required
            rows={5}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ${
            isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
        </button>
      </form>
    </div>
  );
}