import DishCard from "./components/dishes/DishCard";

export default function MenuSection() {
  const categories = ["Vorspeisen", "Hauptgerichte", "Desserts"];
  const dishes = [
    {
      id: 1,
      name: "Hummus",
      price: 5.9,
      description: "Kichererbsenpüree mit Tahini und Olivenöl.",
      category: "Vorspeisen",
    },
    {
      id: 2,
      name: "Falafel",
      price: 6.5,
      description: "Frittierte Kichererbsenbällchen.",
      category: "Vorspeisen",
    },
    {
      id: 3,
      name: "Shawarma",
      price: 12.9,
      description: "Mariniertes Hähnchenfleisch mit Gemüse.",
      category: "Hauptgerichte",
    },
    {
      id: 4,
      name: "Maqluba",
      price: 14.9,
      description: "Reisgericht mit Gemüse und Fleisch.",
      category: "Hauptgerichte",
    },
    {
      id: 5,
      name: "Baklava",
      price: 4.5,
      description: "Süßes Filoteiggebäck mit Nüssen.",
      category: "Desserts",
    },
  ];

  return (
    <div>
      {categories.map((category) => (
        <section key={category}>
          <h2>{category}</h2>

          {dishes
            .filter((dish) => dish.category === category)
            .map(({ id, name, price, description }) => (
              <DishCard
                key={id}
                name={name}
                price={price}
                description={description}
              />
            ))}
        </section>
      ))}
    </div>
  );
}
