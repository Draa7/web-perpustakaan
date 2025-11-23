import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

export default function PeminjamanCreate() {
  // state utama
  const [buku_id, setBuku_id] = useState('');
  const [siswa_id, setSiswa_id] = useState('');
  const [tanggal_peminjaman, setTanggal_Peminjaman] = useState('');
  const [tanggal_pengembalian, setTanggal_Pengembalian] = useState('');
  const [status, setStatus] = useState('');

  // state untuk dropdown
  const [bukus, setBukus] = useState([]);
  const [siswas, setSiswas] = useState([]);

  // state error validasi
  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();

  // 🔹 Ambil data Buku, Siswa, dan Kategori dari API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bukuRes, siswaRes, kategoriRes] = await Promise.all([
          api.get('/bukus'),
          api.get('/siswas'),
        ]);

        // Sesuaikan struktur API kamu, misalnya kalau data paginated:
        setBukus(bukuRes.data.data?.data || bukuRes.data.data || bukuRes.data);
        setSiswas(siswaRes.data.data?.data || siswaRes.data.data || siswaRes.data);

      } catch (error) {
        console.error('Gagal memuat data:', error);
      }
    };

    fetchData();
  }, []);

  // 🔹 Simpan data peminjaman
  const storePeminjaman = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('buku_id', buku_id);
    formData.append('siswa_id', siswa_id);
    formData.append('tanggal_peminjaman', tanggal_peminjaman);
    formData.append('tanggal_pengembalian', tanggal_pengembalian);
    formData.append('status', status);

    try {
      await api.post('/peminjamans', formData);
      navigate('/peminjamans');
    } catch (error) {
      setErrors(error.response.data);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card border-0 rounded shadow">
        <div className="card-body">
          <form onSubmit={storePeminjaman}>
            {/* === Buku === */}
            <div className="mb-3">
              <label className="form-label fw-bold">Buku</label>
              <select
                className="form-select"
                value={buku_id}
                onChange={(e) => setBuku_id(e.target.value)}
              >
                <option value="">-- Pilih Buku --</option>
                {Array.isArray(bukus) &&
                  bukus.map((buku) => (
                    <option key={buku.id} value={buku.id}>
                      {buku.judul || buku.nama || `Buku #${buku.id}`}
                    </option>
                  ))}
              </select>
              {errors.buku_id && (
                <div className="alert alert-danger mt-2">{errors.buku_id[0]}</div>
              )}
            </div>

            {/* === Siswa === */}
            <div className="mb-3">
              <label className="form-label fw-bold">Siswa</label>
              <select
                className="form-select"
                value={siswa_id}
                onChange={(e) => setSiswa_id(e.target.value)}
              >
                <option value="">-- Pilih Siswa --</option>
                {Array.isArray(siswas) &&
                  siswas.map((siswa) => (
                    <option key={siswa.id} value={siswa.id}>
                      {siswa.nama || siswa.name || `Siswa #${siswa.id}`}
                    </option>
                  ))}
              </select>
              {errors.siswa_id && (
                <div className="alert alert-danger mt-2">{errors.siswa_id[0]}</div>
              )}
            </div>


            {/* === Tanggal Peminjaman === */}
            <div className="mb-3">
              <label className="form-label fw-bold">Tanggal Peminjaman</label>
              <input
                type="date"
                className="form-control"
                onChange={(e) => setTanggal_Peminjaman(e.target.value)}
              />
              {errors.tanggal_peminjaman && (
                <div className="alert alert-danger mt-2">
                  {errors.tanggal_peminjaman[0]}
                </div>
              )}
            </div>

            {/* === Tanggal Pengembalian === */}
            <div className="mb-3">
              <label className="form-label fw-bold">Tanggal Pengembalian</label>
              <input
                type="date"
                className="form-control"
                onChange={(e) => setTanggal_Pengembalian(e.target.value)}
              />
              {errors.tanggal_pengembalian && (
                <div className="alert alert-danger mt-2">
                  {errors.tanggal_pengembalian[0]}
                </div>
              )}
            </div>

            {/* === Status === */}
            <div className="mb-3">
            <label className="form-label fw-bold">Status</label>
            <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="">-- Pilih Status --</option>
                <option value="dipinjam">Dipinjam</option>
                <option value="dikembalikan">Dikembalikan</option>
                <option value="terlambat">Terlambat</option>
            </select>
            {errors.status && (
                <div className="alert alert-danger mt-2">{errors.status[0]}</div>
            )}
            </div>


            <button
              type="submit"
              className="btn btn-md btn-primary rounded-sm shadow border-0"
            >
              Save
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
