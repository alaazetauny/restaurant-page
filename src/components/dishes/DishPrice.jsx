export default function DishPrice({ price }) {
  return (
    <p className="text-base font-bold text-center">${price.toFixed(2)} €</p>
  );
}
