export default function NavBar() {
  const data = [
    "Startseite",
    "Speisekarte",
    "Reservierung",
    "Über uns",
    "Kontakt",
  ];
  return (
    <nav>
      <ul className="flex flex-wrap  justify-center gap-2 md:gap-4 lg:gap-6 text-lg md:text-xl font-semibold">
        {data.map((item) => (
          <li>
            <a
              className="text-white hover:text-orange-300 cursor-pointer"
              href="#"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
