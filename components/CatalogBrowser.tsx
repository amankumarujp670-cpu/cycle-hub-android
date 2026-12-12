"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string | number;
  name: string;
  brand?: string | null;
  model_code?: string | null;
  description?: string | null;
  mrp?: number | null;
  sale_price?: number | null;
  stock_qty?: number | null;
  category: string;
  image: string;
  featured: boolean;
};

const money = (value: number) => "₹" + value.toLocaleString("en-IN");

export default function CatalogBrowser() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    let active = true;
    async function loadProducts() {
      if (!supabase) {
        setError("The catalog database is not connected yet.");
        setLoading(false);
        return;
      }
      const client = supabase;
      const { data, error: queryError } = await client
        .from("products")
        .select("id,name,brand,model_code,description,mrp,sale_price,stock_qty,is_active,is_featured,categories(name),product_images(storage_path,sort_order)")
        .eq("is_active", true)
        .order("is_featured", { ascending: false });

      if (!active) return;
      if (queryError) {
        setError("We could not load the bicycle catalog right now. Please try again shortly.");
        setLoading(false);
        return;
      }

      const mapped: Product[] = (data || []).map((row: any) => {
        const images = [...(row.product_images || [])].sort(
          (a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0)
        );
        const imagePath = images[0]?.storage_path;
        const image = imagePath
          ? client.storage.from("product-images").getPublicUrl(imagePath).data.publicUrl
          : "";
        return {
          id: row.id,
          name: row.name,
          brand: row.brand,
          model_code: row.model_code,
          description: row.description,
          mrp: row.mrp == null ? null : Number(row.mrp),
          sale_price: row.sale_price == null ? null : Number(row.sale_price),
          stock_qty: Number(row.stock_qty || 0),
          category: row.categories?.[0]?.name || "Bicycles",
          image,
          featured: Boolean(row.is_featured),
        };
      });
      setProducts(mapped);
      setLoading(false);
    }
    loadProducts();
    return () => { active = false; };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category))).sort()],
    [products]
  );

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesSearch = !term || [p.name, p.brand, p.model_code, p.category]
        .some((value) => value?.toLowerCase().includes(term));
      const matchesCategory = category === "All" || p.category === category;
      const matchesAvailability = availability === "all" || (availability === "stock" ? (p.stock_qty || 0) > 0 : (p.stock_qty || 0) <= 0);
      return matchesSearch && matchesCategory && matchesAvailability;
    });
    if (sort === "price-low") list = [...list].sort((a, b) => (a.sale_price ?? a.mrp ?? 0) - (b.sale_price ?? b.mrp ?? 0));
    if (sort === "price-high") list = [...list].sort((a, b) => (b.sale_price ?? b.mrp ?? 0) - (a.sale_price ?? a.mrp ?? 0));
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, search, category, availability, sort]);

  return (
    <main className="catalogPage">
      <section className="catalogHero">
        <div>
          <span className="eyebrow">THE CYCLE HUB COLLECTION</span>
          <h1>FIND YOUR <em>RIDE.</em></h1>
          <p>Explore bicycles for every road, every age and every adventure.</p>
        </div>
        <div className="catalogHeroMark" aria-hidden="true">CH<span> / 01</span></div>
      </section>

      <section className="catalogCategories" aria-label="Bicycle categories">
        {categories.map((item) => (
          <button key={item} className={category === item ? "categoryPill active" : "categoryPill"} onClick={() => setCategory(item)}>
            {item === "All" ? "ALL BIKES" : item.toUpperCase()}
          </button>
        ))}
      </section>

      <section className="catalogLayout">
        <aside className="catalogFilters">
          <div className="filterTitle"><span>01 / FILTERS</span><button onClick={() => { setCategory("All"); setAvailability("all"); setSearch(""); setSort("featured"); }}>RESET</button></div>
          <label className="filterLabel" htmlFor="catalog-search">SEARCH</label>
          <input id="catalog-search" className="catalogInput" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Bike name, brand or model" />
          <label className="filterLabel" htmlFor="catalog-category">CATEGORY</label>
          <select id="catalog-category" className="catalogInput" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <label className="filterLabel" htmlFor="catalog-stock">AVAILABILITY</label>
          <select id="catalog-stock" className="catalogInput" value={availability} onChange={(e) => setAvailability(e.target.value)}>
            <option value="all">All bicycles</option><option value="stock">In stock</option><option value="out">Out of stock</option>
          </select>
          <div className="filterNote">Prices and availability are shown from the live store catalog.</div>
        </aside>

        <div className="catalogResults">
          <div className="catalogToolbar">
            <div><span className="eyebrow">BUILT FOR YOUR NEXT JOURNEY</span><h2>ALL BICYCLES <small>{loading ? "…" : String(visible.length).padStart(2, "0")}</small></h2></div>
            <label className="sortControl">SORT BY
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option>
              </select>
            </label>
          </div>

          {loading ? <div className="catalogState"><span className="loadingPulse" />LOADING LIVE INVENTORY…</div> :
            error ? <div className="catalogState"><h3>CATALOG UNAVAILABLE</h3><p>{error}</p></div> :
            visible.length === 0 ? <div className="catalogState"><h3>NO BICYCLES FOUND</h3><p>Try changing your search or filters, or check back soon.</p><button className="catalogReset" onClick={() => { setCategory("All"); setAvailability("all"); setSearch(""); }}>CLEAR FILTERS</button></div> :
            <div className="catalogProductGrid">
              {visible.map((product) => {
                const price = product.sale_price ?? product.mrp;
                const inStock = (product.stock_qty || 0) > 0;
                return <article className="catalogProduct" key={product.id}>
                  <Link href={"/product/" + product.id} className="catalogProductImage">
                    <span className={inStock ? "stockTag" : "stockTag unavailable"}>{inStock ? "IN STOCK" : "CHECK AVAILABILITY"}</span>
                    {product.image ? <img src={product.image} alt={product.name} loading="lazy" /> : <div className="catalogImageFallback">CYCLE<br/>HUB</div>}
                  </Link>
                  <div className="catalogProductInfo">
                    <span className="catalogProductMeta">{product.brand || "CYCLE HUB"} · {product.category}</span>
                    <h3><Link href={"/product/" + product.id}>{product.name}</Link></h3>
                    {product.model_code && <small className="modelCode">MODEL {product.model_code}</small>}
                    <div className="catalogPrice">{price != null ? money(price) : "ASK FOR PRICE"}{product.mrp && product.sale_price && product.mrp > product.sale_price ? <del>{money(product.mrp)}</del> : null}</div>
                    <Link className="catalogView" href={"/product/" + product.id}>VIEW PRODUCT <span>↗</span></Link>
                  </div>
                </article>;
              })}
            </div>
          }
        </div>
      </section>
    </main>
  );
}
