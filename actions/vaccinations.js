"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createVaccinationRecord(data) {
  const supabase = await createClient();
  
  // Get vaccine interval for calculation
  const { data: vaccine } = await supabase
    .from('vaccines')
    .select('interval_days')
    .eq('vaccine_id', data.vaccine_id)
    .single();

  const next_due_date = new Date(data.date_given);
  next_due_date.setDate(next_due_date.getDate() + (vaccine?.interval_days || 365));

  const { error } = await supabase.from('vaccination_records').insert({
    ...data,
    next_due_date: next_due_date.toISOString().split('T')[0]
  });

  if (error) throw new Error(error.message);
  revalidatePath('/admin/vaccinations');
  return { success: true };
}

export async function getVaccinationRecords() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('vaccination_records')
    .select('*, pets(name, customers(name)), vaccines(name), veterinarians(name)')
    .order('date_given', { ascending: false });
  
  if (error) throw new Error(error.message);
  return data;
}
