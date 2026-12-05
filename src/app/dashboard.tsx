"use client";

import { useMemo, useState } from "react";
import { signOut } from "@/app/actions/auth";
import {
  Activity,
  Bell,
  Boxes,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  LayoutDashboard,
  Menu,
  PackagePlus,
  Search,
  Settings,
  ShoppingCart,
  Truck,
  UserRound,
  Users,
  X,
} from "lucide-react";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Inventory", icon: Boxes, count: "248" },
  { label: "Prescriptions", icon: ClipboardList, count: "18" },
  { label: "Sales", icon: ShoppingCart },
  { label: "Customers", icon: Users },
  { label: "Suppliers", icon: Truck },
  { label: "Reports", icon: Activity },
];

const medicines = [
  { name: "Amoxicillin", dose: "500 mg", sku: "AMX-500", stock: 184, status: "Healthy", category: "Antibiotic" },
  { name: "Metformin", dose: "850 mg", sku: "MET-850", stock: 42, status: "Low", category: "Diabetes" },
  { name: "Atorvastatin", dose: "20 mg", sku: "ATV-20", stock: 96, status: "Healthy", category: "Cardiology" },
  { name: "Cetirizine", dose: "10 mg", sku: "CET-10", stock: 8, status: "Critical", category: "Allergy" },
  { name: "Omeprazole", dose: "20 mg", sku: "OMP-20", stock: 67, status: "Healthy", category: "Digestive" },
];

const prescriptions = [
  { id: "RX-1048", patient: "Maria Santos", medicine: "Amoxicillin 500mg", time: "9:42 AM", status: "Ready" },
  { id: "RX-1047", patient: "Robert Chen", medicine: "Metformin 850mg", time: "9:18 AM", status: "Filling" },
  { id: "RX-1046", patient: "Nora Bennett", medicine: "Atorvastatin 20mg", time: "8:55 AM", status: "Review" },
];

export default function Dashboard({ fullName }: { fullName: string }) {
  const [activeNav, setActiveNav] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const initials = fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const filteredMedicines = useMemo(
    () => medicines.filter((item) =>
      `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <>
      {/* THESIS: A high-accuracy pharmacy workbench with urgent stock and prescriptions first.
          OWN-WORLD: Ivory work surfaces, deep ink typography, emerald operations, and sharp data rails.
          STORY: Staff immediately see exceptions, daily work, and revenue without leaving a calm workspace.
          FIRST-VIEWPORT: Compact rail, contextual header, status strip, stock table, and prescription queue.
          FORM: Restraint-led operating system in the daily workbench staging, seed ac846a7b. */}
      <div className="app-shell">
        <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
          <div className="brand">
            <div className="brand-mark" aria-hidden="true"><span /><span /></div>
            <span>MediCore</span>
            <button className="icon-button sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={18} /></button>
          </div>
          <nav aria-label="Main navigation">
            <p className="nav-label">Workspace</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.label} className={`nav-item ${activeNav === item.label ? "active" : ""}`}
                  onClick={() => { setActiveNav(item.label); setMenuOpen(false); }}>
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  {item.count && <small>{item.count}</small>}
                </button>
              );
            })}
          </nav>
          <button className="nav-item settings"><Settings size={18} strokeWidth={1.8} /><span>Settings</span></button>
        </aside>

        {menuOpen && <button className="backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}

        <main className="main">
          <header className="topbar">
            <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div>
              <p className="today">Friday, December 4</p>
              <h1>{activeNav}</h1>
            </div>
            <div className="top-actions">
              <label className="search">
                <Search size={17} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search medicines" aria-label="Search medicines" />
                <kbd>⌘ K</kbd>
              </label>
              <button className="icon-button notification" aria-label="Notifications"><Bell size={19} /><span /></button>
              <form action={signOut} className="profile-form">
                <button className="profile" type="submit" aria-label="Sign out">
                  <span className="avatar">{initials}</span>
                  <span className="profile-copy"><strong>{fullName}</strong><small>Sign out</small></span>
                  <ChevronDown size={15} />
                </button>
              </form>
            </div>
          </header>

          <div className="content">
            <section className="status-strip" aria-label="Today's pharmacy status">
              <div className="status-primary">
                <div><p>Prescriptions ready</p><strong>18</strong></div>
                <div className="mini-stack" aria-hidden="true"><span>12</span><span>4</span><span>2</span></div>
              </div>
              <div className="status-metric"><p>Low stock</p><strong>7</strong><small>needs attention</small></div>
              <div className="status-metric"><p>Expiring soon</p><strong>5</strong><small>within 30 days</small></div>
              <div className="status-metric revenue"><p>Today&apos;s sales</p><strong>₱3,284</strong><small><span>↑ 8.2%</span> from yesterday</small></div>
            </section>

            <section className="work-grid">
              <div className="inventory-panel">
                <div className="panel-heading">
                  <div><p className="section-kicker">Stock overview</p><h2>Inventory</h2></div>
                  <button className="primary-button" onClick={() => setModalOpen(true)}><PackagePlus size={17} />Add medicine</button>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Medicine</th><th>SKU</th><th>Category</th><th>Stock</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody>
                      {filteredMedicines.map((medicine) => (
                        <tr key={medicine.sku}>
                          <td><div className="medicine-name"><span className="medicine-icon">{medicine.name.slice(0, 2)}</span><div><strong>{medicine.name}</strong><small>{medicine.dose}</small></div></div></td>
                          <td className="mono">{medicine.sku}</td>
                          <td>{medicine.category}</td>
                          <td><strong>{medicine.stock}</strong> units</td>
                          <td><span className={`badge ${medicine.status.toLowerCase()}`}><i />{medicine.status}</span></td>
                          <td><button className="row-action" aria-label={`Open ${medicine.name}`}><ChevronRight size={17} /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredMedicines.length === 0 && <div className="empty-state">No medicines match &quot;{query}&quot;.</div>}
                </div>
                <button className="text-button">View all inventory <ChevronRight size={15} /></button>
              </div>

              <aside className="prescription-panel">
                <div className="panel-heading compact">
                  <div><p className="section-kicker">Today&apos;s queue</p><h2>Prescriptions</h2></div>
                  <button className="icon-button" aria-label="Prescription options"><ChevronDown size={17} /></button>
                </div>
                <div className="prescription-list">
                  {prescriptions.map((prescription) => (
                    <button className="prescription-row" key={prescription.id}>
                      <span className="rx-mark"><ClipboardList size={16} /></span>
                      <span className="rx-copy"><strong>{prescription.patient}</strong><small>{prescription.id} · {prescription.medicine}</small></span>
                      <span className="rx-meta"><small>{prescription.time}</small><em className={prescription.status.toLowerCase()}>{prescription.status}</em></span>
                    </button>
                  ))}
                </div>
                <button className="text-button">Open prescription queue <ChevronRight size={15} /></button>
              </aside>
            </section>

            <section className="quick-actions" aria-label="Quick actions">
              <button onClick={() => setModalOpen(true)}><span className="action-icon"><PackagePlus size={19} /></span><span><strong>Receive stock</strong><small>Update inventory</small></span><ChevronRight size={16} /></button>
              <button><span className="action-icon"><CircleDollarSign size={19} /></span><span><strong>New sale</strong><small>Open the register</small></span><ChevronRight size={16} /></button>
              <button><span className="action-icon"><UserRound size={19} /></span><span><strong>Add customer</strong><small>Create a profile</small></span><ChevronRight size={16} /></button>
            </section>
          </div>
        </main>
      </div>

      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setModalOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="add-medicine-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-heading"><div><p className="section-kicker">Inventory</p><h2 id="add-medicine-title">Add medicine</h2></div><button className="icon-button" onClick={() => setModalOpen(false)} aria-label="Close"><X size={18} /></button></div>
            <form onSubmit={(event) => { event.preventDefault(); setModalOpen(false); }}>
              <label>Medicine name<input required placeholder="e.g. Paracetamol" /></label>
              <div className="form-grid"><label>Strength<input required placeholder="500 mg" /></label><label>Quantity<input required type="number" min="1" placeholder="100" /></label></div>
              <label>Category<select defaultValue=""><option value="" disabled>Select category</option><option>Antibiotic</option><option>Cardiology</option><option>Digestive</option><option>Respiratory</option></select></label>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="primary-button">Add to inventory</button></div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
