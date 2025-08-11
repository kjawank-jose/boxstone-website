import { createClient } from '@supabase/supabase-js';

// Tipos para los datos del formulario de contacto
export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

// Tipos para las entradas de la base de datos
export type ContactEntry = ContactFormData & {
  id: number;
  created_at: string;
};

// Obtener las variables de entorno
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Validar que las variables de entorno estén presentes
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️  Supabase URL y/o clave anónima no configuradas. Algunas funciones pueden no funcionar correctamente.');
}

// Crear el cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Función para insertar un nuevo contacto
export async function insertContact(contactData: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('contacts')
      .insert([contactData]);

    if (error) {
      console.error('Error al insertar contacto:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Error inesperado al insertar contacto:', error);
    return { success: false, error: 'Error inesperado al guardar el contacto' };
  }
}

// Función para obtener todos los contactos (solo para administradores)
export async function getAllContacts(): Promise<{ data?: ContactEntry[]; error?: string }> {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error al obtener contactos:', error);
      return { error: error.message };
    }

    return { data: data as ContactEntry[] };
  } catch (error) {
    console.error('Error inesperado al obtener contactos:', error);
    return { error: 'Error inesperado al obtener los contactos' };
  }
}