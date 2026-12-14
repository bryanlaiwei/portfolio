// An old address that moved to a section of the home page for good: a permanent (308) redirect, so search
// engines replace it with the home page.
import { permanentRedirect } from "next/navigation";

export default function ExperiencePage() {
  permanentRedirect("/#experience");
}
