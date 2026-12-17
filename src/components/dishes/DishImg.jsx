export default function DishImg({ src, alt }) {
  return (
    <>
      <img
        className="w-full h-40 md:h-84 lg:h-56 rounded-lg object-cover"
        src={src}
        alt={alt}
      />
    </>
  );
}
