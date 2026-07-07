import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function AddToCart() {
  const { cart, removeFromCart, changeQty, clearCart, total } = useCart();

  return (
    <div className="aboutfile-bg font-simple min-h-screen pt-24 px-4 pb-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-gta text-5xl md:text-6xl uppercase leading-none">
          <span className="bg-gradient-to-r from-pink-300 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(255,105,180,0.7)]">
            Cart
          </span>
        </h1>

        <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {cart.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl p-6 text-white/85">
            Cart is empty. Go to <Link className="underline" to="/items">Items</Link>.
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-4">
              {cart.map((it) => (
                <div
                  key={it.id}
                  className="rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4"
                >
                  <img
                    src={it.img}
                    alt={it.name}
                    className="w-full md:w-28 h-28 object-cover rounded-xl border border-white/10"
                  />

                  <div className="flex-1">
                    <h3 className="text-xl font-extrabold text-white">
                      {it.name}
                    </h3>
                    <p className="text-white/70">{it.category}</p>
                    <p className="text-white font-black mt-1">
                      ${it.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => changeQty(it.id, -1)}
                      className="rounded-xl border border-white/15 bg-black/40 px-4 py-2 text-white font-black hover:border-cyan-300/60"
                    >
                      −
                    </button>

                    <span className="min-w-[40px] text-center text-white font-black">
                      {it.qty}
                    </span>

                    <button
                      onClick={() => changeQty(it.id, +1)}
                      className="rounded-xl border border-white/15 bg-black/40 px-4 py-2 text-white font-black hover:border-cyan-300/60"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <p className="text-white font-black">
                      ${(it.price * it.qty).toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeFromCart(it.id)}
                      className="rounded-xl border border-pink-300/40 bg-pink-400/15 px-4 py-2 text-pink-200 font-bold hover:shadow-[0_0_18px_rgba(255,105,180,0.22)]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-white/70 uppercase tracking-widest text-xs">
                  Total
                </p>
                <p className="text-white font-black text-2xl">
                  ${total.toLocaleString()}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={clearCart}
                  className="rounded-xl border border-white/15 bg-black/40 px-5 py-3 text-white font-semibold hover:border-pink-300/60"
                >
                  Clear Cart
                </button>

                <button className="gta-login-btn px-6 py-3 text-lg">
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
