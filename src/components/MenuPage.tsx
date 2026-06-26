import { useState } from "react";

import Cart from "./Cart";

interface Pizza {
  name: string;
  description: string;
  price: number;
  emoji: string;
}

const pizzas: Pizza[] = [
  {
    name: "Margherita",
    description: "San Marzano tomato, fresh mozzarella, basil, and olive oil.",
    price: 12.99,
    emoji: "🍅",
  },
  {
    name: "Pepperoni",
    description: "A bold classic with pepperoni, mozzarella, and a little heat.",
    price: 14.49,
    emoji: "🍕",
  },
  {
    name: "Veggie Supreme",
    description: "Roasted peppers, mushrooms, onions, olives, and spinach.",
    price: 13.99,
    emoji: "🥬",
  },
  {
    name: "Meat Lovers",
    description: "Sausage, bacon, pepperoni, and crispy chicken for serious appetites.",
    price: 15.99,
    emoji: "🥩",
  },
  {
    name: "BBQ Chicken",
    description: "Tangy barbecue sauce, grilled chicken, red onion, and cilantro.",
    price: 14.99,
    emoji: "🍗",
  },
  {
    name: "Four Cheese",
    description: "A rich blend of mozzarella, parmesan, gouda, and ricotta.",
    price: 13.49,
    emoji: "🧀",
  },
];

function MenuPage() {
  const [cartItems, setCartItems] = useState<Pizza[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const addToCart = (pizza: Pizza) => {
    setCartItems((prev) => [...prev, pizza]);
    setTotalPrice((prev) => prev + pizza.price);
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] text-gray-800">
      <section className="bg-gradient-to-r from-red-600 to-orange-500 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.3em]">Handcrafted pies</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Choose your perfect pizza</h2>
          <p className="mt-4 max-w-2xl text-lg text-red-50">
            Fresh dough, house-made sauce, and premium toppings baked to order.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h3 className="text-2xl font-semibold">Popular picks</h3>
          <p className="mt-2 text-gray-600">Our favorites for hungry pizza lovers.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {pizzas.map((pizza) => (
            <div
              key={pizza.name}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="text-5xl">{pizza.emoji}</div>
              <h4 className="mt-4 text-xl font-semibold">{pizza.name}</h4>
              <p className="mt-2 text-sm leading-6 text-gray-600">{pizza.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-lg font-bold text-red-600">${pizza.price.toFixed(2)}</span>
                <button
                  type="button"
                  onClick={() => addToCart(pizza)}
                  className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Cart cartItems={cartItems} totalPrice={totalPrice} />
    </div>
  );
}

export default MenuPage;
