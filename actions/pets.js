"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createPet(data) {
  const supabase = await createClient();
  const { error } = await supabase.from('pets').insert(data);
  if (error) throw new Error(error.message);
  
  // Universal Sync Engine: Revalidate the entire web architecture layout 
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function updatePet(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('pets').update(data).eq('pet_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function archivePet(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('pets').update({ is_active: false, is_deleted: false }).eq('pet_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function movePetToRecycleBin(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('pets').update({ is_active: false, is_deleted: true }).eq('pet_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function permanentDeletePet(id) {
  const supabase = await createClient();
  
  // 1. Cleanup medical records and appointments
  await supabase.from('vaccination_records').delete().eq('pet_id', id);
  await supabase.from('appointments').delete().eq('pet_id', id);
  
  // 2. Final deletion
  const { error } = await supabase.from('pets').delete().eq('pet_id', id);
  if (error) throw new Error(error.message);
  
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function restorePet(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('pets').update({ is_active: true, is_deleted: false }).eq('pet_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout');
  return { success: true };
}
