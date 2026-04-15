"use server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function handleLogout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function handleCustomerLogout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/customer/login");
}
