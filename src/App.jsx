
import { useEffect, useState } from "react";
import "./index.css";
import StatCards from "./components/StatCards";

const initialApplications = [
  {
    id: 1,
    company: "BTB Tech",
    position: "Backend Developer Intern",
    date: "2026-11-25",
    type: "Remote",
    status: "Beklemede",

    applicationUrl: "https://example.com",
    notes: "Dönüş bekleniyor.",
  },
  {
    id: 2,
    company: "Tech Company",
    position: "Software Intern",
    date: "2026-11-27",
    type: "Hybrid",
    status: "Değerlendiriliyor",

    applicationUrl: "",
    notes: "",
  },
];

 function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("applications");
    return saved ? JSON.parse(saved) : initialApplications;
  });
  
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tümü");
  const [sortOrder, setSortOrder] = useState("yeni");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    company: "",
    position: "",
    date: "",
    type: "Remote",
    status: "Beklemede",
   applicationUrl: "",
   notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (app) => {
    setEditingId(app.id);
    setForm({
      company: app.company,
      position: app.position,
      date: app.date,
      type: app.type,
      status: app.status,
     applicationUrl: app.applicationUrl || "",
     notes: app.notes || "",
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === editingId ? { ...form, id: editingId } : app
        )
      );
    } else {
      setApplications((prev) => [
        { ...form, id: Date.now() },
        ...prev,
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const deleteApplication = (id) => {
    if (window.confirm("Bu başvuruyu silmek istiyor musun?")) {
      setApplications((prev) => prev.filter((app) => app.id !== id));
    }
  };

  const filteredApplications = applications.filter((app) => {
  const matchesSearch =
    app.company.toLowerCase().includes(search.toLowerCase()) ||
    app.position.toLowerCase().includes(search.toLowerCase());

  const matchesFilter =
    filter === "Tümü" || app.status === filter;

  return matchesSearch && matchesFilter;
});

const sortedApplications = [...filteredApplications].sort((a, b) =>
  sortOrder === "yeni"
    ? b.date.localeCompare(a.date)
    : a.date.localeCompare(b.date)
);

  const pending = applications.filter(
    (app) => app.status === "Beklemede"
  ).length;

  const accepted = applications.filter(
    (app) => app.status === "Olumlu"
  ).length;

  const rejected = applications.filter(
  (app) => app.status === "Reddedildi"
).length;

const reviewing = applications.filter(
  (app) => app.status === "Değerlendiriliyor"
).length;

const workModes = [
  {
    name: "Remote",
    count: applications.filter(app => app.type === "Remote").length,
    color: "#243B53"
  },
  {
    name: "Hybrid",
    count: applications.filter(app => app.type === "Hybrid").length,
    color: "#38A3A5"
  },
  {
    name: "Ofis",
    count: applications.filter(app => app.type === "Ofis").length,
    color: "#8AA0B5"
  }
];
const statusStats = [
  { name: "Beklemede", count: pending, color: "#243B53" },
  { name: "Değerlendiriliyor", count: reviewing, color: "#8AA0B5" },
  { name: "Olumlu", count: accepted, color: "#38A3A5" },
  { name: "Reddedildi", count: rejected, color: "#C66B70" }
];

const successRate =
  applications.length > 0
    ? Math.round((accepted / applications.length) * 100)
    : 0;


  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>Apply<span>Track</span></span>
        </div>

        <div className="menu-label">MENÜ</div>

        <nav>
  <button
    className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
    onClick={() => {
      setActivePage("dashboard");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
  >
    <span>▦</span> Dashboard
  </button>

  <button
    className={`nav-item ${activePage === "applications" ? "active" : ""}`}
    onClick={() => {
      setActivePage("applications");
      document.getElementById("applications")?.scrollIntoView({
        behavior: "smooth"
      });
    }}
  >
    <span>▤</span> Başvurularım
  </button>
</nav>
        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Kullanıcı</strong>
              <small>Öğrenci</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
          <header className="topbar" id="dashboard">
          <div>
            <p className="breadcrumb">Sayfalar / Dashboard</p>
            <h1>Dashboard</h1>
          </div>
          <button className="add-button" onClick={openAddModal}>
            + Yeni Başvuru
          </button>
        </header>
       <section className="welcome">
         <div>
    <span className="welcome-tag">KARİYER TAKİBİ / GENEL BAKIŞ</span>
    <h2>Başvuru yönetim paneli</h2>
    <p>
      İş ve staj başvurularını tek bir yerden takip et,
      sürecini kontrol altında tut.
    </p>
  </div>
</section>

       <StatCards
  total={applications.length}
  pending={pending}
  accepted={accepted}
  rejected={rejected}
/>
         

         <section className="charts-grid">

  <div className="chart-card">
    <div className="chart-heading">
      <div>
        <h2>Başvuru Durumları</h2>
        <p>Başvurularının durum dağılımı</p>
      </div>
      <span className="chart-icon">◉</span>
    </div>

    <div className="status-chart">
      <div
        className="donut-chart"
        style={{
          background: `conic-gradient(
            #e6a23c 0% ${applications.length ? pending / applications.length * 100 : 0}%,
            #6979d8 ${applications.length ? pending / applications.length * 100 : 0}% ${applications.length ? (pending + reviewing) / applications.length * 100 : 0}%,
            #38a879 ${applications.length ? (pending + reviewing) / applications.length * 100 : 0}% ${applications.length ? (pending + reviewing + accepted) / applications.length * 100 : 0}%,
            #e36d6d ${applications.length ? (pending + reviewing + accepted) / applications.length * 100 : 0}% 100%
          )`
        }}
      >
        <div className="donut-inner">
          <strong>{applications.length}</strong>
          <span>Başvuru</span>
        </div>
      </div>

      <div className="chart-legend">
        {statusStats.map((item) => (
          <div className="legend-item" key={item.name}>
            <span
              className="legend-dot"
              style={{ background: item.color }}
            />
            <span>{item.name}</span>
            <strong>{item.count}</strong>
          </div>
        ))}
      </div>
    </div>
  </div>

  <div className="chart-card">
    <div className="chart-heading">
      <div>
        <h2>Çalışma Modelleri</h2>
        <p>Başvuruların çalışma şekline göre</p>
      </div>
      <span className="chart-icon">▥</span>
    </div>

    <div className="work-chart">
      {workModes.map((item) => (
        <div className="work-item" key={item.name}>
          <div className="work-label">
            <span>{item.name}</span>
            <strong>{item.count}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${applications.length ? (item.count / applications.length) * 100 : 0}%`,
                background: item.color
              }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>

</section>

        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <h2>Başvurularım</h2>
              <p>Başvurularını görüntüle ve yönet.</p>
            </div>
            <span className="application-count">
              {filteredApplications.length} kayıt
            </span>
          </div>

          <div className="toolbar">
            <input
              type="text"
              placeholder="Şirket veya pozisyon ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="Tümü">Tüm Durumlar</option>
              <option value="Beklemede">Beklemede</option>
              <option value="Değerlendiriliyor">Değerlendiriliyor</option>
              <option value="Olumlu">Olumlu</option>
              <option value="Reddedildi">Reddedildi</option>
            </select>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="yeni">En yeni</option>
             <option value="eski">En eski</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ŞİRKET</th>
                  <th>POZİSYON</th>
                  <th>BAŞVURU TARİHİ</th>
                  <th>ÇALIŞMA MODELİ</th>
                  <th>DURUM</th>
                  <th>İŞLEMLER</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((app) => (
                  <tr key={app.id}>
                  <td>
           <strong>{app.company}</strong>

             {app.applicationUrl && (
           <a
           className="job-link"
             href={app.applicationUrl}
             target="_blank"
             rel="noreferrer"
    >
            İlana git ↗
          </a>
                        )}

  {app.notes && <small className="job-note">{app.notes}</small>}
</td>
                    <td>{app.position}</td>
                    <td>{app.date}</td>
                    <td>{app.type}</td>
                    <td>
                      <span className={`status ${app.status === "Olumlu" ? "success" : app.status === "Reddedildi" ? "danger" : app.status === "Değerlendiriliyor" ? "info" : "pending"}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button onClick={() => openEditModal(app)}>Düzenle</button>
                        <button className="delete" onClick={() => deleteApplication(app.id)}>Sil</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredApplications.length === 0 && (
              <div className="empty-state">
                <span>📂</span>
                <h3>Başvuru bulunamadı</h3>
                <p>Yeni bir başvuru ekleyerek başlayabilirsin.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {showModal && (
        <div className="modal-overlay">
          <form className="modal" onSubmit={handleSubmit}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Başvuruyu Düzenle" : "Yeni Başvuru"}</h2>
                <p>Başvuru bilgilerini doldur.</p>
              </div>
              <button type="button" className="close-button" onClick={() => setShowModal(false)}>×</button>
            </div>

            <label>Şirket Adı</label>
            <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Örn. Google" />

            <label>Pozisyon</label>
            <input required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="Örn. Backend Developer Intern" />

            <label>Başvuru Tarihi</label>
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />

            <label>Çalışma Modeli</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>Remote</option>
              <option>Hybrid</option>
              <option>Ofis</option>
            </select>

            <label>Başvuru Durumu</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option>Beklemede</option>
              <option>Değerlendiriliyor</option>
              <option>Olumlu</option>
              <option>Reddedildi</option>
            </select>

            <label>Başvuru Bağlantısı</label>
           <input
           type="url"
           value={form.applicationUrl}
            onChange={(e) =>
           setForm({ ...form, applicationUrl: e.target.value })
           }
          placeholder="https://..."
/>

         <label>Başvuru Notları</label>
          <textarea
          value={form.notes}
         onChange={(e) =>
         setForm({ ...form, notes: e.target.value })
          }
         placeholder="Görüşme, şirket hakkında bilgiler, hatırlatmalar..."
         rows={4}
/>

            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setShowModal(false)}>Vazgeç</button>
              <button type="submit" className="save-button">Kaydet</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
