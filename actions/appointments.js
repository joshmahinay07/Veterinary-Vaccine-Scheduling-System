"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

/** 🔄 UNIVERSAL SYNCHRONIZATION: Refreshes all clinical portals **/
function synchronizeClinicalPortals() {
  revalidatePath('/admin');
  revalidatePath('/admin/appointments');
  revalidatePath('/admin/dashboard');
  revalidatePath('/admin/reports');
  revalidatePath('/admin/archive');
  revalidatePath('/customer/dashboard');
}

export async function createAppointment(data) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').insert(data);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}

export async function updateAppointment(id, data) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').update(data).eq('appointment_id', id);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}

/** 🦷 ARCHIVE: Moves to Clinical Oversight Archive (is_active: false) **/
export async function archiveAppointment(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').update({ is_active: false, is_deleted: false }).eq('appointment_id', id);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}

/** 🗑️ RECYCLE BIN: Moves to Soft Delete (is_deleted: true) **/
export async function moveAppointmentToRecycleBin(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').update({ is_deleted: true, is_active: false }).eq('appointment_id', id);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}

/** 🔓 RESTORE: Brings back to clinical active roster **/
export async function restoreAppointment(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').update({ is_deleted: false, is_active: true }).eq('appointment_id', id);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}

/** 🔥 PERMANENT PURGE: Removes from database forever **/
export async function permanentDeleteAppointment(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').delete().eq('appointment_id', id);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}

export async function updateAppointmentStatus(id, status) {
  const supabase = await createClient();
  const { error } = await supabase.from('appointments').update({ status }).eq('appointment_id', id);
  if (error) throw error;
  synchronizeClinicalPortals();
  return { success: true };
}
