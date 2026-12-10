import { ContactForm } from "../forms";

export const metadata = { title: "تماس با ما — SaaSify" };

export default function ContactPage() {
  return (
    <main className="section" style={{ maxWidth: 600, margin: "0 auto", padding: "3rem 1rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>تماس با ما</h1>
      <ContactForm />
    </main>
  );
}
