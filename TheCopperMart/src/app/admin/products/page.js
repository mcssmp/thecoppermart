"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
  };

  // অ্যাডমিন ট্যাবস
  const adminTabs = [
    { name: "Overview", path: "/admin" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Products", path: "/admin/products", active: true },
    { name: "Categories", path: "/admin/catagory" },
    { name: "Coupons", path: "/admin/cupon" },
    { name: "Settings", path: "/admin/settings" },
  ];

  // ক্যাটাগরি লিস্ট
  const categories = ["All", "Gift Cards", "Gaming Subscriptions", "In-Game Top-Up", "Software"];

  // ডামি প্রোডাক্ট লিস্ট
  const [products, setProducts] = useState([
    {
      id: "prod_1",
      title: "PlayStation Network Gift Card",
      slug: "psn-network-card",
      subtitle: "Instant Digital Code",
      category: "Gift Cards",
      price: 1200,
      oldPrice: 1500,
      badge: "Hot",
      monogram: "PSN",
      stock: 45,
      inStock: true,
      gradient: "linear-gradient(135deg, #1e1b4b, #312e81)",
    },
    {
      id: "prod_2",
      title: "Discord Nitro 1 Month",
      slug: "discord-nitro-1-month",
      subtitle: "Boost Your Server",
      category: "Gaming Subscriptions",
      price: 450,
      oldPrice: 550,
      badge: "Best Seller",
      monogram: "NITRO",
      stock: 12,
      inStock: true,
      gradient: "linear-gradient(135deg, #31104b, #581c87)",
    },
    {
      id: "prod_3",
      title: "Spotify Premium 3 Months",
      slug: "spotify-premium-3-months",
      subtitle: "Ad-Free Music",
      category: "Gaming Subscriptions",
      price: 350,
      oldPrice: 400,
      badge: "New",
      monogram: "SPOT",
      stock: 0,
      inStock: false,
      gradient: "linear-gradient(135deg, #064e3b, #047857)",
    },
  ]);

  // নতুন প্রোডাক্ট ফরম স্টেট
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    subtitle: "",
    category: "Gift Cards",
    price: "",
    oldPrice: "",
    badge: "Hot",
    monogram: "",
    stock: 10,
    inStock: true,
    gradient: "linear-gradient(135deg, #1e1b4b, #312e81)",
  });

  // মোডাল ওপেন
  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        title: "",
        slug: "",
        subtitle: "",
        category: "Gift Cards",
        price: "",
        oldPrice: "",
        badge: "Hot",
        monogram: "NEW",
        stock: 10,
        inStock: true,
        gradient: "linear-gradient(135deg, #1e1b4b, #312e81)",
      });
    }
    setIsModalOpen(true);
  };

  // সেভ / আপডেট হ্যান্ডলার
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? { ...p, ...formData } : p))
      );
    } else {
      const newProd = {
        ...formData,
        id: `prod_${Date.now()}`,
        price: Number(formData.price),
        oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
      };
      setProducts([...products, newProd]);
    }
    setIsModalOpen(false);
  };

  // ডিলিট প্রোডাক্ট
  const handleDeleteProduct = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  // ফিল্টার লজিক
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Head>
        <title>Manage Products - {shopInfo.name}</title>
        <link rel="shortcut icon" href={shopInfo.logo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 p-4 md:p-10 font-sans">
        {/* Top Header */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 bg-[#0f141c] border border-amber-500/20 rounded-xl p-2 flex items-center justify-center">
              <Image src={shopInfo.logo} alt={shopInfo.name} width={40} height={40} className="object-contain" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
                🛡️ Control Panel
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Product Inventory</h1>
            </div>
          </div>

          <Link
            href="/client/dashboard"
            className="px-4 py-2 bg-slate-800 text-slate-300 border border-slate-700 rounded-xl hover:bg-slate-700 transition text-xs font-semibold"
          >
            ← Back to Store
          </Link>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-800/80 no-scrollbar">
          {adminTabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.path}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                tab.active
                  ? "bg-amber-600 text-white shadow-lg shadow-amber-600/20"
                  : "bg-[#0f141c] text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              {tab.name}
            </Link>
          ))}
        </div>

        {/* Action Bar & Search */}
        <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1 max-w-xl">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0f141c] border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition"
              />
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔍</span>
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#0f141c] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => openModal()}
            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2"
          >
            <span>+</span> Add New Product
          </button>
        </div>

        {/* Product Table */}
        <div className="max-w-7xl mx-auto bg-[#0f141c] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#151b26] text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-4 px-6">Product</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6 text-center">Stock</th>
                  <th className="py-4 px-6 text-center">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-800/30 transition">
                      <td className="py-4 px-6 font-semibold text-slate-100 flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-xs"
                          style={{ background: p.gradient }}
                        >
                          {p.monogram}
                        </div>
                        <div>
                          <p className="font-bold text-slate-100">{p.title}</p>
                          <p className="text-[10px] text-slate-400">{p.subtitle}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-amber-500 font-medium">{p.category}</td>
                      <td className="py-4 px-6 font-bold text-slate-100">
                        ৳{p.price}{" "}
                        {p.oldPrice && <span className="text-[10px] text-slate-500 line-through ml-1">৳{p.oldPrice}</span>}
                      </td>
                      <td className="py-4 px-6 text-center font-semibold text-slate-300">{p.stock} pcs</td>
                      <td className="py-4 px-6 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            p.inStock
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-red-500/20 text-red-400 border border-red-500/30"
                          }`}
                        >
                          {p.inStock ? "IN STOCK" : "OUT OF STOCK"}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex justify-end items-center gap-2">
                          <button
                            onClick={() => openModal(p)}
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition font-medium"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg transition font-medium"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-500">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Product Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0f141c] border border-slate-800 w-full max-w-xl rounded-2xl p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
                <h3 className="text-lg font-bold text-slate-100">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white text-lg">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Product Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PlayStation Network Gift Card"
                    value={formData.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
                      setFormData({ ...formData, title, slug });
                    }}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Slug</label>
                    <input
                      type="text"
                      required
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 font-mono text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-amber-500"
                    >
                      {categories.filter((c) => c !== "All").map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Subtitle / Tagline</label>
                  <input
                    type="text"
                    placeholder="e.g. Instant Digital Code"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Price (৳)</label>
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Old Price (৳) [Optional]</label>
                    <input
                      type="number"
                      value={formData.oldPrice}
                      onChange={(e) => setFormData({ ...formData, oldPrice: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Badge</label>
                    <input
                      type="text"
                      placeholder="e.g. Hot / Best Seller"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Monogram Text</label>
                    <input
                      type="text"
                      placeholder="e.g. PSN / NITRO"
                      value={formData.monogram}
                      onChange={(e) => setFormData({ ...formData, monogram: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500 uppercase"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Stock Quantity</label>
                    <input
                      type="number"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="prodInStock"
                    checked={formData.inStock}
                    onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                    className="accent-amber-600 rounded"
                  />
                  <label htmlFor="prodInStock" className="text-slate-300 font-semibold cursor-pointer">
                    In Stock (Available for Purchase)
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-medium hover:bg-slate-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 transition shadow-lg shadow-amber-600/20"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}