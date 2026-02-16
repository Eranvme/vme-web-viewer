import { redirect } from "next/navigation";

export default function Home() {
  // ברגע שמישהו מגיע לדף הראשי, אנחנו שולחים אותו מיד לאתר החברה
  redirect("https://vme-value.com");
}
