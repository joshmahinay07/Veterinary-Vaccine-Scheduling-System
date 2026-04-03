"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createVeterinarian(data) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').insert(data);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/veterinarians');
  return { success: true };
}

export async function updateVeterinarian(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').update(data).eq('veterinarian_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/veterinarians');
  return { success: true };
}

export async function deleteVeterinarian(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').delete().eq('veterinarian_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/archive');
  return { success: true };
}

export async function archiveVeterinarian(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').update({ is_active: false }).eq('veterinarian_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/veterinarians');
  return { success: true };
}

export async function restoreVeterinarian(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').update({ is_active: true }).eq('veterinarian_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/veterinarians');
  return { success: true };
}
