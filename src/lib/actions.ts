"use server";

import { insertContact, type ContactFormData } from './supabase';

export async function submitContactForm(formData: ContactFormData) {
  // Validar los datos del formulario
  if (!formData.name || !formData.email || !formData.phone || !formData.message) {
    throw new Error('Todos los campos son obligatorios');
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    throw new Error('Formato de email inválido');
  }

  // Validar formato de teléfono (ejemplo básico)
  const phoneRegex = /^[\+]?[0-9\s\-\(\)]{7,15}$/;
  if (!phoneRegex.test(formData.phone)) {
    throw new Error('Formato de teléfono inválido');
  }

  // Insertar el contacto en la base de datos
  const result = await insertContact(formData);
  
  if (!result.success) {
    throw new Error(result.error || 'Error al guardar el contacto');
  }
  
  return { success: true };
}