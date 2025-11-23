import { useEffect, useState } from "react";
import api from "../api/index";
import { useAuth } from "../context/AuthContext";
import "./dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const role = user?.role || "";

  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  const [loans, setLoans] = useState([]); // siswa
  const [latestLoans, setLatestLoans] = useState([]); // === NEW === admin

  useEffect(() => {
    setLoading(true);
    setError("");

    if (role === "admin") {
      // --- summary ---
      api
        .get("/dashboard/summary")
        .then((res) => {
          setSummary(res.data);
        })
        .catch(() => {
          setError("Gagal memuat data summary");
        });

      // === NEW: memuat peminjaman hari ini ===
    api
      .get("/peminjamans")
      .then((res) => {
        const data = Array.isArray(res.data.data)
          ? res.data.data
          : res.data.data?.data || [];

        const today = new Date().toISOString().slice(0, 10); 
        // format: "2025-11-18"

        const todayLoans = data.filter((loan) => {
          const loanDate = loan.tanggal_peminjaman
            ? loan.tanggal_peminjaman.slice(0, 10)
            : null;
          return loanDate === today;
        });

        // Urutkan terbaru
        const sorted = todayLoans.sort(
          (a, b) =>
            new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime()
        );

        setLatestLoans(sorted);
        setLoading(false);
      })
      .catch(() => {
        setError("Gagal memuat peminjaman hari ini");
        setLoading(false);
      });

    } else if (role === "siswa") {
      api
        .get("/dashboard/me")
        .then((res) => {
          setLoans(res.data.data || []);
          setLoading(false);
        })
        .catch((err) => {
          setError("Gagal memuat riwayat peminjaman");
          setLoading(false);
        });
    } else {
      setError("Role user tidak dikenali.");
      setLoading(false);
    }
  }, [role]);

  if (loading)
    return (
      <div className="loading-wrapper">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Memuat dashboard...</p>
      </div>
    );

  if (error) return <div className="alert alert-danger mt-3">{error}</div>;

  return (
    <div className="container mt-4">
      <h2 className="page-title mb-4">Dashboard</h2>

      {/* ===================== ADMIN DASHBOARD ===================== */}
      {role === "admin" && summary && (
        <>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card dashboard-card shadow-sm">
                <div className="card-body text-center">
                  <h6 className="card-title text-muted">Total Siswa</h6>
                  <h2 className="card-number">{summary.total_siswa ?? 0}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card dashboard-card shadow-sm">
                <div className="card-body text-center">
                  <h6 className="card-title text-muted">Total Buku</h6>
                  <h2 className="card-number">{summary.total_buku ?? 0}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card dashboard-card shadow-sm">
                <div className="card-body text-center">
                  <h6 className="card-title text-muted">Total Peminjaman</h6>
                  <h2 className="card-number">{summary.total_peminjaman ?? 0}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* === NEW: daftar peminjaman terbaru siswa === */}
          <h4 className="section-title mt-5 mb-3">Peminjaman Hari Ini</h4>

          <div className="card custom-card shadow-sm">
            <div className="card-body table-responsive">
              <table className="table table-hover align-middle custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Siswa</th>
                    <th>Foto</th>
                    <th>Judul Buku</th>
                    <th>Tanggal Pinjam</th>
                    <th>Jatuh Tempo</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {latestLoans.map((loan, idx) => (
                    <tr key={loan.id}>
                      <td data-label="No">{idx + 1}</td>

                      <td data-label="Siswa">
                        <div className="fw-semibold">{loan.siswa?.name || "N/A"}</div>
                        <div className="text-muted small">NIS: {loan.siswa_id}</div>
                      </td>

                      <td data-label="Foto">
                        <img
                          src={loan.buku?.image}
                          className="book-cover"
                          alt="Buku"
                          onError={(e) => (e.target.src = "/no-book.png")}
                        />
                      </td>

                      <td data-label="Judul Buku">{loan.buku?.judul || "N/A"}</td>

                      <td data-label="Tgl Pinjam">
                        {loan.tanggal_peminjaman
                          ? new Date(loan.tanggal_peminjaman).toLocaleDateString("id-ID")
                          : "-"}
                      </td>

                      <td data-label="Jatuh Tempo">
                        {loan.tanggal_pengembalian
                          ? new Date(loan.tanggal_pengembalian).toLocaleDateString("id-ID")
                          : "-"}
                      </td>

                      <td data-label="Status">
                        <span className={`status-badge status-${loan.status}`}>
                          {loan.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        </>
      )}

      {/* ===================== SISWA DASHBOARD ===================== */}
      {role === "siswa" && (
        <>
          <h4 className="section-title mt-4 mb-3">Riwayat Peminjaman Saya</h4>

          {loans.length === 0 ? (
            <div className="empty-state text-muted">
              Belum ada riwayat peminjaman.
            </div>
          ) : (
            <div className="card custom-card shadow-sm">
              <div className="card-body table-responsive">
                <table className="table table-hover align-middle custom-table">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Foto</th>
                      <th>Judul Buku</th>
                      <th>Tanggal Pinjam</th>
                      <th>Tanggal Kembali</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                      {loans.map((loan, idx) => (
                        <tr key={loan.id}>
                          <td data-label="No">{idx + 1}</td>

                          <td data-label="Foto">
                            <img src={loan.buku?.image} className="book-cover" />
                          </td>

                          <td data-label="Judul Buku">{loan.buku?.judul || "N/A"}</td>

                          <td data-label="Tgl Pinjam">
                            {new Date(loan.tanggal_peminjaman).toLocaleDateString("id-ID")}
                          </td>

                          <td data-label="Tgl Kembali">
                            {loan.tanggal_pengembalian
                              ? new Date(loan.tanggal_pengembalian).toLocaleDateString("id-ID")
                              : "-"}
                          </td>

                          <td data-label="Status">
                            <span className={`status-badge status-${loan.status}`}>
                              {loan.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>

                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
