import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, CakeSlice, ChevronRight, CircleHelp, LayoutDashboard, LogOut, Menu, Package, Plus, Search, Settings2, Shapes, X } from "lucide-react";
import { apiRequest } from "../api.js";

const emptyProduct = { name: "", description: "", price: "", category: "", imageUrl: "", imagePublicId: "", available: true };

function AdminLayout({ token, staff, onSignOut, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const title = location.pathname.includes("categories") ? "Categories" : location.pathname.includes("products") ? "Products" : "Overview";
  const links = [
    { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/admin/products", label: "Products", icon: Package },
    { to: "/admin/categories", label: "Categories", icon: Shapes },
  ];

  return (
    <div className="admin-shell">
      {menuOpen && <button className="sidebar-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
      <aside className={`admin-sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <Link to="/" className="admin-brand"><span className="brand-mark">3<span>W</span></span><span className="brand-name">three whisk<small>BAKERY ADMIN</small></span></Link>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)}><Icon size={17} />{label}{label === "Products" && <ChevronRight className="sidebar-chevron" size={14} />}</NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <Link to="/admin/categories"><CircleHelp size={17} /> Need a hand?</Link>
          <div className="sidebar-staff"><span>{staff?.name?.slice(0, 1).toUpperCase() || "W"}</span><div><b>{staff?.name || "Bakery team"}</b><small>{staff?.role || "Staff"}</small></div><button onClick={onSignOut} title="Sign out" aria-label="Sign out"><LogOut size={16} /></button></div>
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <div className="admin-breadcrumb">Workspace <ChevronRight size={14} /> <b>{title}</b></div>
          <div className="admin-top-actions"><Link to="/" target="_blank" rel="noreferrer">View bakery <ArrowUpRight size={15} /></Link><span className="admin-avatar">{staff?.name?.slice(0, 1).toUpperCase() || "W"}</span></div>
        </header>
        <main className="admin-content">{children}</main>
      </section>
    </div>
  );
}

function Dashboard({ token }) {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({ products: 0, categories: 0 });
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([apiRequest("/products", { token }), apiRequest("/categories", { token })])
      .then(([products, categories]) => setSummary({ products: products.products.length, categories: categories.categories.length }))
      .catch((requestError) => setError(requestError.message));
  }, [token, navigate]);

  return (
    <>
      <div className="admin-welcome"><div><p className="eyebrow">YOUR BAKERY WORKSPACE</p><h1>Your bakery, <em>at a glance.</em></h1><p>Here’s what’s happening with your little corner of the world.</p></div><button className="button button-dark" onClick={() => navigate("/admin/products")}><Plus size={16} /> Add a product</button></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <div className="dashboard-stat-grid">
        <article className="dashboard-stat"><span><Package size={18} /></span><small>PRODUCTS ON THE SHELF</small><b>{summary.products}</b><p>Ready to make someone's day</p></article>
        <article className="dashboard-stat"><span><Shapes size={18} /></span><small>BAKERY CATEGORIES</small><b>{summary.categories}</b><p>Every treat has its place</p></article>
        <article className="dashboard-note"><CakeSlice size={20} /><div><b>A little note from us</b><p>Good things take time. Keep your menu fresh and your oven warm.</p></div></article>
      </div>
      <div className="dashboard-section-heading"><div><span className="eyebrow">YOUR LITTLE WORKSPACE</span><h2>Make something lovely.</h2></div></div>
      <div className="dashboard-shortcuts">
        <button onClick={() => navigate("/admin/products")}><span><Package size={19} /></span><b>Manage products</b><small>Update your menu and availability</small><ArrowUpRight size={17} /></button>
        <button onClick={() => navigate("/admin/categories")}><span><Settings2 size={19} /></span><b>Organise categories</b><small>Keep all your bakes in order</small><ArrowUpRight size={17} /></button>
      </div>
    </>
  );
}

function CategoriesPage({ token }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editing, setEditing] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => setCategories((await apiRequest("/categories", { token })).categories), [token]);
  useEffect(() => { load().catch((e) => setError(e.message)); }, [load]);

  function startEdit(category) {
    setEditing(category._id);
    setForm({ name: category.name, description: category.description || "" });
    setError("");
  }
  function reset() { setForm({ name: "", description: "" }); setEditing(""); }
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await apiRequest(editing ? `/categories/${editing}` : "/categories", { token, method: editing ? "PATCH" : "POST", body: JSON.stringify(form) });
      reset();
      await load();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function remove(category) {
    if (!window.confirm(`Delete “${category.name}”? This cannot be undone.`)) return;
    setError("");
    try { await apiRequest(`/categories/${category._id}`, { token, method: "DELETE" }); await load(); }
    catch (e) { setError(e.message); }
  }
  async function toggleActive(category) {
    setError("");
    try { await apiRequest(`/categories/${category._id}`, { token, method: "PATCH", body: JSON.stringify({ active: !category.active }) }); await load(); }
    catch (e) { setError(e.message); }
  }

  return (
    <div className="manage-page">
      <div className="manage-heading"><div><span className="eyebrow">A PLACE FOR EVERYTHING</span><h1>Categories <em>with care.</em></h1><p>Give every lovely bake a home on the menu.</p></div><span className="count-pill">{categories.length} {categories.length === 1 ? "category" : "categories"}</span></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <div className="manage-grid">
        <form className="admin-form-card" onSubmit={submit}>
          <h2>{editing ? "A little edit" : "Add a category"}</h2><p>{editing ? "Make a small change to this category." : "Create a new home for your bakes."}</p>
          <label htmlFor="category-name">Category name</label><input id="category-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} minLength="2" maxLength="60" required placeholder="e.g. Something sweet" />
          <label htmlFor="category-description">Description <span>OPTIONAL</span></label><textarea id="category-description" rows="3" maxLength="300" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="A short note about this category" />
          <div className="form-actions"><button className="button button-dark" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Add category"}</button>{editing && <button type="button" className="button button-light" onClick={reset}>Cancel</button>}</div>
        </form>
        <section className="admin-list-card"><div className="list-card-heading"><div><h2>Your categories</h2><p>Everything in its right place.</p></div><Search size={18} /></div>
          {categories.length === 0 ? <div className="empty-state"><Shapes size={24} /><b>No categories just yet</b><span>Add one to get started.</span></div> : <div className="category-list">{categories.map((category) => <article key={category._id} className="category-row"><span className="category-icon"><Shapes size={17} /></span><div className="category-description"><b>{category.name}</b><small>{category.description || "No description"}</small></div><span className={`status-tag ${category.active ? "status-active" : "status-inactive"}`}>{category.active ? "Active" : "Hidden"}</span><button className="inline-action" onClick={() => toggleActive(category)}>{category.active ? "Hide" : "Show"}</button><button className="inline-action" onClick={() => startEdit(category)}>Edit</button><button className="inline-action danger-action" onClick={() => remove(category)}>Delete</button></article>)}</div>}
        </section>
      </div>
    </div>
  );
}

function ProductsPage({ token }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editing, setEditing] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const load = useCallback(async () => {
    const [productData, categoryData] = await Promise.all([apiRequest("/products", { token }), apiRequest("/categories", { token })]);
    setProducts(productData.products);
    setCategories(categoryData.categories);
  }, [token]);
  useEffect(() => { load().catch((e) => setError(e.message)); }, [load]);

  function startEdit(product) {
    setEditing(product._id);
    setForm({ name: product.name, description: product.description || "", price: product.price, category: product.category?._id || product.category, imageUrl: product.imageUrl || "", imagePublicId: product.imagePublicId || "", available: product.available });
    setError("");
  }
  function reset() { setForm(emptyProduct); setEditing(""); }
  async function uploadImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) { setError("Choose a JPG, PNG, WebP or AVIF image."); return; }
    if (file.size > 5 * 1024 * 1024) { setError("Images must be 5 MB or smaller."); return; }
    setUploading(true);
    setError("");
    try {
      const signature = await apiRequest("/uploads/signature", { token, method: "POST", body: "{}" });
      const body = new FormData();
      body.append("file", file);
      body.append("api_key", signature.apiKey);
      body.append("timestamp", String(signature.timestamp));
      body.append("folder", signature.folder);
      body.append("signature", signature.signature);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloudName)}/image/upload`, { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || "The image could not be uploaded.");
      setForm((current) => ({ ...current, imageUrl: result.secure_url, imagePublicId: result.public_id }));
    } catch (e) { setError(e.message); } finally { setUploading(false); event.target.value = ""; }
  }
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await apiRequest(editing ? `/products/${editing}` : "/products", { token, method: editing ? "PATCH" : "POST", body: JSON.stringify(form) });
      reset();
      await load();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function remove(product) {
    if (!window.confirm(`Delete “${product.name}”? This cannot be undone.`)) return;
    setError("");
    try { await apiRequest(`/products/${product._id}`, { token, method: "DELETE" }); await load(); }
    catch (e) { setError(e.message); }
  }

  return (
    <div className="manage-page">
      <div className="manage-heading"><div><span className="eyebrow">FRESH FROM YOUR KITCHEN</span><h1>Good things, <em>on the menu.</em></h1><p>Manage your bakes, their details, and what's available today.</p></div><span className="count-pill">{products.length} {products.length === 1 ? "product" : "products"}</span></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <div className="manage-grid product-manage-grid">
        <form className="admin-form-card" onSubmit={submit}>
          <h2>{editing ? "Update your bake" : "Add a new bake"}</h2><p>Every detail makes it a little more special.</p>
          <label htmlFor="product-name">Product name</label><input id="product-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} minLength="2" maxLength="100" required placeholder="e.g. Sunday morning croissant" />
          <label htmlFor="product-description">Description</label><textarea id="product-description" rows="3" maxLength="2000" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What makes this one lovely?" />
          <div className="two-fields"><div><label htmlFor="product-price">Price</label><input id="product-price" type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required placeholder="0.00" /></div><div><label htmlFor="product-category">Category</label><select id="product-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required><option value="">Choose one</option>{categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}</select></div></div>
          <label htmlFor="product-image">Product image <span>UP TO 5 MB</span></label>
          {form.imageUrl && <img className="image-preview" src={form.imageUrl} alt="Product preview" />}
          <input id="product-image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={uploadImage} disabled={uploading} />
          <label className="checkbox-label"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available on the menu</label>
          <div className="form-actions"><button className="button button-dark" disabled={busy || uploading}>{busy ? "Saving…" : uploading ? "Uploading…" : editing ? "Save changes" : "Add product"}</button>{editing && <button type="button" className="button button-light" onClick={reset}>Cancel</button>}</div>
        </form>
        <section className="admin-list-card"><div className="list-card-heading"><div><h2>Your products</h2><p>Little joys, ready to go.</p></div><Package size={18} /></div>
          {products.length === 0 ? <div className="empty-state"><Package size={24} /><b>Nothing on the menu yet</b><span>Add a category, then your first bake.</span></div> : <div className="product-list">{products.map((product) => <article key={product._id} className="product-row">{product.imageUrl ? <img src={product.imageUrl} alt="" /> : <span className="product-placeholder"><CakeSlice size={18} /></span>}<div className="product-description"><b>{product.name}</b><small>{product.category?.name || "Uncategorised"} · ${Number(product.price).toFixed(2)}</small></div><span className={`status-tag ${product.available ? "status-active" : "status-inactive"}`}>{product.available ? "Available" : "Hidden"}</span><button className="inline-action" onClick={() => startEdit(product)}>Edit</button><button className="inline-action danger-action" onClick={() => remove(product)}>Delete</button></article>)}</div>}
        </section>
      </div>
    </div>
  );
}

export default function AdminPage({ token, staff, onSignOut }) {
  return <AdminLayout token={token} staff={staff} onSignOut={onSignOut}>
    <Routes>
      <Route index element={<Dashboard token={token} />} />
      <Route path="categories" element={<CategoriesPage token={token} />} />
      <Route path="products" element={<ProductsPage token={token} />} />
      <Route path="*" element={<Dashboard token={token} />} />
    </Routes>
  </AdminLayout>;
}
