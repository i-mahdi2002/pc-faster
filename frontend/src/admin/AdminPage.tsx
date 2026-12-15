import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  Activity, AlertCircle, Archive, Boxes, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Cpu, FolderTree, Gauge, LayoutDashboard, LifeBuoy, LoaderCircle, LogOut,
  Menu, Moon, Package, PanelRightClose, PanelRightOpen, Pencil, Plus,
  RefreshCw, Search, Settings, ShieldCheck, SlidersHorizontal, Sun, Tag, X, Zap,
  ShoppingCart, Users, MessageSquare, FileBarChart, Monitor, LockKeyhole, Database,
} from "lucide-react";
import {
  adminApi, ApiError, type BackendUser, type CategoryRecord, type Paginated, type ProductRecord,
} from "@/lib/api/client";
import "./admin.css";

type Section = "overview" | "products" | "categories" | "settings" | "orders" | "inventory" | "customers" | "reviews" | "discounts" | "content" | "analytics" | "admins";
type Notice = { kind: "success" | "error" | "info"; text: string };
type Preferences = { theme: "light" | "dark" | "system"; font_scale: "normal" | "large" | "largest"; density: "comfortable" | "compact"; accent: string; sidebar: "expanded" | "collapsed"; widgets: string[] };

const DEFAULT_PREFS: Preferences = { theme: "light", font_scale: "large", density: "comfortable", accent: "#8b70f4", sidebar: "expanded", widgets: ["catalog", "categories"] };
const fa = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number | null | undefined) => `${fa(Number(value || 0))} تومان`;
const flatten = (items: CategoryRecord[], depth = 0): Array<{ item: CategoryRecord; depth: number }> => items.flatMap(item => [{ item, depth }, ...flatten(item.children || [], depth + 1)]);
const getDescendantIds = (node: CategoryRecord): number[] => [node.id, ...(node.children || []).flatMap(getDescendantIds)];
const isAdmin = (user: BackendUser) => user.roles.some(role => ["super-admin", "catalog-manager", "order-manager"].includes(role.slug));
const canManageCatalog = (user: BackendUser) => user.roles.some(role => ["super-admin", "catalog-manager"].includes(role.slug));
const canManageSettings = (user: BackendUser) => user.roles.some(role => role.slug === "super-admin");
const statusLabel = (status: ProductRecord["status"]) => ({ active: "فعال", draft: "پیش‌نویس", archived: "بایگانی‌شده" })[status];
const statusTone = (status: ProductRecord["status"]) => status === "active" ? "success" : status === "draft" ? "warning" : "danger";
const inputClass = "admin-field";

const NAV_GROUPS = [
  { title: "مدیریت فروشگاه", items: [
    ["overview", "نمای کلی", LayoutDashboard, true], ["orders", "سفارش‌ها", ShoppingCart, false],
    ["products", "محصولات", Package, true], ["categories", "دسته‌بندی‌ها", FolderTree, true],
    ["inventory", "انبار و موجودی", Boxes, false], ["customers", "مشتریان", Users, false],
  ] },
  { title: "رشد و ارتباط", items: [
    ["reviews", "دیدگاه‌ها و پرسش‌ها", MessageSquare, false], ["discounts", "تخفیف‌ها و کدها", Tag, false],
    ["content", "محتوا و بنرها", Monitor, false], ["analytics", "گزارش‌ها و تحلیل", FileBarChart, false],
  ] },
  { title: "سیستم", items: [["admins", "مدیران و دسترسی‌ها", ShieldCheck, false], ["settings", "تنظیمات پنل", Settings, true]] },
] as const;

function Login({ onLogin }: { onLogin: (user: BackendUser) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try { const result = await adminApi.login(email.trim(), password); onLogin(result.user); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "ورود ناموفق بود."); }
    finally { setBusy(false); }
  };
  return <div dir="rtl" className="admin-login-shell">
    <form onSubmit={submit} className="admin-login-card">
      <div className="admin-login-brand"><span><Zap size={23} fill="currentColor"/></span><div><b>PC FASTER</b><small>مدیریت هوشمند فروشگاه</small></div></div>
      <div className="admin-login-kicker"><ShieldCheck size={15}/> دسترسی امن مدیران</div>
      <h1>ورود به پنل مدیریت</h1>
      <p>با حساب مدیریتی تعریف‌شده در سامانه وارد شوید. دسترسی هر بخش توسط مجوزهای Laravel بررسی می‌شود.</p>
      <label>ایمیل سازمانی<input className={inputClass} type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} dir="ltr" placeholder="admin@example.com"/></label>
      <label>رمز عبور<input className={inputClass} type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} dir="ltr" placeholder="••••••••••••"/></label>
      {error && <div className="admin-inline-error" role="alert"><AlertCircle size={16}/>{error}</div>}
      <button className="admin-btn primary admin-login-submit" disabled={busy}>{busy ? <LoaderCircle className="spin" size={17}/> : <LockKeyhole size={17}/>} ورود امن</button>
      <div className="admin-login-security"><ShieldCheck size={15}/> نشست امن Sanctum · کوکی HttpOnly · محافظت CSRF</div>
    </form>
  </div>;
}

export function AdminPage() {
  const [user, setUser] = useState<BackendUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [sessionError, setSessionError] = useState("");
  useEffect(() => {
    let alive = true;
    adminApi.me().then(result => { if (alive) setUser(result.user); })
      .catch(cause => {
        if (!alive) return;
        if (cause instanceof ApiError && cause.status === 401) setUser(null);
        else setSessionError(cause instanceof Error ? cause.message : "ارتباط با سرور برقرار نشد.");
      }).finally(() => { if (alive) setChecking(false); });
    return () => { alive = false; };
  }, []);
  const retrySession = () => { setChecking(true); setSessionError(""); adminApi.me().then(result => setUser(result.user)).catch(cause => { if (cause instanceof ApiError && cause.status === 401) setUser(null); else setSessionError(cause instanceof Error ? cause.message : "خطای ارتباط با سرور"); }).finally(() => setChecking(false)); };
  const logout = async () => {
    try { await adminApi.logout(); setUser(null); }
    catch (cause) {
      if (cause instanceof ApiError && cause.status === 401) { setUser(null); return; }
      window.alert(cause instanceof Error ? `خروج از نشست سرور کامل نشد: ${cause.message}` : "خروج از نشست سرور کامل نشد.");
    }
  };
  if (checking) return <div dir="rtl" className="admin-loading-screen"><LoaderCircle className="spin" size={28}/><b>در حال بررسی نشست مدیریتی…</b><span>اتصال امن به سرور PC FASTER</span></div>;
  if (sessionError) return <div dir="rtl" className="admin-loading-screen"><AlertCircle size={30}/><b>ارتباط با سرور برقرار نشد</b><span>{sessionError}</span><button className="admin-btn primary" onClick={retrySession}><RefreshCw size={16}/> تلاش مجدد</button></div>;
  if (!user) return <Login onLogin={setUser}/>;
  if (!isAdmin(user)) return <div dir="rtl" className="admin-denied"><div><ShieldCheck size={42}/><h1>این حساب نقش مدیریتی ندارد</h1><p>نقش‌های متصل به حساب شما برای ورود به پنل مدیریت کافی نیستند. مدیر سامانه باید نقش مجاز را از طریق سازوکار مدیریت دسترسی بک‌اند اختصاص دهد.</p><button className="admin-btn primary" onClick={() => void logout()}><LogOut size={16}/> خروج از حساب</button></div></div>;
  return <AdminWorkspace user={user} onLogout={() => void logout()}/>;
}

function AdminWorkspace({ user, onLogout }: { user: BackendUser; onLogout: () => void }) {
  const [section, setSection] = useState<Section>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [productTotal, setProductTotal] = useState(0);
  const [productPage, setProductPage] = useState(1);
  const [productLastPage, setProductLastPage] = useState(1);
  const [productQuery, setProductQuery] = useState("");
  const [categoryQuery, setCategoryQuery] = useState("");
  const [productsLoading, setProductsLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [productError, setProductError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [productEditor, setProductEditor] = useState<ProductRecord | null | false>(false);
  const [categoryEditor, setCategoryEditor] = useState<CategoryRecord | null | false>(false);
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFS);
  const [globalPreferences, setGlobalPreferences] = useState<Preferences>(DEFAULT_PREFS);
  const [preferenceScope, setPreferenceScope] = useState<"personal" | "global">("personal");
  const [preferencesLoading, setPreferencesLoading] = useState(false);
  const [preferencesError, setPreferencesError] = useState("");
  const [savingPreferences, setSavingPreferences] = useState(false);

  const catalogAccess = canManageCatalog(user);
  const settingsAccess = canManageSettings(user);
  const flatCategories = useMemo(() => flatten(categories), [categories]);
  const activeTitle = NAV_GROUPS.map(group => group.items.find(item => item[0] === section)?.[1]).find(Boolean) || "نمای کلی";
  const showNotice = useCallback((kind: Notice["kind"], text: string) => setNotice({ kind, text }), []);
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(null), 3600); return () => window.clearTimeout(timer); }, [notice]);

  const loadProducts = useCallback(async (q: string, page: number) => {
    setProductsLoading(true); setProductError("");
    try { const result: Paginated<ProductRecord> = await adminApi.products(q, page, 20); setProducts(result.data); setProductTotal(result.total); setProductLastPage(result.last_page); }
    catch (cause) { setProductError(cause instanceof Error ? cause.message : "دریافت محصولات ناموفق بود."); }
    finally { setProductsLoading(false); }
  }, []);
  const loadCategories = useCallback(async () => {
    setCategoriesLoading(true); setCategoryError("");
    try { setCategories(await adminApi.categories()); }
    catch (cause) { setCategoryError(cause instanceof Error ? cause.message : "دریافت دسته‌بندی‌ها ناموفق بود."); }
    finally { setCategoriesLoading(false); }
  }, []);
  const loadPreferences = useCallback(async () => {
    setPreferencesLoading(true); setPreferencesError("");
    try {
      const result = await adminApi.preferences();
      const global = { ...DEFAULT_PREFS, ...result.global } as Preferences;
      const personal = { ...global, ...result.personal } as Preferences;
      setGlobalPreferences(global); setPreferences(personal);
      setSidebarOpen(personal.sidebar !== "collapsed");
      applyPreferences(personal);
    } catch (cause) { setPreferencesError(cause instanceof Error ? cause.message : "دریافت تنظیمات ناموفق بود."); }
    finally { setPreferencesLoading(false); }
  }, []);

  useEffect(() => {
    if (!catalogAccess) return;
    if (section === "overview") void loadProducts("", 1);
    else if (section === "products") void loadProducts(productQuery, productPage);
  }, [catalogAccess, section, productQuery, productPage, loadProducts]);
  useEffect(() => { if (catalogAccess && (section === "overview" || section === "categories")) void loadCategories(); }, [catalogAccess, section, loadCategories]);
  useEffect(() => { if (settingsAccess && (section === "settings" || section === "overview")) void loadPreferences(); }, [settingsAccess, section, loadPreferences]);
  useEffect(() => { if (section !== "products") return; const timer = window.setTimeout(() => { setProductPage(1); setProductQuery(query.trim()); }, 320); return () => window.clearTimeout(timer); }, [query, section]);

  const navigate = (next: Section) => { setSection(next); setMobileMenu(false); if (next !== "products") setQuery(""); if (next === "products") { setProductQuery(""); setProductPage(1); setQuery(""); } };
  const saveProduct = async (data: Partial<ProductRecord>) => {
    try {
      if (productEditor) await adminApi.updateProduct(productEditor.id, data);
      else await adminApi.createProduct(data);
      setProductEditor(false); showNotice("success", "اطلاعات محصول با موفقیت در سرور ذخیره شد."); await loadProducts(productQuery, productPage);
    } catch (cause) { showNotice("error", cause instanceof Error ? cause.message : "ذخیره محصول ناموفق بود."); throw cause; }
  };
  const saveCategory = async (data: Partial<CategoryRecord>) => {
    try {
      if (categoryEditor) await adminApi.updateCategory(categoryEditor.id, data);
      else await adminApi.createCategory(data);
      setCategoryEditor(false); showNotice("success", "دسته‌بندی با موفقیت در سرور ذخیره شد."); await loadCategories();
    } catch (cause) { showNotice("error", cause instanceof Error ? cause.message : "ذخیره دسته‌بندی ناموفق بود."); throw cause; }
  };
  const archiveProduct = async (product: ProductRecord) => {
    if (!window.confirm(`محصول «${product.name}» به وضعیت بایگانی منتقل شود؟`)) return;
    try { await adminApi.archiveProduct(product.id); showNotice("success", "محصول در سرور بایگانی شد."); await loadProducts(productQuery, productPage); }
    catch (cause) { showNotice("error", cause instanceof Error ? cause.message : "بایگانی محصول ناموفق بود."); }
  };
  const deleteCategory = async (category: CategoryRecord) => {
    if (!window.confirm(`دسته‌بندی «${category.name}» حذف شود؟ در صورت داشتن محصول یا زیردسته، سرور عملیات را رد می‌کند.`)) return;
    try { await adminApi.deleteCategory(category.id); showNotice("success", "دسته‌بندی از سرور حذف شد."); await loadCategories(); }
    catch (cause) { showNotice("error", cause instanceof Error ? cause.message : "حذف دسته‌بندی ناموفق بود."); }
  };
  const updatePreference = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    if (preferenceScope === "global") setGlobalPreferences(old => ({ ...old, [key]: value }));
    else setPreferences(old => ({ ...old, [key]: value }));
  };
  const savePrefs = async () => {
    setSavingPreferences(true);
    try {
      if (preferenceScope === "global") await adminApi.saveGlobalPreferences(globalPreferences);
      else await adminApi.savePersonalPreferences(preferences);
      const applied = preferenceScope === "global" ? { ...globalPreferences, ...preferences } : preferences;
      setSidebarOpen(applied.sidebar !== "collapsed");
      applyPreferences(applied); showNotice("success", "تنظیمات در سرور ذخیره شد.");
    } catch (cause) { showNotice("error", cause instanceof Error ? cause.message : "ذخیره تنظیمات ناموفق بود."); }
    finally { setSavingPreferences(false); }
  };

  const supportedSection = section === "overview" || section === "products" || section === "categories" || section === "settings";
  const unavailableText = "برای این ماژول در نسخه فعلی بک‌اند PC FASTER مسیر API تعریف نشده است. برای جلوگیری از نمایش داده ساختگی یا عملیات غیرواقعی، این بخش تا زمان ارائه API واقعی غیرفعال است.";

  return <div dir="rtl" className={`admin-app ${sidebarOpen ? "" : "admin-compact-sidebar"}`}>
    <aside className={`admin-sidebar ${sidebarOpen ? "" : "is-collapsed"} ${mobileMenu ? "mobile-open" : ""}`}>
      <div className="admin-brand"><div className="admin-brand-mark"><Zap size={21} fill="currentColor"/></div>{sidebarOpen && <div><b>PC FASTER</b><small>مدیریت فروشگاه</small></div>}<button className="admin-collapse" onClick={() => setSidebarOpen(value => { const next = !value; document.documentElement.dataset.pcfAdminSidebar = next ? "expanded" : "collapsed"; return next; })} aria-label="جمع یا باز کردن منو">{sidebarOpen ? <PanelRightClose size={18}/> : <PanelRightOpen size={18}/>}</button></div>
      <div className="admin-store-switch"><div className="admin-store-avatar"><Cpu size={18}/></div>{sidebarOpen && <><div><b>فروشگاه اصلی</b><small>محیط مدیریت</small></div><ChevronDown size={15}/></>}</div>
      <nav className="admin-nav" aria-label="ناوبری مدیریت">{NAV_GROUPS.map(group => <div className="admin-nav-group" key={group.title}>{sidebarOpen && <div className="admin-nav-label">{group.title}</div>}{group.items.map(([id, label, Icon, supported]) => <button key={id} className={`admin-nav-item ${section === id ? "active" : ""} ${!supported ? "is-unavailable" : ""}`} onClick={() => navigate(id as Section)} title={!sidebarOpen ? `${label}${supported ? "" : " · API موجود نیست"}` : undefined}><Icon size={18}/>{sidebarOpen && <><span>{label}</span>{!supported && <LockKeyhole size={13}/>}</>}</button>)}</div>)}</nav>
      {sidebarOpen && <div className="admin-sidebar-bottom"><div className="admin-help-card"><div className="admin-help-icon"><LifeBuoy size={19}/></div><b>راهنمای پنل</b><p>اتصال‌ها و قابلیت‌های فعال بر اساس API بک‌اند.</p><button onClick={() => showNotice("info", "برای مستندات فنی، فایل docs/ADMIN_PANEL.md را ببینید.")}>مشاهده راهنما <ChevronLeft size={14}/></button></div><div className="admin-sidebar-user"><div className="admin-user-avatar">{user.name.slice(0, 1)}</div><div><b>{user.name}</b><small>{user.roles.map(role => role.name).join("، ")}</small></div><button className="admin-icon-button" onClick={onLogout} aria-label="خروج امن"><LogOut size={17}/></button></div></div>}
    </aside>

    <main className="admin-main">
      <header className="admin-topbar"><div className="admin-breadcrumb"><button className="admin-mobile-menu" onClick={() => setMobileMenu(value => !value)} aria-label="باز کردن منو"><Menu size={20}/></button><span>پنل مدیریت</span><ChevronLeft size={14}/><b>{activeTitle}</b></div><div className="admin-top-actions"><label className="admin-search"><Search size={17}/><input value={section === "categories" ? categoryQuery : query} disabled={section !== "products" && section !== "categories"} onChange={event => section === "categories" ? setCategoryQuery(event.target.value) : setQuery(event.target.value)} placeholder={section === "products" ? "جستجوی نام یا SKU محصول…" : section === "categories" ? "جستجوی دسته‌بندی…" : "جستجو در بخش جاری…"}/></label><button className="admin-icon-button top" onClick={() => { const next = document.documentElement.dataset.pcfAdminTheme === "dark" ? "light" : "dark"; applyPreferences({ ...preferences, theme: next }); setPreferences(old => ({ ...old, theme: next })); }} title="تغییر پوسته">{document.documentElement.dataset.pcfAdminTheme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button><div className="admin-profile"><div className="admin-user-avatar">{user.name.slice(0, 1)}</div><span><b>{user.name}</b><small>{user.roles.map(role => role.name).join("، ")}</small></span><button className="admin-icon-button" onClick={onLogout} title="خروج امن"><LogOut size={17}/></button></div></div></header>
      <div className="admin-content">
        <div className="admin-page-heading"><div><div className="admin-eyebrow"><span className="admin-live-dot"/> اتصال به API واقعی</div><h1>{section === "overview" ? `خوش آمدید، ${user.name}` : activeTitle}</h1><p>{section === "overview" ? "وضعیت کاتالوگ و اتصال‌های مدیریتی را از داده‌های واقعی سرور بررسی کنید." : `مدیریت ${activeTitle} در پنل PC FASTER`}</p></div><div className="admin-heading-actions">{section === "products" && catalogAccess && <button className="admin-btn primary" onClick={() => setProductEditor(null)}><Plus size={17}/> افزودن محصول</button>}{section === "categories" && catalogAccess && <button className="admin-btn primary" onClick={() => setCategoryEditor(null)}><Plus size={17}/> دسته‌بندی جدید</button>}{section === "settings" && <button className="admin-btn secondary" onClick={() => void loadPreferences()}><RefreshCw size={16}/> تازه‌سازی</button>}</div></div>

        {section === "overview" && <OverviewSection catalogAccess={catalogAccess} products={products} productTotal={productTotal} categories={categories} loading={productsLoading || categoriesLoading} productError={productError} categoryError={categoryError} onProducts={() => navigate("products")} onCategories={() => navigate("categories")} onRefresh={() => { if (catalogAccess) { void loadProducts("", 1); void loadCategories(); } }}/ >}
        {section === "products" && (catalogAccess ? <ProductsSection products={products} categories={flatCategories.map(row => row.item)} total={productTotal} page={productPage} lastPage={productLastPage} loading={productsLoading} error={productError} query={query} onPage={setProductPage} onEdit={setProductEditor} onArchive={product => void archiveProduct(product)} onRefresh={() => void loadProducts(productQuery, productPage)}/> : <NoAccess/>) }
        {section === "categories" && (catalogAccess ? <CategoriesSection flat={flatCategories} loading={categoriesLoading} error={categoryError} query={categoryQuery} onQuery={setCategoryQuery} onEdit={setCategoryEditor} onDelete={category => void deleteCategory(category)} onRefresh={() => void loadCategories()}/> : <NoAccess/>) }
        {section === "settings" && (settingsAccess ? <SettingsSection preferences={preferences} globalPreferences={globalPreferences} scope={preferenceScope} loading={preferencesLoading} saving={savingPreferences} error={preferencesError} onScope={setPreferenceScope} onChange={updatePreference} onSave={() => void savePrefs()}/> : <NoAccess/>) }
        {!supportedSection && <UnavailableSection title={activeTitle} description={unavailableText}/>}

        <footer className="admin-footer"><span>© PC FASTER · پنل مدیریت</span><span><ShieldCheck size={14}/> احراز هویت نشست‌محور · مجوز سمت سرور</span><button onClick={() => showNotice("info", "PC FASTER Admin · API v1")}>API v1</button></footer>
      </div>
    </main>
    {mobileMenu && <button className="admin-mobile-backdrop" onClick={() => setMobileMenu(false)} aria-label="بستن منو"/>}
    {productEditor !== false && <ProductEditor product={productEditor || null} categories={flatCategories.map(row => row.item)} onClose={() => setProductEditor(false)} onSave={saveProduct}/>}
    {categoryEditor !== false && <CategoryEditor category={categoryEditor || null} categories={categories} onClose={() => setCategoryEditor(false)} onSave={saveCategory}/>}
    {notice && <div role="status" className={`admin-toast ${notice.kind}`}><Check size={17}/>{notice.text}</div>}
  </div>;
}

function OverviewSection({ catalogAccess, products, productTotal, categories, loading, productError, categoryError, onProducts, onCategories, onRefresh }: { catalogAccess: boolean; products: ProductRecord[]; productTotal: number; categories: CategoryRecord[]; loading: boolean; productError: string; categoryError: string; onProducts: () => void; onCategories: () => void; onRefresh: () => void }) {
  const active = products.filter(product => product.status === "active").length;
  const drafts = products.filter(product => product.status === "draft").length;
  const featured = products.filter(product => product.is_featured).length;
  const categoryCount = flatten(categories).length;
  return <>
    <div className="admin-quick-strip"><button onClick={onProducts}><span className="quick-icon violet"><Package size={17}/></span><span><b>مدیریت محصولات</b><small>مشاهده و ثبت کالا</small></span><ChevronLeft size={15}/></button><button onClick={onCategories}><span className="quick-icon blue"><FolderTree size={17}/></span><span><b>دسته‌بندی‌ها</b><small>ساختار واقعی فروشگاه</small></span><ChevronLeft size={15}/></button><button onClick={onRefresh}><span className="quick-icon green"><RefreshCw size={17}/></span><span><b>همگام‌سازی</b><small>دریافت آخرین داده‌ها</small></span><ChevronLeft size={15}/></button><div className="admin-api-status"><span className="admin-live-dot"/><div><b>اتصال نشست فعال</b><small>Laravel Sanctum · API v1</small></div></div></div>
    {!catalogAccess ? <UnavailableSection title="داده‌های کاتالوگ" description="نقش فعلی شما مجوز مدیریت کاتالوگ را ندارد. بخش‌های مدیریتی فقط بر اساس نقش‌های واقعی ثبت‌شده در Laravel فعال می‌شوند."/> : <>
      {(productError || categoryError) && <div className="admin-alert error"><AlertCircle size={17}/><div><b>برخی داده‌ها دریافت نشدند</b><span>{[productError, categoryError].filter(Boolean).join(" · ")}</span></div></div>}
      <div className="admin-stats-grid">
        <MetricCard title="کل محصولات" value={loading ? "—" : fa(productTotal)} icon={Package} tone="violet" note="تعداد کل از صفحه‌بندی API"/>
        <MetricCard title="محصولات فعال در صفحه جاری" value={loading ? "—" : fa(active)} icon={Activity} tone="green" note="بر اساس ۲۰ رکورد دریافت‌شده"/>
        <MetricCard title="پیش‌نویس‌های صفحه جاری" value={loading ? "—" : fa(drafts)} icon={Archive} tone="amber" note="بر اساس ۲۰ رکورد دریافت‌شده"/>
        <MetricCard title="دسته‌بندی‌ها" value={loading ? "—" : fa(categoryCount)} icon={FolderTree} tone="blue" note="شامل زیرشاخه‌های API"/>
      </div>
      <div className="admin-dashboard-grid">
        <section className="admin-card admin-live-card"><div className="admin-card-heading"><div><h3>وضعیت کاتالوگ</h3><p>خلاصه داده‌های واقعی دریافت‌شده از API</p></div><Database size={20}/></div><div className="admin-catalog-summary"><div><span>محصولات ویژه در صفحه جاری</span><b>{loading ? "—" : fa(featured)}</b></div><div><span>دسته‌بندی‌های فعال</span><b>{loading ? "—" : fa(flatten(categories).filter(row => row.item.is_active).length)}</b></div><div><span>وضعیت همگام‌سازی</span><b className="admin-status-ok">{loading ? "در حال دریافت" : "آخرین پاسخ API"}</b></div></div><div className="admin-module-note"><ShieldCheck size={16}/> آمار فروش، سفارش، موجودی انبار و مشتریان در این داشبورد نمایش داده نمی‌شود؛ API متناظر در بک‌اند فعلی وجود ندارد.</div></section>
        <section className="admin-card"><div className="admin-card-heading"><div><h3>ماژول‌های متصل</h3><p>قابلیت‌های پشتیبانی‌شده در بک‌اند فعلی</p></div><Gauge size={20}/></div><div className="admin-module-list"><div><span className="admin-module-dot success"/><b>احراز هویت و نشست مدیر</b><small>Sanctum</small></div><div><span className="admin-module-dot success"/><b>مدیریت محصولات</b><small>CRUD + pagination</small></div><div><span className="admin-module-dot success"/><b>دسته‌بندی‌ها</b><small>CRUD + tree</small></div><div><span className="admin-module-dot success"/><b>تنظیمات پنل</b><small>شخصی / سراسری</small></div><div><span className="admin-module-dot muted"/><b>سفارش، پرداخت و انبار</b><small>API تعریف نشده</small></div></div></section>
      </div>
      <section className="admin-card admin-products-card"><div className="admin-card-heading"><div><h3>آخرین محصولات دریافتی</h3><p>نمایش داده‌های واقعی صفحه اول پاسخ محصولات</p></div><button className="admin-text-link" onClick={onProducts}>مدیریت همه محصولات <ChevronLeft size={14}/></button></div><ProductsTable rows={products.slice(0, 5)} onEdit={() => onProducts()} onArchive={() => onProducts()}/></section>
    </>}
  </>;
}

function MetricCard({ title, value, icon: Icon, tone, note }: { title: string; value: string; icon: typeof Package; tone: string; note: string }) {
  return <article className="admin-stat-card"><div className="admin-stat-top"><span className={`admin-stat-icon ${tone}`}><Icon size={19}/></span><span className="admin-stat-source">API</span></div><div className="admin-stat-title">{title}</div><div className="admin-stat-value">{value}</div><div className="admin-stat-foot"><span>{note}</span></div></article>;
}

function ProductsSection({ products, categories, total, page, lastPage, loading, error, query, onPage, onEdit, onArchive, onRefresh }: { products: ProductRecord[]; categories: CategoryRecord[]; total: number; page: number; lastPage: number; loading: boolean; error: string; query: string; onPage: (page: number) => void; onEdit: (product: ProductRecord) => void; onArchive: (product: ProductRecord) => void; onRefresh: () => void }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const filtered = statusFilter === "all" ? products : products.filter(product => product.status === statusFilter);
  return <section className="admin-card admin-products-card"><div className="admin-card-heading"><div><h3>کاتالوگ محصولات</h3><p>جستجو و صفحه‌بندی از طریق API Laravel انجام می‌شود.</p></div><button className="admin-icon-button" onClick={onRefresh} aria-label="تازه‌سازی"><RefreshCw size={17}/></button></div>
    <div className="admin-module-toolbar"><div className="admin-search"><Search size={17}/><span>{query || "بدون فیلتر جستجو"}</span><span className="admin-search-hint">سروری</span></div><select value={statusFilter} onChange={event => setStatusFilter(event.target.value)} aria-label="فیلتر وضعیت"><option value="all">همه وضعیت‌ها</option><option value="active">فعال</option><option value="draft">پیش‌نویس</option><option value="archived">بایگانی‌شده</option></select></div>
    {error && <div className="admin-alert error"><AlertCircle size={17}/>{error}</div>}
    {loading ? <LoadingState/> : filtered.length === 0 ? <EmptyState title="محصولی یافت نشد" description="عبارت جستجو یا فیلتر وضعیت را تغییر دهید."/> : <ProductsTable rows={filtered} categories={categories} onEdit={onEdit} onArchive={onArchive}/>}
    <div className="admin-pagination"><span>نمایش {fa(products.length)} از {fa(total)} محصول · صفحه {fa(page)} از {fa(lastPage)}</span><div><button className="admin-btn secondary" disabled={page <= 1 || loading} onClick={() => onPage(page - 1)}><ChevronRight size={15}/> قبلی</button><button className="admin-btn secondary" disabled={page >= lastPage || loading} onClick={() => onPage(page + 1)}>بعدی <ChevronLeft size={15}/></button></div></div>
  </section>;
}

function ProductsTable({ rows, categories = [], onEdit, onArchive }: { rows: ProductRecord[]; categories?: CategoryRecord[]; onEdit?: (product: ProductRecord) => void; onArchive?: (product: ProductRecord) => void }) {
  const categoryName = (product: ProductRecord) => product.category?.name || categories.find(category => category.id === product.category_id)?.name || `شناسه ${fa(product.category_id)}`;
  return <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>محصول</th><th>SKU</th><th>دسته‌بندی</th><th>قیمت</th><th>وضعیت</th>{(onEdit || onArchive) && <th>عملیات</th>}</tr></thead><tbody>{rows.map(product => <tr key={product.id}><td><div className="admin-product-cell"><div className="admin-product-thumb"><Package size={19}/></div><div><b>{product.name}</b><small>{product.model || product.slug}</small></div></div></td><td dir="ltr" className="admin-muted">{product.sku}</td><td>{categoryName(product)}</td><td className="admin-price">{toman(product.price_toman)}</td><td><span className={`admin-pill ${statusTone(product.status)}`}>{statusLabel(product.status)}</span></td>{(onEdit || onArchive) && <td><div className="admin-row-actions">{onEdit && <button className="admin-icon-button" onClick={() => onEdit(product)} aria-label={`ویرایش ${product.name}`}><Pencil size={16}/></button>}{onArchive && product.status !== "archived" && <button className="admin-icon-button danger" onClick={() => onArchive(product)} aria-label={`بایگانی ${product.name}`}><Archive size={16}/></button>}</div></td>}</tr>)}</tbody></table></div>;
}

function CategoriesSection({ flat, loading, error, query, onQuery, onEdit, onDelete, onRefresh }: { flat: Array<{ item: CategoryRecord; depth: number }>; loading: boolean; error: string; query: string; onQuery: (query: string) => void; onEdit: (category: CategoryRecord) => void; onDelete: (category: CategoryRecord) => void; onRefresh: () => void }) {
  const matches = flat.filter(({ item }) => `${item.name} ${item.slug}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const visible = query ? matches : flat;
  return <section className="admin-card admin-category-manager"><div className="admin-card-heading"><div><h3>ساختار دسته‌بندی فروشگاه</h3><p>درخت دسته‌ها مستقیماً از رابطه children در API دریافت می‌شود.</p></div><span className="admin-pill info">{fa(flat.length)} دسته</span></div><div className="admin-category-toolbar"><label className="admin-search"><Search size={17}/><input value={query} onChange={event => onQuery(event.target.value)} placeholder="جستجوی نام یا شناسه دسته"/></label><button className="admin-btn secondary" onClick={onRefresh}><RefreshCw size={15}/> تازه‌سازی</button></div>
    {error && <div className="admin-alert error"><AlertCircle size={17}/>{error}</div>}
    {loading ? <LoadingState/> : visible.length === 0 ? <EmptyState title="دسته‌ای یافت نشد" description="عبارت جستجو را تغییر دهید."/> : <div className="admin-category-tree">{visible.map(({ item, depth }) => <div className="admin-category-row" key={item.id} style={{ paddingRight: 12 + Math.min(depth, 5) * 23 }}><span className="admin-tree-leaf"/><FolderTree size={17}/><div className="admin-category-name"><b>{item.name}</b><small>/{item.slug} · ترتیب {fa(item.position)}</small></div><span className={`admin-pill ${item.is_active ? "success" : "danger"}`}>{item.is_active ? "فعال" : "غیرفعال"}</span><span className={`admin-pill ${item.show_in_menu ? "info" : "neutral"}`}>{item.show_in_menu ? "در منو" : "مخفی"}</span><button className="admin-icon-button" onClick={() => onEdit(item)} aria-label={`ویرایش ${item.name}`}><Pencil size={16}/></button><button className="admin-icon-button danger" onClick={() => onDelete(item)} aria-label={`حذف ${item.name}`}><X size={16}/></button></div>)}</div>}
    <div className="admin-module-note"><ShieldCheck size={16}/> حذف دسته‌ای که محصول یا زیردسته دارد توسط سرور رد می‌شود. هیچ تغییر دسته‌بندی در مرورگر به‌صورت محلی ذخیره نمی‌شود.</div>
  </section>;
}

function SettingsSection({ preferences, globalPreferences, scope, loading, saving, error, onScope, onChange, onSave }: { preferences: Preferences; globalPreferences: Preferences; scope: "personal" | "global"; loading: boolean; saving: boolean; error: string; onScope: (scope: "personal" | "global") => void; onChange: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void; onSave: () => void }) {
  const current = scope === "personal" ? preferences : globalPreferences;
  return <section className="admin-card admin-settings-page"><div className="admin-card-heading"><div><h3>مرکز شخصی‌سازی پنل</h3><p>تنظیمات شخصی و پیش‌فرض سراسری با API تنظیمات Laravel ذخیره می‌شوند.</p></div><SlidersHorizontal size={22}/></div>
    <div className="admin-scope-tabs"><button className={scope === "personal" ? "active" : ""} onClick={() => onScope("personal")}>تنظیمات شخصی مدیر</button><button className={scope === "global" ? "active" : ""} onClick={() => onScope("global")}>پیش‌فرض سراسری</button></div>
    {error && <div className="admin-alert error"><AlertCircle size={17}/>{error}</div>}{loading ? <LoadingState/> : <>
      <div className="admin-preference-grid">
        <label>پوسته پنل<select value={current.theme} onChange={event => onChange("theme", event.target.value as Preferences["theme"])}><option value="dark">تیره</option><option value="light">روشن</option><option value="system">هماهنگ با سیستم</option></select></label>
        <label>اندازه نوشته<select value={current.font_scale} onChange={event => onChange("font_scale", event.target.value as Preferences["font_scale"])}><option value="normal">استاندارد</option><option value="large">بزرگ</option><option value="largest">خیلی بزرگ</option></select></label>
        <label>تراکم رابط<select value={current.density} onChange={event => onChange("density", event.target.value as Preferences["density"])}><option value="comfortable">راحت</option><option value="compact">فشرده</option></select></label>
        <label>نوار کناری<select value={current.sidebar} onChange={event => onChange("sidebar", event.target.value as Preferences["sidebar"])}><option value="expanded">باز</option><option value="collapsed">جمع‌شده</option></select></label>
        <label>رنگ تأکیدی<input type="color" value={current.accent} onChange={event => onChange("accent", event.target.value)}/></label>
      </div>
      <div className="admin-widget-prefs"><b>اجزای نمای کلی</b><label><input type="checkbox" checked={current.widgets.includes("catalog")} onChange={event => onChange("widgets", event.target.checked ? [...current.widgets, "catalog"] : current.widgets.filter(item => item !== "catalog"))}/> خلاصه کاتالوگ</label><label><input type="checkbox" checked={current.widgets.includes("categories")} onChange={event => onChange("widgets", event.target.checked ? [...current.widgets, "categories"] : current.widgets.filter(item => item !== "categories"))}/> دسته‌بندی‌ها</label></div>
      <div className="admin-customize-actions"><span>تنظیمات از سرور خوانده می‌شوند؛ هیچ مقدار سراسری در LocalStorage ذخیره نمی‌شود.</span><button className="admin-btn primary" disabled={saving} onClick={onSave}>{saving ? <LoaderCircle className="spin" size={16}/> : <Check size={16}/>} ذخیره در سرور</button></div>
    </>}
  </section>;
}

function ProductEditor({ product, categories, onClose, onSave }: { product: ProductRecord | null; categories: CategoryRecord[]; onClose: () => void; onSave: (data: Partial<ProductRecord>) => Promise<void> }) {
  const [form, setForm] = useState({ category_id: String(product?.category_id ?? ""), brand_id: String(product?.brand_id ?? ""), name: product?.name ?? "", slug: product?.slug ?? "", sku: product?.sku ?? "", model: product?.model ?? "", short_description: product?.short_description ?? "", description: product?.description ?? "", price_toman: String(product?.price_toman ?? ""), compare_at_price_toman: String(product?.compare_at_price_toman ?? ""), status: product?.status ?? "draft", is_featured: product?.is_featured ?? false });
  const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm(old => ({ ...old, [key]: value }));
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    if (!Number.isInteger(Number(form.category_id)) || Number(form.category_id) <= 0) { setError("انتخاب دسته‌بندی معتبر الزامی است."); return; }
    if (!/^\d+$/.test(form.price_toman) || Number(form.price_toman) < 0) { setError("قیمت باید عدد صحیح نامنفی باشد."); return; }
    if (form.compare_at_price_toman && (!/^\d+$/.test(form.compare_at_price_toman) || Number(form.compare_at_price_toman) < 0)) { setError("قیمت قبل از تخفیف باید عدد صحیح نامنفی باشد."); return; }
    setBusy(true);
    try { await onSave({ category_id: Number(form.category_id), brand_id: form.brand_id ? Number(form.brand_id) : null, name: form.name.trim(), slug: form.slug.trim(), sku: form.sku.trim(), model: form.model.trim() || null, short_description: form.short_description.trim() || null, description: form.description.trim() || null, price_toman: Number(form.price_toman), compare_at_price_toman: form.compare_at_price_toman ? Number(form.compare_at_price_toman) : null, status: form.status as ProductRecord["status"], is_featured: form.is_featured }); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "ذخیره محصول ناموفق بود."); }
    finally { setBusy(false); }
  };
  return <Modal title={product ? "ویرایش محصول" : "ثبت محصول جدید"} onClose={onClose}><form onSubmit={submit} className="admin-form-grid">
    <label>نام محصول<input className={inputClass} required maxLength={220} value={form.name} onChange={event => set("name", event.target.value)}/></label>
    <label>شناسه URL (Slug)<input className={inputClass} required maxLength={240} pattern="[A-Za-z0-9_-]+" dir="ltr" value={form.slug} onChange={event => set("slug", event.target.value)}/></label>
    <label>کد کالا (SKU)<input className={inputClass} required maxLength={100} dir="ltr" value={form.sku} onChange={event => set("sku", event.target.value)}/></label>
    <label>مدل<input className={inputClass} maxLength={180} value={form.model} onChange={event => set("model", event.target.value)}/></label>
    <label>دسته‌بندی<select className={inputClass} required value={form.category_id} onChange={event => set("category_id", event.target.value)}><option value="">انتخاب دسته‌بندی</option>{flatten(categories).map(({ item, depth }) => <option key={item.id} value={item.id}>{"　".repeat(depth)}{item.name}</option>)}</select></label>
    <label>شناسه برند (اختیاری)<input className={inputClass} type="number" min="1" value={form.brand_id} onChange={event => set("brand_id", event.target.value)}/><small>در بک‌اند API فهرست برندها وجود ندارد؛ شناسه باید از قبل در دیتابیس موجود باشد.</small></label>
    <label>قیمت (تومان)<input className={inputClass} required type="number" min="0" step="1" value={form.price_toman} onChange={event => set("price_toman", event.target.value)}/></label>
    <label>قیمت قبل از تخفیف<input className={inputClass} type="number" min="0" step="1" value={form.compare_at_price_toman} onChange={event => set("compare_at_price_toman", event.target.value)}/></label>
    <label>وضعیت<select className={inputClass} value={form.status} onChange={event => set("status", event.target.value)}><option value="draft">پیش‌نویس</option><option value="active">فعال</option><option value="archived">بایگانی‌شده</option></select></label>
    <label className="admin-form-check"><input type="checkbox" checked={form.is_featured} onChange={event => set("is_featured", event.target.checked)}/> محصول ویژه</label>
    <label className="wide">توضیح کوتاه<textarea className={inputClass} maxLength={1000} rows={3} value={form.short_description} onChange={event => set("short_description", event.target.value)}/></label>
    <label className="wide">توضیحات کامل<textarea className={inputClass} rows={5} value={form.description} onChange={event => set("description", event.target.value)}/></label>
    {error && <div className="admin-inline-error wide"><AlertCircle size={16}/>{error}</div>}
    <div className="admin-modal-actions wide"><button type="button" className="admin-btn secondary" onClick={onClose}>انصراف</button><button className="admin-btn primary" disabled={busy}>{busy ? <LoaderCircle className="spin" size={16}/> : <Check size={16}/>} ذخیره محصول</button></div>
  </form></Modal>;
}

function CategoryEditor({ category, categories, onClose, onSave }: { category: CategoryRecord | null; categories: CategoryRecord[]; onClose: () => void; onSave: (data: Partial<CategoryRecord>) => Promise<void> }) {
  const blockedParents = category ? new Set(getDescendantIds(category)) : new Set<number>();
  const [form, setForm] = useState({ name: category?.name ?? "", slug: category?.slug ?? "", parent_id: String(category?.parent_id ?? ""), description: category?.description ?? "", image_path: category?.image_path ?? "", icon: category?.icon ?? "", position: String(category?.position ?? 0), is_active: category?.is_active ?? true, show_in_menu: category?.show_in_menu ?? true, meta_title: category?.meta_title ?? "", meta_description: category?.meta_description ?? "" });
  const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm(old => ({ ...old, [key]: value }));
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    if (!/^[A-Za-z0-9_-]+$/.test(form.slug.trim())) { setError("شناسه دسته باید انگلیسی و شامل حروف، عدد، خط تیره یا زیرخط باشد."); return; }
    setBusy(true);
    try { await onSave({ name: form.name.trim(), slug: form.slug.trim(), parent_id: form.parent_id ? Number(form.parent_id) : null, description: form.description.trim() || null, image_path: form.image_path.trim() || null, icon: form.icon.trim() || null, position: Number(form.position), is_active: form.is_active, show_in_menu: form.show_in_menu, meta_title: form.meta_title.trim() || null, meta_description: form.meta_description.trim() || null }); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "ذخیره دسته‌بندی ناموفق بود."); }
    finally { setBusy(false); }
  };
  return <Modal title={category ? "ویرایش دسته‌بندی" : "ایجاد دسته‌بندی"} onClose={onClose}><form onSubmit={submit} className="admin-form-grid">
    <label>نام دسته‌بندی<input className={inputClass} required maxLength={160} value={form.name} onChange={event => set("name", event.target.value)}/></label>
    <label>شناسه URL (Slug)<input className={inputClass} required maxLength={180} pattern="[A-Za-z0-9_-]+" dir="ltr" value={form.slug} onChange={event => set("slug", event.target.value)}/></label>
    <label>دسته والد<select className={inputClass} value={form.parent_id} onChange={event => set("parent_id", event.target.value)}><option value="">دسته اصلی</option>{flatten(categories).filter(({ item }) => !blockedParents.has(item.id)).map(({ item, depth }) => <option key={item.id} value={item.id}>{"　".repeat(depth)}{item.name}</option>)}</select></label>
    <label>ترتیب نمایش<input className={inputClass} type="number" min="0" max="100000" value={form.position} onChange={event => set("position", event.target.value)}/></label>
    <label>مسیر تصویر<input className={inputClass} maxLength={500} dir="ltr" value={form.image_path} onChange={event => set("image_path", event.target.value)}/></label>
    <label>آیکون<input className={inputClass} maxLength={80} value={form.icon} onChange={event => set("icon", event.target.value)}/></label>
    <label className="wide">توضیحات<textarea className={inputClass} rows={3} maxLength={5000} value={form.description} onChange={event => set("description", event.target.value)}/></label>
    <label>عنوان سئو<input className={inputClass} maxLength={180} value={form.meta_title} onChange={event => set("meta_title", event.target.value)}/></label>
    <label>توضیحات سئو<input className={inputClass} maxLength={320} value={form.meta_description} onChange={event => set("meta_description", event.target.value)}/></label>
    <label className="admin-form-check"><input type="checkbox" checked={form.is_active} onChange={event => set("is_active", event.target.checked)}/> فعال</label>
    <label className="admin-form-check"><input type="checkbox" checked={form.show_in_menu} onChange={event => set("show_in_menu", event.target.checked)}/> نمایش در منو</label>
    {error && <div className="admin-inline-error wide"><AlertCircle size={16}/>{error}</div>}
    <div className="admin-modal-actions wide"><button type="button" className="admin-btn secondary" onClick={onClose}>انصراف</button><button className="admin-btn primary" disabled={busy}>{busy ? <LoaderCircle className="spin" size={16}/> : <Check size={16}/>} ذخیره دسته‌بندی</button></div>
  </form></Modal>;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [onClose]);
  return <div className="admin-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><section className="admin-modal" role="dialog" aria-modal="true" aria-label={title}><div className="admin-modal-head"><div><b>{title}</b><small>تغییرات پس از تأیید به API ارسال می‌شوند.</small></div><button className="admin-icon-button" onClick={onClose} aria-label="بستن"><X size={19}/></button></div>{children}</section></div>;
}

function LoadingState() { return <div className="admin-state"><LoaderCircle className="spin" size={24}/><b>در حال دریافت اطلاعات از سرور…</b></div>; }
function EmptyState({ title, description }: { title: string; description: string }) { return <div className="admin-state"><Package size={25}/><b>{title}</b><span>{description}</span></div>; }
function NoAccess() { return <div className="admin-card admin-module-placeholder"><div className="admin-module-icon"><ShieldCheck size={27}/></div><h2>مجوز مشاهده این بخش وجود ندارد</h2><p>دسترسی به این بخش با مجوزهای واقعی Laravel کنترل می‌شود. نقش فعلی اجازه استفاده از API مربوط را ندارد.</p></div>; }
function UnavailableSection({ title, description }: { title: string; description: string }) { return <div className="admin-card admin-module-placeholder"><div className="admin-module-icon"><LockKeyhole size={27}/></div><h2>{title}</h2><p>{description}</p><div className="admin-module-note"><CircleHelp size={16}/> برای فعال‌سازی این بخش باید API متناظر در بک‌اند موجود باشد؛ فرانت‌اند به‌تنهایی نمی‌تواند عملیات واقعی انجام دهد.</div></div>; }
function applyPreferences(prefs: Preferences) {
  const root = document.documentElement;
  root.dataset.pcfAdminTheme = prefs.theme;
  root.dataset.pcfAdminFont = prefs.font_scale;
  root.dataset.pcfAdminDensity = prefs.density;
  root.dataset.pcfAdminSidebar = prefs.sidebar;
  root.style.setProperty("--pcf-admin-accent", prefs.accent);
}
