"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function quickStockVaccines() {
  const supabase = await createClient();
  
  const essentialVaccines = [
    { name: 'Rabies (1-Year)', description: 'Core vaccine for dogs and cats. Required by law.', interval_days: 365, is_available: true, is_active: true },
    { name: 'DHPP (Distemper/Parvo)', description: 'Core vaccine for dogs. Protects against distemper and parvo.', interval_days: 365, is_available: true, is_active: true },
    { name: 'FVRCP', description: 'Core vaccine for cats. Protects against feline respiratory diseases.', interval_days: 365, is_available: true, is_active: true },
    { name: 'Bordetella', description: 'Recommended for dogs visiting social areas. Kennel Cough protection.', interval_days: 180, is_available: true, is_active: true },
  ];

  const { error } = await supabase.from('vaccines').insert(essentialVaccines);
  if (error) throw new Error(error.message);
  
  revalidatePath('/admin/vaccines');
  return { success: true };
}
