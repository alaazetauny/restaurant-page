import Contact from "./Contact";
import OpeningHours from "./OpeningHours";

export default function InfoSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 text-center">
      <OpeningHours />
      <Contact />
    </section>
  );
}
