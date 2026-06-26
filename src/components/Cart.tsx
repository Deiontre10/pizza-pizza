interface Pizza {
  name: string;
  description: string;
  price: number;
  emoji: string;
}

function Cart({ cartItems, totalPrice }: { cartItems: Pizza[]; totalPrice: number }) {
  return (
    <div className="fixed bottom-4 right-4 w-80 rounded-2xl border border-gray-200 bg-white p-5 shadow-xl">
      <h3 className="text-xl font-bold text-gray-900">Your cart</h3>
      {cartItems.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">
          Your cart is empty. Add a pizza to get started.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {cartItems.map((item, index) => (
            <li
              key={`${item.name}-${index}`}
              className="flex items-center justify-between text-sm text-gray-700"
            >
              <span>{item.name}</span>
              <span className="font-semibold">${item.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 border-t border-gray-200 pt-3 text-lg font-bold text-gray-900">
        Total: ${totalPrice.toFixed(2)}
      </p>
    </div>
  );
}

export default Cart;
