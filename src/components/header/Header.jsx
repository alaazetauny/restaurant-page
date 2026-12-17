import NavBar from "./NavBar";
import HeaderLogo from "./HeaderLogo";

export default function Header() {
  return (
    <div className="sticky top-0 z-50 flex flex-col lg:flex-row items-center justify-between px-6 py-2 gap-4 text-white bg-[#36553e]">
      <HeaderLogo />
      <NavBar />
    </div>
  );
}
