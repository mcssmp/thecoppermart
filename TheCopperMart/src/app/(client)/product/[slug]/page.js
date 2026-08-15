"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function ProductCatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
    whatsapp: "01566098082",
    facebook: "https://www.facebook.com/profile.php?id=61592403489571",
    instagram: "https://www.instagram.com/thecoppermart",
    discord: "https://discord.gg/dmrZCYa5qv",
  };

  // Categories List
  const categories = ["All", "Gift Cards", "Gaming Subscriptions", "Software", "Top-Up"];

  // Sample Product List (Database/API থেকে ডায়নামিকভাবে লোড হবে)
  const products = [
    {
      id: "1",
      title: "PlayStation Network Gift Card",
      slug: "psn-network-card",
      subtitle: "Instant Digital Code",
      category: "Gift Cards",
      price: 1200,
      oldPrice: 1500,
      badge: "Hot",
      monogram: "PSN",
      image: "",
      gradient: "linear-gradient(135deg, #1e1b4b, #312e81)",
    },
    {
      id: "2",
      title: "Discord Nitro 1 Month",
      slug: "discord-nitro-1-month",
      subtitle: "Boost Your Server",
      category: "Gaming Subscriptions",
      price: 450,
      oldPrice: 550,
      badge: "Best Seller",
      monogram: "NITRO",
      image: "",
      gradient: "linear-gradient(135deg, #31104b, #581c87)",
    },
    {
      id: "3",
      title: "Spotify Premium 3 Months",
      slug: "spotify-premium-3-months",
      subtitle: "Ad-Free Music",
      category: "Gaming Subscriptions",
      price: 350,
      oldPrice: 400,
      badge: "New",
      monogram: "SPOT",
      image: "",
      gradient: "linear-gradient(135deg, #064e3b, #047857)",
    },
  ];

  // Search & Category Filter Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Head>
        <title>Products - {shopInfo.name}</title>
        <link rel="shortcut icon" href={shopInfo.logo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans p-4 md:p-10">
        <div className="max-w-7xl mx-auto">
          {/* Top Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 bg-[#0f141c] border border-amber-500/20 rounded-xl p-2 flex items-center justify-center">
                <Image src={shopInfo.logo} alt={shopInfo.name} width={40} height={40} className="object-contain" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">{shopInfo.name} Store</h1>
                <p className="text-slate-400 text-xs">Browse all instant digital products & gift cards</p>
              </div>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0f141c] border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition"
              />
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm">🔍</span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? "bg-amber-600 text-white shadow-lg shadow-amber-600/20"
                    : "bg-[#0f141c] text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#0f141c] border border-slate-800/80 rounded-2xl overflow-hidden hover:border-amber-500/40 transition duration-300 group flex flex-col justify-between"
                >
                  {/* Banner / Monogram Preview */}
                  <div
                    className="h-44 w-full relative p-4 flex flex-col justify-between"
                    style={{ background: product.gradient }}
                  >
                    {/* Badge */}
                    {product.badge && (
                      <span className="self-start px-2.5 py-1 bg-black/40 backdrop-blur-md text-amber-400 border border-amber-500/30 text-[10px] font-extrabold uppercase rounded-lg tracking-wider">
                        {product.badge}
                      </span>
                    )}

                    {/* Monogram or Image */}
                    <div className="flex items-center justify-center h-full">
                      {product.image ? (
                        <Image src={product.image} alt={product.title} width={80} height={80} className="object-contain" />
                      ) : (
                        <span className="text-3xl font-black text-white/30 tracking-widest">{product.monogram}</span>
                      )}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold text-amber-500/80 uppercase">{product.category}</span>
                      <h3 className="text-base font-bold text-slate-100 group-hover:text-amber-400 transition mt-1 line-clamp-1">
                        {product.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-1">{product.subtitle}</p>
                    </div>

                    {/* Price & Buy Button */}
                    <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                      <div>
                        {product.oldPrice && (
                          <span className="text-xs text-slate-500 line-through mr-2">৳{product.oldPrice}</span>
                        )}
                        <span className="text-lg font-extrabold text-amber-400">৳{product.price}</span>
                      </div>

                      <Link
                        href={`/client/product/${product.slug}`}
                        className="px-3.5 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl transition shadow-md shadow-amber-600/20"
                      >
                        Buy Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#0f141c] border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
              <p className="text-lg font-medium">No products found for this category or search query.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}