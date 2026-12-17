import DishName from "./DishName";
import DishPrice from "./DishPrice";
import DishDescription from "./DishDescription";
import DishImg from "./DishImg";

export default function DishCard({ name, price, description }) {
  const dishes = [
    {
      src: "/src/assets/hummus.jpg",
      name: "Hummus",
      price: 5.9,
      description: "Kichererbsenpüree mit Tahini und Olivenöl.",
    },
    {
      src: "/src/assets/falafel.jpg",
      name: "Falafel",
      price: 6.5,
      description: "Frittierte Kichererbsenbällchen.",
    },
    {
      src: "/src/assets/shawarma.jpg",
      name: "Shawarma",
      price: 12.9,
      description: "Mariniertes Hähnchenfleisch mit Gemüse.",
    },
    /*   {
      src: "/src/assets/dishes/maqluba.jpg",
      name: "Maqluba",
      price: 14.9,
      description: "Reisgericht mit Gemüse und Fleisch.",
    },
    {
      src: "/src/assets/dishes/baklava.jpg",
      name: "Baklava",
      price: 4.5,
      description: "Süßes Filoteiggebäck mit Nüssen.",
    }, */
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 py-4">
      {dishes.map((dish) => (
        <div key={dish.name}>
          <DishImg src={dish.src} alt={dish.name} />
          <DishName name={dish.name} />
          <DishPrice price={dish.price} />
          <DishDescription description={dish.description} />
        </div>
      ))}
    </div>
  );
}
