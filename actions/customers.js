"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createCustomer(data) {
  const supabase = await createClient();
  const { error } = await supabase.from('customers').insert(data);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/customers');
  return { success: true };
}

export async function updateCustomer(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('customers').update(data).eq('customer_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/customers');
  return { success: true };
}

// Stage 1: Move to Archive (Soft Delete Level 1)
export async function archiveCustomer(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('customers').update({ is_active: false, is_deleted: false }).eq('customer_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/customers');
  revalidatePath('/admin/archive');
  return { success: true };
}

// Stage 2: Move to Recycle Bin from Archive (Soft Delete Level 2)
export async function moveCustomerToRecycleBin(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('customers').update({ is_active: false, is_deleted: true }).eq('customer_id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/archive');
  return { success: true };
}

// Stage 3: Permanent erasure
export async function permanentDeleteCustomer(id) {
  const supabase = await createClient();
  
  // 1. Cascade cleanup for safety
  const { data: pets } = await supabase.from('pets').select('pet_id').eq('customer_id', id);
  const petIds = pets?.map(p => p.pet_id) || [];
  if (petIds.length > 0) {
    await supabase.from('vaccination_records').delete().in('pet_id', petIds);
    await supabase.from('appointments').delete().in('pet_id', petIds);
    await supabase.from('pets').delete().eq('customer_id', id);
  }
  await supabase.from('notifications').delete().eq('customer_id', id);

  // 2. Final deletion
  const { error } = await supabase.from('customers').delete().eq('customer_id', id);
  if (error) throw new Error(error.message);
  
  revalidatePath('/admin/archive');
  return { success: true };
}

export async function restoreCustomer(id) {
    const supabase = await createClient();
    const { error } = await supabase.from('customers').update({ is_active: true, is_deleted: false }).eq('customer_id', id);
    if (error) throw new Error(error.message);
    revalidatePath('/admin/customers');
    revalidatePath('/admin/archive');
    return { success: true };
  }

export async function getCustomers() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('customers')
    .select('*, pets(count)')
    .eq('is_deleted', false) // Only active/archived, not in recycle bin
    .order('name');
  if (error) throw new Error(error.message);
  return data;
}
