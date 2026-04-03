"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createVeterinarian(data) {
  const supabase = await createClient();
  
  // 1. Create the veterinarian
  const { data: vet, error } = await supabase.from('veterinarians').insert(data).select().single();
  if (error) throw new Error(error.message);

  // 2. Automatically generate default availability (Mon-Fri 08:00 - 17:00)
  const defaultShifts = [1, 2, 3, 4, 5].map(day => ({
    veterinarian_id: vet.veterinarian_id,
    day_of_week: day,
    start_time: "08:00:00",
    end_time: "17:00:00",
    is_available: true,
    daily_cap: 20
  }));
  
  // Weekend defaults (OFF)
  [0, 6].map(day => defaultShifts.push({
    veterinarian_id: vet.veterinarian_id,
    day_of_week: day,
    start_time: "08:00:00",
    end_time: "17:00:00",
    is_available: false,
    daily_cap: 0
  }));

  await supabase.from('availability').insert(defaultShifts);

  revalidatePath('/admin/availability');
  revalidatePath('/admin/veterinarians');
  return { success: true };
}

export async function updateVeterinarian(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').update(data).eq('veterinarian_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/availability');
  return { success: true };
}

export async function archiveVeterinarian(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('veterinarians').update({ is_active: false, is_deleted: false }).eq('veterinarian_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/availability');
  revalidatePath('/admin/archive');
  return { success: true };
}

export async function moveVetToRecycleBin(id) {
    const supabase = await createClient();
    const { error } = await supabase.from('veterinarians').update({ is_active: false, is_deleted: true }).eq('veterinarian_id', id);
    if (error) throw new Error(error.message);
    revalidatePath('/admin/archive');
    return { success: true };
}

export async function restoreVeterinarian(id) {
    const supabase = await createClient();
    const { error } = await supabase.from('veterinarians').update({ is_active: true, is_deleted: false }).eq('veterinarian_id', id);
    if (error) throw new Error(error.message);
    revalidatePath('/admin/availability');
    revalidatePath('/admin/archive');
    return { success: true };
}
