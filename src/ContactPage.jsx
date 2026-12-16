import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import LocationMap from "./LocationMap";

export default function ContactPage() {
  return (
    <div>
      <h1>Kontakt</h1>
      <p>Wir freuen uns auf Ihre Nachricht!</p>

      <ContactInfo />
      <ContactForm />
      <LocationMap />
    </div>
  );
}
