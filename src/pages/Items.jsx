import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

const ITEMS_API = "http://localhost:5000/api/items";
const USERS_API = "http://localhost:5000/api/users";
const DEMO_USER_ID = 1;

const emptyForm = {
  name: "",
  category: "",
  brand: "",
  price: "",
  color: "",
  platform: "",
  stock: "",
  img: "",
};

const emptySearch = {
  name: "",
  category: "",
  brand: "",
  platform: "",
};

export default function Items() {
  const { addToCart } = useCart();

  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState(emptySearch);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [addingId, setAddingId] = useState(null);

  const safeText = (value) => String(value ?? "").toLowerCase();

  const applyFilters = useCallback((data, filters) => {
    return data.filter((item) => {
      const matchesName =
        !filters.name.trim() ||
        safeText(item.name).includes(filters.name.trim().toLowerCase());

      const matchesCategory =
        !filters.category.trim() ||
        safeText(item.category).includes(filters.category.trim().toLowerCase());

      const matchesBrand =
        !filters.brand.trim() ||
        safeText(item.brand).includes(filters.brand.trim().toLowerCase());

      const matchesPlatform =
        !filters.platform.trim() ||
        safeText(item.platform).includes(filters.platform.trim().toLowerCase());

      return matchesName && matchesCategory && matchesBrand && matchesPlatform;
    });
  }, []);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await axios.get(ITEMS_API);
      const data = Array.isArray(res.data) ? res.data : [];
      setAllItems(data);
      setItems(applyFilters(data, search));
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load items.");
      setAllItems([]);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [applyFilters, search]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearch((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (Number.isNaN(price) || price < 0) {
      setError("Price must be a valid number greater than or equal to 0.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a valid whole number greater than or equal to 0.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      brand: form.brand.trim(),
      price,
      color: form.color.trim(),
      platform: form.platform.trim(),
      stock,
      img: form.img.trim(),
    };

    try {
      if (editingId) {
        await axios.put(`${ITEMS_API}/${editingId}`, payload);
        alert("Item updated successfully");
      } else {
        await axios.post(ITEMS_API, payload);
        alert("Item created successfully");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchItems();
    } catch (err) {
      console.error("Submit error:", err);
      setError("Failed to save item.");
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this item?");
    if (!ok) return;

    setError("");

    try {
      await axios.delete(`${ITEMS_API}/${id}`);
      await fetchItems();
    } catch (err) {
      console.error("Delete error:", err);
      setError("Failed to delete item.");
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name ?? "",
      category: item.category ?? "",
      brand: item.brand ?? "",
      price: item.price ?? "",
      color: item.color ?? "",
      platform: item.platform ?? "",
      stock: item.stock ?? "",
      img: item.img ?? "",
    });

    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchClick = () => {
    setItems(applyFilters(allItems, search));
  };

  const clearSearch = () => {
    setSearch(emptySearch);
    setItems(allItems);
  };

  const handleAddToCart = async (item) => {
    setError("");
    setAddingId(item._id);

    try {
      addToCart(item);

      await axios.post(
        `${USERS_API}/${DEMO_USER_ID}/add-product/${item._id}`
      );

      alert(`${item.name} added to cart and linked with user successfully`);
    } catch (err) {
      console.error("Add to cart error:", err);
      setError("Failed to link product with user.");
    } finally {
      setAddingId(null);
    }
  };

  return (
    <div className="aboutfile-bg min-h-screen pt-28 px-6 pb-16 font-simple text-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl uppercase font-black mb-10">
          <span className="bg-gradient-to-r from-pink-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
            Items Store API
          </span>
        </h1>

        {error && (
          <div className="mb-6 rounded-xl border border-red-400/40 bg-red-500/20 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        )}

        <div className="rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl p-6 mb-10">
          <h2 className="text-2xl font-extrabold uppercase mb-6 text-cyan-300">
            {editingId ? "Update Item" : "Create Item"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Brand"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              type="number"
              min="0"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="color"
              value={form.color}
              onChange={handleChange}
              placeholder="Color"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="platform"
              value={form.platform}
              onChange={handleChange}
              placeholder="Platform"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock"
              type="number"
              min="0"
              step="1"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />
            <input
              name="img"
              value={form.img}
              onChange={handleChange}
              placeholder="Image URL"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
              required
            />

            <button
              type="submit"
              className="md:col-span-2 gta-login-btn py-3 text-sm uppercase"
            >
              {editingId ? "Update Item" : "Create Item"}
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl p-6 mb-10">
          <h2 className="text-2xl font-extrabold uppercase mb-6 text-pink-300">
            Search Items
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              name="name"
              value={search.name}
              onChange={handleSearchChange}
              placeholder="Search Name"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
            />
            <input
              name="category"
              value={search.category}
              onChange={handleSearchChange}
              placeholder="Search Category"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
            />
            <input
              name="brand"
              value={search.brand}
              onChange={handleSearchChange}
              placeholder="Search Brand"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
            />
            <input
              name="platform"
              value={search.platform}
              onChange={handleSearchChange}
              placeholder="Search Platform"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none"
            />
          </div>

          <div className="flex gap-3 mt-5 flex-wrap">
            <button
              type="button"
              onClick={handleSearchClick}
              className="gta-login-btn px-6 py-3 text-sm uppercase"
            >
              Search
            </button>

            <button
              type="button"
              onClick={clearSearch}
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm uppercase hover:bg-white/20 transition"
            >
              Clear
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-white/70">Loading items...</p>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-black/45 p-6 text-white/70">
            No items found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((it) => (
              <div
                key={it._id}
                className="rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl p-4 text-white hover:border-pink-400/60 hover:shadow-[0_0_30px_rgba(255,105,180,0.35)] transition"
              >
                <img
                  src={it.img || "https://via.placeholder.com/300x200?text=No+Image"}
                  alt={it.name || "Item"}
                  className="h-40 w-full object-cover rounded-xl mb-4"
                />

                <h3 className="text-xl font-extrabold uppercase">{it.name}</h3>
                <p className="text-sm text-white/70">{it.category}</p>
                <p className="text-sm text-white/70">Brand: {it.brand}</p>
                <p className="text-sm text-white/70">Color: {it.color}</p>
                <p className="text-sm text-white/70">Platform: {it.platform}</p>
                <p className="text-sm text-white/70">Stock: {it.stock}</p>

                <p className="mt-2 text-lg font-bold text-cyan-300">
                  ${it.price}
                </p>

                <button
                  onClick={() => handleAddToCart(it)}
                  disabled={addingId === it._id}
                  className="mt-4 w-full gta-login-btn py-3 text-sm disabled:opacity-60"
                >
                  {addingId === it._id ? "Adding..." : "Add to Cart"}
                </button>

                <button
                  onClick={() => handleEdit(it)}
                  className="mt-3 w-full rounded-xl border border-yellow-400/40 bg-yellow-500/20 py-3 text-sm uppercase font-bold hover:bg-yellow-500/30 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(it._id)}
                  className="mt-3 w-full rounded-xl border border-red-400/40 bg-red-500/20 py-3 text-sm uppercase font-bold hover:bg-red-500/30 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}