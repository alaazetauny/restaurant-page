import DishName from "./DishName";
import DishPrice from "./DishPrice";
import DishDescription from "./DishDescription";

export default function DishCard({ name, price, description }) {
  return (
    <div>
      <DishName name={name} />
      <DishPrice price={price} />
      <DishDescription description={description} />
    </div>
  );
}
