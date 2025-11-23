import { useEffect, useState } from "react";
import api from "../../api";
import { Link } from "react-router-dom";
import "./peminjaman.css";

function StatusBadge({ status }) {
  const map = {
    pending: { class: "status-pending", label: "Menunggu" },
    approved: { class: "status-approved", label: "Sedang Dipinjam" },
    returned: { class: "status-returned", label: "Dikembalikan" },
    rejected: { class: "status-rejected", label: "Ditolak" },
    terlambat: { class: "status-late", label: "Terlambat" },
    default: { class: "status-default", label: status }
  };

  const st = map[status] || map.default;

  return <span className={`status-badge ${st.class}`}>{st.label}</span>;
}

export default function PeminjamanMine() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/peminjamans/mine");
      const raw = res.data?.data;
      const list = Array.isArray(raw) ? raw : raw?.data || [];
      setItems(list);
    } catch (e) {
      console.error("Gagal memuat peminjaman saya:", e);
      alert("Gagal memuat daftar peminjaman.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="peminjaman-container">
      <h3 className="title">Peminjaman Saya</h3>

      <div className="card-wrapper">
        {loading ? (
          <div className="loading-wrapper">
            <div className="spinner-border text-primary" role="status" />
            <div className="mt-2">Memuat data peminjaman...</div>
          </div>
        ) : items.length === 0 ? (
          <div className="empty-state">Belum ada peminjaman buku.</div>
        ) : (
          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Buku</th>
                  <th>Tgl Pengajuan</th>
                  <th>Jatuh Tempo</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {items.map((row, i) => (
                  <tr key={row.id}>
                    <td>{i + 1}</td>

                    {/* Buku dengan foto */}
                    <td>
                      <div className="book-info">
                        <img
                          src={row.buku?.image}
                          onError={(e) => (e.target.src = "/no-book.png")}
                          className="book-cover"
                          alt="cover"
                        />

                        <div>
                          <div className="book-title">
                            {row.buku?.judul || "-"}
                          </div>
                          <div className="book-code">
                            Kode: {row.buku?.kode || row.buku_id}
                          </div>
                          <Link
                            to={`/bukus/show/${row.buku_id}`}
                            className="detail-link"
                          >
                            Lihat Detail →
                          </Link>
                        </div>
                      </div>
                    </td>

                    {/* Tanggal */}
                    <td>
                      {row.tanggal_peminjaman
                        ? new Date(row.tanggal_peminjaman).toLocaleDateString(
                            "id-ID"
                          )
                        : "-"}
                    </td>

                    <td>
                      {row.tanggal_pengembalian
                        ? new Date(row.tanggal_pengembalian).toLocaleDateString(
                            "id-ID"
                          )
                        : "-"}
                    </td>

                    <td>
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
