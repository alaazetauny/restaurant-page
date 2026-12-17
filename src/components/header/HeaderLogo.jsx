export default function HeaderLogo() {
  return (
    <div className="flex flex-row items-center gap-2 ">
      <img
        src="/src/assets/olives.jpg"
        alt="Logo"
        className="w-8 h-8 object-cover rounded-full"
      />
      <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold">Olivenbaum</h1>
    </div>
  );
}
