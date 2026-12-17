import HeroButton from "./HeroButton";
import HeroImg from "./HeroImg";
import HeroText from "./HeroText";

export default function HeroSection() {
  return (
    <section className="relative w-full ">
      <HeroImg />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center text-white bg-black/30">
        <HeroText />
        <HeroButton />
      </div>
    </section>
  );
}
