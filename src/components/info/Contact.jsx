import { Mail, MapPin, Phone } from "lucide-react";
export default function Contact() {
  return (
    <div className="flex flex-col gap-3 items-start  text-left">
      <h1 className="text-2xl font-bold">Kontakt</h1>
      <h2 className="text-xl font-semibold"> Kontaktinformationen</h2>
      <div className="flex  items-center gap-2">
        <MapPin size={20} className="shrink-0" />
        <span className=" text-sm">
          Adresse: Musterstraße 12, 21335 Lüneburg
        </span>
      </div>
      <div className="flex flex-row justify-start items-center gap-2">
        <Phone size={20} className="shrink-0" />
        <p className="w-auto m-0 p-0 text-left text-sm">
          Telefon: 04131 000000
        </p>
      </div>
      <div className="flex flex-row justify-start items-center gap-2">
        <Mail size={20} className="shrink-0" />
        <p className="w-auto m-0 p-0 text-left text-sm">
          E-Mail: kpntakt@example.com
        </p>
      </div>
    </div>
  );
}
