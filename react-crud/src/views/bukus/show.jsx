import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";

export default function BukuShow() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const siswaId = user?.siswa?.id ?? user?.id;

  const { id } = useParams();
  const navigate = useNavigate();

  const [buku, setBuku] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [loan, setLoan] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
  const fetchBuku = async () => {
    try {
      const response = await api.get(`/bukus/${id}`);
      console.log("ISI DETAIL BUKU:", response.data.data); // CEK INI!
      setBuku(response.data.data);
    } catch (error) {
      console.error("Gagal memuat detail buku:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchBuku();
}, [id]);
    

  useEffect(() => {
    const fetchLoan = async () => {
      try {
        const res = await api.get("/peminjamans/mine", {
          params: { buku_id: id },
        });

        const list = res.data?.data || res.data;
        const latest = Array.isArray(list)
          ? list.find((x) =>
              ["pending", "approved"].includes(x.status)
            ) || list[0] || null
          : null;

        setLoan(latest);
      } catch (e) {
        console.error("Gagal cek peminjaman:", e);
      }
    };

    if (user && siswaId) fetchLoan();
  }, [id, user, siswaId]);

  const handleAjukan = async () => {
    if (!siswaId) return alert("Tidak menemukan ID siswa.");
    setSubmitting(true);
    try {
      await api.post("/peminjamans", { buku_id: buku.id, qty: 1 });

      alert("Pengajuan terkirim. Menunggu persetujuan admin.");
      window.location.reload();
    } catch (e) {
      alert(e?.response?.data?.message || "Gagal mengajukan peminjaman");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchBuku = async () => {
      try {
        const response = await api.get(`/bukus/${id}`);
        setBuku(response.data.data);
      } catch (error) {
        console.error("Gagal memuat detail buku:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBuku();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/bukus/${id}`);
      navigate("/bukus");
    } catch (error) {
      alert("Gagal menghapus buku. Silakan coba lagi.");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!buku) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning text-center">
          <h4>Data buku tidak ditemukan</h4>
          <Link to="/bukus" className="btn btn-primary mt-2">
            Kembali ke Daftar Buku
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      

      <div className="row justify-content-center">
        <div className="col-lg-10">

          {/* Card Utama */}
          <div className="card shadow-lg border-0 rounded-4 overflow-hidden">

            {/* Header */}
            <div className="p-4 text-white" style={{ background: "#007bff" }}>
              <h2 className="mb-0 fw-bold">{buku.judul}</h2>
              <p className="opacity-75">Detail Buku</p>
            </div>

            <div className="card-body p-4">

              <div className="row">

                {/* Gambar */}
                <div className="col-md-4 text-center">
                  {buku.image ? (
                    <img
                      src={buku.image}
                      className="img-fluid rounded-3 shadow-sm"
                      style={{ maxHeight: "300px", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="bg-light d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                      style={{ height: "300px" }}
                    >
                      <i className="bi bi-book-fill text-muted" style={{ fontSize: "5rem" }}></i>
                    </div>
                  )}
                </div>

                {/* Detail */}
                <div className="col-md-8">
                  <div className="mt-3">
                    <p><strong>Kode Buku:</strong> {buku.kode}</p>
                    <p><strong>Pengarang:</strong> {buku.pengarang || "-"}</p>
                    <p><strong>ISBN:</strong> {buku.isbn || "-"}</p>
                    <p><strong>Penerbit:</strong> {buku.penerbit || "-"}</p>
                    <p><strong>Stok:</strong> {buku.stok}</p>
                    <p><strong>Kategori:</strong> {buku.kategori?.name || "-"}</p>
                    {buku.deskripsi && (
                      <div className="mt-3">
                        <strong>Deskripsi:</strong>
                        <p>{buku.deskripsi}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="d-flex justify-content-between mt-4">
                <Link to="/bukus" className="btn btn-outline-secondary">
                  <i className="bi bi-arrow-left me-2"></i>Kembali
                </Link>

                <div>
                  {isAdmin && (
                    <>
                      <Link
                        to={`/bukus/edit/${buku.id}`}
                        className="btn btn-warning me-2"
                      >
                        <i className="bi bi-pencil-square me-2"></i>Edit
                      </Link>

                      <button
                        className="btn btn-danger"
                        onClick={() => setShowDeleteModal(true)}
                      >
                        <i className="bi bi-trash me-2"></i>Hapus
                      </button>
                    </>
                  )}

                  {!isAdmin && user && (
                    buku.stok > 0 ? (
                      loan && ["pending", "approved"].includes(loan.status) ? (
                        <span className="badge bg-info p-2">
                          {loan.status === "pending"
                            ? "Menunggu persetujuan"
                            : "Sedang dipinjam"}
                        </span>
                      ) : (
                        <button
                          className="btn btn-primary"
                          onClick={handleAjukan}
                          disabled={submitting}
                        >
                          {submitting ? "Mengirim..." : "Ajukan Peminjaman"}
                        </button>
                      )
                    ) : (
                      <span className="badge bg-secondary p-2">Stok habis</span>
                    )
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Modal Hapus */}
      {showDeleteModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Konfirmasi Hapus</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Hapus buku "{buku.judul}"?</p>
                <p className="text-muted small">Tindakan ini tidak dapat dibatalkan.</p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Batal
                </button>
                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? "Menghapus..." : "Hapus"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
