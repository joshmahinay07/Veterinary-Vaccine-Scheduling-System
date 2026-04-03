"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

/* 
  UNIVERSAL CLINICAL RECORDS ENGINE
  Handles all immunization and consultation logging with 3-tier lifecycle support.
*/

export async function createVaccinationRecord(data) {
  const supabase = await createClient();
  
  // Calculate next due date automatically if not provided
  let finalData = { ...data };
  if (!data.next_due_date && data.vaccine_id) {
    const { data: vaccine } = await supabase
      .from('vaccines')
      .select('interval_days')
      .eq('vaccine_id', data.vaccine_id)
      .single();
    
    const date = new Date(data.date_given);
    date.setDate(date.getDate() + (vaccine?.interval_days || 365));
    finalData.next_due_date = date.toISOString().split('T')[0];
  }

  const { error } = await supabase.from('vaccination_records').insert(finalData);
  if (error) throw new Error(error.message);
  
  revalidatePath('/admin/records');
  revalidatePath('/admin/dashboard');
  revalidatePath('/admin/reports');
  return { success: true };
}

export async function updateVaccinationRecord(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccination_records').update(data).eq('record_id', id);
  if (error) throw new Error(error.message);
  
  revalidatePath('/admin/records');
  revalidatePath('/admin/dashboard');
  return { success: true };
}

export async function deleteVaccinationRecord(id) {
  const supabase = await createClient();
  // We use hard delete for records as they are lightweight logs, 
  // but we revalidate all oversight hubs.
  const { error } = await supabase.from('vaccination_records').delete().eq('record_id', id);
  if (error) throw new Error(error.message);
  
  revalidatePath('/admin/records');
  revalidatePath('/admin/dashboard');
  revalidatePath('/admin/reports');
  return { success: true };
}
