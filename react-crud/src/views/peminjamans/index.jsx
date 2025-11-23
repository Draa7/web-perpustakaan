import { useState, useEffect, useCallback } from 'react';
import api from '../../api';
import { Link } from 'react-router-dom';
import "./peminjaman.css";


function StatusBadge({ status }) {
  const map = {
    pending: { color: 'warning', label: 'Pending' },
    approved: { color: 'primary', label: 'Dipinjam' },
    returned: { color: 'success', label: 'Dikembalikan' },
    rejected: { color: 'danger', label: 'Ditolak' },
    terlambat: { color: 'danger', label: 'Terlambat' },
    default: { color: 'secondary', label: status },
  };

  const { color, label } = map[status] || map.default;
  return <span className={`badge bg-${color}`}>{label}</span>;
}

export default function PeminjamanIndex() {
  const [peminjamans, setPeminjamans] = useState([]);

  // filter
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [status, setStatus] = useState('pending');
  const [isExporting, setIsExporting] = useState(false);
  const [loading, setLoading] = useState(true);

  // qs builder (dipakai export & fetch)
  const buildQS = () => {
    const params = new URLSearchParams();
    if (from) params.append('from', from);
    if (to) params.append('to', to);
    if (status) params.append('status', status);
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  };

  // fetch list
  const fetchDataPeminjamans = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/peminjamans${buildQS()}`);
      // resource-mu pakai PeminjamanResource (paginated) => data.data.data
      const data = res.data?.data;
      const list = Array.isArray(data) ? data : data?.data ?? [];
      setPeminjamans(list);
    } catch (e) {
      console.error('Gagal memuat peminjaman:', e);
      alert('Gagal memuat data peminjaman.');
    } finally {
      setLoading(false);
    }
  }, [from, to, status]);

  useEffect(() => {
    fetchDataPeminjamans();
  }, [fetchDataPeminjamans]);

  const deletePeminjaman = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data ini?')) return;
    try {
      await api.delete(`/peminjamans/${id}`);
      fetchDataPeminjamans();
    } catch (e) {
      console.error('Gagal menghapus:', e);
      alert('Gagal menghapus data.');
    }
  };

  // aksi approval
  const handleApprove = async (id) => {
    if (!window.confirm('Setujui peminjaman ini?')) return;
    try {
      await api.patch(`/peminjamans/${id}/approve`);
      fetchDataPeminjamans();
    } catch (e) {
      console.error('Gagal menyetujui:', e);
      alert(e?.response?.data?.message || 'Gagal menyetujui peminjaman.');
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt('Alasan penolakan (opsional):', '');
    try {
      await api.patch(`/peminjamans/${id}/reject`, {
        catatan_admin: reason || null,
      });
      fetchDataPeminjamans();
    } catch (e) {
      console.error('Gagal menolak:', e);
      alert(e?.response?.data?.message || 'Gagal menolak peminjaman.');
    }
  };

  const handleReturn = async (id) => {
    if (!window.confirm('Tandai buku ini sudah dikembalikan?')) return;
    try {
      await api.patch(`/peminjamans/${id}/return`);
      fetchDataPeminjamans();
    } catch (e) {
      console.error('Gagal menandai kembali:', e);
      alert(e?.response?.data?.message || 'Gagal menandai pengembalian.');
    }
  };

  // download helper
  const downloadBlob = (blob, contentDisposition, fallbackName) => {
    let filename = fallbackName;
    try {
      const match =
        /filename\*=UTF-8''([^;]+)|filename="?([^"]+)"?/i.exec(
          contentDisposition || ''
        );
      if (match) filename = decodeURIComponent(match[1] || match[2]);
    } catch {}
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // export
  const handleExport = async (type /* 'excel' | 'pdf' */) => {
    if (from && to && new Date(from) > new Date(to)) {
      alert('Tanggal "From" tidak boleh lebih besar dari "To".');
      return;
    }

    setIsExporting(true);
    try {
      const endpoint =
        type === 'excel'
          ? `/peminjamans/export/excel${buildQS()}`
          : `/peminjamans/export/pdf${buildQS()}`;

      const res = await api.get(endpoint, { responseType: 'blob' });
      const cd = res.headers['content-disposition'];
      downloadBlob(
        res.data,
        cd,
        type === 'excel'
          ? 'laporan_peminjaman.xlsx'
          : 'laporan_peminjaman.pdf'
      );
    } catch (e) {
      try {
        const msg = await e?.response?.data?.text?.();
        console.error('Export error:', msg || e);
        alert(msg || 'Gagal mengunduh laporan.');
      } catch {
        console.error('Export error:', e);
        alert('Gagal mengunduh laporan.');
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-12">
          {/* kalau masih mau manual create, biarkan tombol ini */}
          
          <h3 className="section-title mb-4">Daftar Peminjaman</h3>

          {/* Filter & Export */}
          <div className="card filter-card mb-4">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-sm-3">
                <label className="form-label fw-semibold">Dari Tanggal</label>
                <input
                  type="date"
                  className="form-control"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </div>

              <div className="col-sm-3">
                <label className="form-label fw-semibold">Sampai Tanggal</label>
                <input
                  type="date"
                  className="form-control"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>

              <div className="col-sm-3">
                <label className="form-label fw-semibold">Status</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">Semua</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Dipinjam</option>
                  <option value="returned">Dikembalikan</option>
                  <option value="rejected">Ditolak</option>
                  <option value="terlambat">Terlambat</option>
                </select>
              </div>

              <div className="col-sm-3 d-flex gap-2">
                <button onClick={fetchDataPeminjamans} className="btn btn-primary btn-modern w-100">
                  Terapkan
                </button>
                <button
                  onClick={() => handleExport('excel')}
                  className="btn btn-success btn-modern w-100"
                >
                  Excel
                </button>
                <button
                  onClick={() => handleExport('pdf')}
                  className="btn btn-danger btn-modern w-100"
                >
                  PDF
                </button>
              </div>
            </div>
          </div>
        </div>


          {/* Tabel */}
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status" />
                  <div className="mt-2">Memuat data peminjaman...</div>
                </div>
              ) : (
                <table className="table custom-table align-middle">
                  <thead className="bg-dark text-white">
                    <tr>
                      <th scope="col">Buku</th>
                      <th scope="col">Siswa</th>
                      <th scope="col">Tanggal Peminjaman</th>
                      <th scope="col">Tanggal Pengembalian</th>
                      <th scope="col">Status</th>
                      <th scope="col" style={{ width: '28%' }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                      {peminjamans.length > 0 ? (
                        peminjamans.map((p) => (
                          <tr key={p.id}>
                            <td data-label="Buku">
                              <div className="book-cell">
                                {p?.buku?.image ? (
                                  <img src={p.buku.image} alt={p.buku.judul} className="book-thumb" />
                                ) : (
                                  <div className="book-none">No Image</div>
                                )}
                                <div>
                                  <div className="book-title">{p?.buku?.judul || '-'}</div>
                                  <div className="text-muted" style={{ fontSize: "13px" }}>
                                    {p?.buku?.pengarang || 'Tidak diketahui'}
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td data-label="Siswa">
                              <span className="chip">{p?.siswa?.name || '-'}</span>
                            </td>

                            <td data-label="Tgl Peminjaman">
                              {p.tanggal_peminjaman || '-'}
                            </td>

                            <td data-label="Tgl Pengembalian">
                              {p.tanggal_pengembalian || '-'}
                            </td>

                            <td data-label="Status">
                              <StatusBadge status={p.status} />
                            </td>

                            <td data-label="Actions" className="text-center">
                              {p.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleApprove(p.id)}
                                    className="btn btn-success action-btn"
                                  >
                                    Setujui
                                  </button>

                                  <button
                                    onClick={() => handleReject(p.id)}
                                    className="btn btn-outline-danger action-btn"
                                  >
                                    Tolak
                                  </button>
                                </>
                              )}

                              {p.status === 'approved' && (
                                <button
                                  onClick={() => handleReturn(p.id)}
                                  className="btn btn-outline-primary action-btn"
                                >
                                  Dikembalikan
                                </button>
                              )}

                              <Link
                                to={`/peminjamans/edit/${p.id}`}
                                className="btn btn-primary action-btn"
                              >
                                Edit
                              </Link>

                              <button
                                onClick={() => deletePeminjaman(p.id)}
                                className="btn btn-danger action-btn"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center">
                            <div className="alert alert-danger mb-0">
                              Data Belum Tersedia!
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>

                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
