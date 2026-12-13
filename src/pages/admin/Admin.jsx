import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./admin.css";

const API_URL = "http://localhost:5000/products";

const categoryOptions = [
  { value: "mobiles", label: "الهواتف" },
  { value: "laptops", label: "اللابتوبات" },
  { value: "basis", label: "المنزل والمطبخ" },
  { value: "clothes", label: "الملابس" },
  { value: "Boots", label: "الأحذية" },
];

const emptyProduct = {
  title: "",
  price: "",
  image: "",
  category: "mobiles",
  rating: "4.5",
  reviews: "0",
};

function getCategory(product) {
  if (product.isLaptop) return "laptops";
  return product.category || "mobiles";
}

function getCategoryLabel(product) {
  return categoryOptions.find(({ value }) => value === getCategory(product))?.label || "أخرى";
}

async function requestProducts(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("تعذر إكمال العملية. تحقق من تشغيل خادم البيانات وحاول مرة أخرى.");
  }
  return response.status === 204 ? null : response.json();
}

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    requestProducts(API_URL)
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        !query ||
        String(product.title || "").toLocaleLowerCase().includes(query) ||
        String(product.id).includes(query);
      const matchesCategory =
        categoryFilter === "all" || getCategory(product) === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  const inventoryValue = products.reduce(
    (total, product) => total + (Number(product.price) || 0),
    0
  );
  const averageRating = products.length
    ? (
        products.reduce((total, product) => total + (Number(product.rating) || 0), 0) /
        products.length
      ).toFixed(1)
    : "0.0";
  const categoryCount = new Set(products.map(getCategory)).size;

  const openCreateForm = () => {
    setEditingProduct(null);
    setForm(emptyProduct);
    setFormError("");
    setModalOpen(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setForm({
      title: product.title || "",
      price: product.price ?? "",
      image: product.image || "",
      category: getCategory(product),
      rating: product.rating ?? "4.5",
      reviews: String(product.reviews ?? "0").replace(/,/g, ""),
    });
    setFormError("");
    setModalOpen(true);
  };

  const closeForm = () => {
    if (saving) return;
    setModalOpen(false);
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setSaving(true);
    const isLaptop = form.category === "laptops";
    const productData = {
      title: form.title.trim(),
      price: Number(form.price),
      image: form.image.trim(),
      category: isLaptop ? "mobiles" : form.category,
      rating: Number(form.rating),
      reviews: String(form.reviews).trim(),
      ...(isLaptop ? { isLaptop: true } : { isLaptop: false }),
    };

    try {
      if (editingProduct) {
        const updatedProduct = await requestProducts(`${API_URL}/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...productData, id: editingProduct.id }),
        });
        setProducts((current) =>
          current.map((product) =>
            product.id === editingProduct.id ? updatedProduct : product
          )
        );
        setNotice("تم تحديث المنتج بنجاح");
      } else {
        const createdProduct = await requestProducts(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productData),
        });
        setProducts((current) => [createdProduct, ...current]);
        setNotice("تمت إضافة المنتج بنجاح");
      }
      setModalOpen(false);
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`هل تريد حذف "${product.title}"؟ لا يمكن التراجع عن هذا الإجراء.`)) {
      return;
    }
    setNotice("");
    try {
      await requestProducts(`${API_URL}/${product.id}`, { method: "DELETE" });
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setNotice("تم حذف المنتج");
    } catch (error) {
      setLoadError(error.message);
    }
  };

  return (
    <main className="admin-shell" dir="rtl">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          <span className="admin-brand-mark"><i className="bi bi-basket2-fill" /></span>
          <span>ابن مصر<small>لوحة إدارة المتجر</small></span>
        </Link>
        <div className="admin-side-label">القائمة الرئيسية</div>
        <a className="admin-side-link is-active" href="#products">
          <i className="bi bi-grid-1x2-fill" /> نظرة عامة
        </a>
        <a className="admin-side-link" href="#products">
          <i className="bi bi-box-seam" /> المنتجات
          <span className="admin-side-count">{products.length}</span>
        </a>
        <div className="admin-sidebar-bottom">
          <div className="admin-demo-note">
            <i className="bi bi-info-circle" />
            <span>وضع تجريبي<small>البيانات محفوظة في خادمك المحلي</small></span>
          </div>
          <Link to="/" className="admin-store-link">
            <i className="bi bi-arrow-up-left" /> العودة إلى المتجر
          </Link>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">ابن مصر <span>/</span> لوحة التحكم</p>
            <h1>إدارة المنتجات</h1>
          </div>
          <div className="admin-topbar-actions">
            <span className="admin-live-status"><i /> اتصال محلي</span>
            <button type="button" className="admin-add-button" onClick={openCreateForm}>
              <i className="bi bi-plus-lg" /> إضافة منتج
            </button>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-welcome">
            <div>
              <span className="admin-eyebrow">مساحة عمل المتجر</span>
              <h2>كل منتجاتك، تحت السيطرة.</h2>
              <p>تابع كتالوجك وأضف المنتجات أو حدّث تفاصيلها من مكان واحد.</p>
            </div>
            <div className="admin-welcome-icon"><i className="bi bi-boxes" /></div>
          </div>

          <div className="admin-stats">
            <article className="admin-stat-card">
              <span className="admin-stat-icon violet"><i className="bi bi-box-seam" /></span>
              <div><p>إجمالي المنتجات</p><strong>{loading ? "—" : products.length}</strong><small>منتج في الكتالوج</small></div>
              <i className="bi bi-three-dots admin-stat-more" />
            </article>
            <article className="admin-stat-card">
              <span className="admin-stat-icon mint"><i className="bi bi-tags" /></span>
              <div><p>الأقسام النشطة</p><strong>{loading ? "—" : categoryCount}</strong><small>أقسام متنوعة</small></div>
              <i className="bi bi-three-dots admin-stat-more" />
            </article>
            <article className="admin-stat-card">
              <span className="admin-stat-icon peach"><i className="bi bi-currency-dollar" /></span>
              <div><p>قيمة المنتجات</p><strong>{loading ? "—" : `$${inventoryValue.toLocaleString()}`}</strong><small>إجمالي قيمة الكتالوج</small></div>
              <i className="bi bi-three-dots admin-stat-more" />
            </article>
            <article className="admin-stat-card">
              <span className="admin-stat-icon blue"><i className="bi bi-star" /></span>
              <div><p>متوسط التقييم</p><strong>{loading ? "—" : averageRating}</strong><small>من ٥ نجوم</small></div>
              <i className="bi bi-three-dots admin-stat-more" />
            </article>
          </div>

          <section className="admin-products-card" id="products">
            <div className="admin-section-heading">
              <div>
                <h2>كتالوج المنتجات</h2>
                <p>إدارة تفاصيل المنتجات الظاهرة في متجرك</p>
              </div>
              <button type="button" className="admin-add-button admin-add-button-mobile" onClick={openCreateForm}>
                <i className="bi bi-plus-lg" /> إضافة منتج
              </button>
            </div>

            <div className="admin-table-tools">
              <label className="admin-search">
                <i className="bi bi-search" />
                <input
                  type="search"
                  placeholder="ابحث باسم المنتج أو رقمه..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <label className="admin-filter">
                <i className="bi bi-funnel" />
                <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
                  <option value="all">كل الأقسام</option>
                  {categoryOptions.map((category) => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>
              </label>
              <span className="admin-result-count">{filteredProducts.length} منتج</span>
            </div>

            {notice && <p className="admin-notice" role="status"><i className="bi bi-check-circle-fill" />{notice}</p>}
            {loadError && <p className="admin-error" role="alert"><i className="bi bi-exclamation-circle-fill" />{loadError}</p>}

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>المنتج</th><th>رقم المنتج</th><th>القسم</th><th>السعر</th><th>التقييم</th><th>الإجراءات</th></tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="6" className="admin-table-message">جارٍ تحميل المنتجات...</td></tr>
                  ) : filteredProducts.length ? (
                    filteredProducts.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="admin-product-cell">
                            <img src={product.image} alt="" onError={(event) => { event.currentTarget.src = "/logo192.png"; }} />
                            <span title={product.title}>{product.title}</span>
                          </div>
                        </td>
                        <td><span className="admin-product-id">#{product.id}</span></td>
                        <td><span className="admin-category-pill">{getCategoryLabel(product)}</span></td>
                        <td className="admin-price">${Number(product.price || 0).toLocaleString()}</td>
                        <td><span className="admin-rating"><i className="bi bi-star-fill" /> {Number(product.rating || 0).toFixed(1)}</span></td>
                        <td>
                          <div className="admin-row-actions">
                            <button type="button" aria-label={`تعديل ${product.title}`} title="تعديل" onClick={() => openEditForm(product)}><i className="bi bi-pencil-square" /></button>
                            <button type="button" className="is-delete" aria-label={`حذف ${product.title}`} title="حذف" onClick={() => handleDelete(product)}><i className="bi bi-trash3" /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="6" className="admin-table-message">لا توجد منتجات مطابقة. جرّب تغيير البحث أو أضف منتجًا جديدًا.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
          <p className="admin-local-disclaimer"><i className="bi bi-shield-exclamation" /> لوحة تجريبية محلية — لا تستخدمها لإدارة متجر منشور أو بيانات حقيقية.</p>
        </div>
      </section>

      {modalOpen && (
        <div className="admin-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeForm();
        }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
            <div className="admin-modal-heading">
              <div>
                <span className="admin-eyebrow">{editingProduct ? "تعديل بيانات" : "منتج جديد"}</span>
                <h2 id="admin-modal-title">{editingProduct ? "تحديث المنتج" : "إضافة منتج للمتجر"}</h2>
              </div>
              <button type="button" className="admin-modal-close" aria-label="إغلاق" onClick={closeForm} disabled={saving}><i className="bi bi-x-lg" /></button>
            </div>
            <form className="admin-product-form" onSubmit={handleSubmit}>
              <label className="admin-form-field admin-form-full">
                اسم المنتج
                <input required maxLength="120" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="مثال: هاتف ذكي حديث" />
              </label>
              <label className="admin-form-field">
                السعر بالدولار
                <input required type="number" min="0.01" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="0.00" />
              </label>
              <label className="admin-form-field">
                القسم
                <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                  {categoryOptions.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
                </select>
              </label>
              <label className="admin-form-field admin-form-full">
                رابط الصورة
                <input required value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="/images/products/..." />
              </label>
              <label className="admin-form-field">
                التقييم
                <input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(event) => setForm({ ...form, rating: event.target.value })} />
              </label>
              <label className="admin-form-field">
                عدد التقييمات
                <input type="number" min="0" value={form.reviews} onChange={(event) => setForm({ ...form, reviews: event.target.value })} />
              </label>
              {formError && <p className="admin-error admin-form-error" role="alert"><i className="bi bi-exclamation-circle-fill" />{formError}</p>}
              <div className="admin-form-actions">
                <button type="button" className="admin-cancel-button" onClick={closeForm} disabled={saving}>إلغاء</button>
                <button type="submit" className="admin-add-button" disabled={saving}>
                  {saving ? <><span className="admin-button-spinner" /> جارٍ الحفظ...</> : <><i className="bi bi-check2" />{editingProduct ? "حفظ التعديلات" : "إضافة المنتج"}</>}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
};

export default Admin;
