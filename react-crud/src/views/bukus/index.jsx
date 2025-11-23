// BukuIndex.jsx — FIXED & THEME MATCHED
// =====================================

import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";

export default function BukuIndex() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [bukus, setBukus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [selCat, setSelCat] = useState("Direkomendasikan");

  useEffect(() => {
    api
      .get("/bukus")
      .then((res) => {
        setBukus(res?.data?.data?.data ?? []);
      })
      .catch(() => setErr("Gagal memuat daftar buku."))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const base = ["Direkomendasikan"];
    const uniq = new Set(
      bukus
        .map((b) => {
          const k = b?.kategori;
          if (!k) return null;
          if (typeof k === "string") return k;
          return k?.nama ?? k?.name ?? null;
        })
        .filter(Boolean)
    );
    return [...base, ...uniq];
  }, [bukus]);

  const filtered = useMemo(() => {
    if (selCat === "Direkomendasikan") return bukus;
    return bukus.filter((b) => {
      const k = b?.kategori;
      const name = typeof k === "string" ? k : (k?.nama ?? k?.name ?? "");
      return name === selCat;
    });
  }, [bukus, selCat]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-end mb-3">
        <div>
          <h3 className="fw-bold text-primary mb-1">Rekomendasi Buku</h3>
          <div className="text-secondary">Temukan inspirasi bacaan terbaik</div>
        </div>

        {isAdmin && (
          <Link
            to="/bukus/create"
            className="btn btn-primary rounded-pill px-3 fw-semibold shadow-sm"
          >
            + Tambah Buku
          </Link>
        )}
      </div>

      {/* Tabs */}
      <div className="d-flex gap-2 overflow-auto pb-2 mb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`btn btn-sm rounded-pill px-3 fw-semibold shadow-sm ${
              selCat === cat ? "btn-primary" : "btn-outline-primary bg-white"
            }`}
            onClick={() => setSelCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      {loading ? (
        <SkeletonGrid />
      ) : filtered.length === 0 ? (
        <div className="text-center text-muted py-5">
          Tidak ada buku pada kategori ini.
        </div>
      ) : (
        <div className="row g-3">
          {filtered.map((b) => (
            <div
              key={b.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2-4"
            >
              <BookCard buku={b} isAdmin={isAdmin} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ========= Card Buku =========== */

function BookCard({ buku, isAdmin }) {
  const image = fixImage(buku);

  const kategori =
    typeof buku?.kategori === "string"
      ? buku.kategori
      : buku?.kategori?.nama ?? buku?.kategori?.name ?? null;

  return (
    <div className="card h-100 border-0 shadow-sm book-card rounded-4">
      <div className="position-relative">
        <div className="ratio ratio-3x4 bg-light rounded-top overflow-hidden">
          <img
            src={image}
            alt={buku.judul}
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
            onError={(e) => (e.target.src = "/fallback-book.png")}
          />
        </div>

        {kategori && (
          <span className="badge bg-primary position-absolute top-0 start-0 m-2 rounded-pill shadow">
            {kategori}
          </span>
        )}
      </div>

      <div className="card-body p-3">
        <h6 className="card-title mb-1 fw-semibold line-clamp-1">
          {buku.judul}
        </h6>
        <div className="text-muted small line-clamp-1">
          {buku.pengarang ?? "Pengarang tidak diketahui"}
        </div>
      </div>

      <div className="card-footer bg-white border-0 pt-0 pb-3 px-3">
        <Link
          to={`/bukus/show/${buku.id}`}
          className="btn btn-sm btn-outline-primary w-100 rounded-pill fw-semibold"
        >
          <i className="bi bi-eye me-1" />
          Lihat
        </Link>
      </div>
    </div>
  );
}

/* ========= IMAGE FIXER ========== */
function fixImage(buku) {
  // Deteksi semua kemungkinan field gambar
  const raw =
    buku?.image ||
    buku?.foto ||
    buku?.cover ||
    buku?.gambar ||
    buku?.img ||
    null;

  if (!raw) return "/fallback-book.png"; // fallback modern

  // Kalau sudah URL full
  if (/^https?:\/\//.test(raw)) return raw;

  // Jika berasal dari Laravel storage
  if (raw.startsWith("storage/")) {
    return `${import.meta.env.VITE_API_BASE_URL}/${raw}`;
  }

  // Jika hanya nama file
  return `${import.meta.env.VITE_API_BASE_URL}/storage/${raw}`;
}

/* ========= Skeleton Loader ========== */

function SkeletonGrid() {
  return (
    <div className="row g-3">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="col-6 col-md-4 col-lg-3 col-xl-2-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="ratio ratio-3x4 skeleton rounded-top"></div>
            <div className="p-3">
              <div className="skeleton-line w-75 mb-2"></div>
              <div className="skeleton-line w-50"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ========= CSS Inline ========= */
const styles = `
@media (min-width: 1200px) { .col-xl-2-4 { flex: 0 0 auto; width: 20%; } }
.book-card { transition: .2s ease; }
.book-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(0,0,0,.1); }
.line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow:hidden; }
`;
