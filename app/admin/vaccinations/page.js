import { redirect } from "next/navigation";

export default function VaccinationsMirror() {
  // We consolidate all visitation and immunization history into the 'Records' center
  // to provide a world-class unified clinical experience.
  redirect("/admin/records");
}
