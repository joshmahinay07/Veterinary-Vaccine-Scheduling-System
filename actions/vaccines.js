"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createVaccine(data) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccines').insert(data);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vaccines');
  return { success: true };
}

export async function updateVaccine(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccines').update(data).eq('vaccine_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vaccines');
  return { success: true };
}

export async function toggleVaccineStatus(id, currentStatus) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccines').update({ is_available: !currentStatus }).eq('vaccine_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vaccines');
  return { success: true };
}

// Stage 1: Archive (Soft Delete Level 1)
export async function archiveVaccine(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccines').update({ is_active: false, is_deleted: false }).eq('vaccine_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vaccines');
  revalidatePath('/admin/archive');
  return { success: true };
}

// Stage 2: Move to Recycle Bin from Archive (Soft Delete Level 2)
export async function moveVaccineToRecycleBin(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccines').update({ is_active: false, is_deleted: true }).eq('vaccine_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/archive');
  return { success: true };
}

// Stage 3: Permanent erasure
export async function permanentDeleteVaccine(id) {
  const supabase = await createClient();
  
  // 1. Cascade cleanup
  await supabase.from('vaccination_records').delete().eq('vaccine_id', id);
  
  // 2. Final deletion
  const { error } = await supabase.from('vaccines').delete().eq('vaccine_id', id);
  if (error) throw new Error(error.message);
  
  revalidatePath('/admin/archive');
  return { success: true };
}

export async function restoreVaccine(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('vaccines').update({ is_active: true, is_deleted: false }).eq('vaccine_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vaccines');
  revalidatePath('/admin/archive');
  return { success: true };
}
