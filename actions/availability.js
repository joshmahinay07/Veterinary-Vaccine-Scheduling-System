"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateAvailability(vetId, shifts) {
  const supabase = await createClient();
  
  // 1. Delete existing shifts for this vet to rebuild them safely
  const { error: deleteError } = await supabase.from('availability').delete().eq('veterinarian_id', vetId);
  if (deleteError) throw new Error(deleteError.message);

  // 2. Insert the updated shifts
  const { error: insertError } = await supabase.from('availability').insert(shifts);
  if (insertError) throw new Error(insertError.message);

  revalidatePath('/admin/availability');
  return { success: true };
}

export async function updateSingleShift(availabilityId, data) {
    const supabase = await createClient();
    const { error } = await supabase.from('availability').update(data).eq('availability_id', availabilityId);
    if (error) throw new Error(error.message);
    revalidatePath('/admin/availability');
    return { success: true };
}
