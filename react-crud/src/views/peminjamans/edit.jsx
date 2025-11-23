import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api';

export default function PeminjamanEdit() {
  // state utama
  const [buku_id, setBuku_id] = useState('');            // simpan sebagai string
  const [siswa_id, setSiswa_id] = useState('');          // simpan sebagai string
  const [tanggal_peminjaman, setTanggal_Peminjaman] = useState('');
  const [tanggal_pengembalian, setTanggal_Pengembalian] = useState('');
  const [status, setStatus] = useState('');

  // state dropdown
  const [bukus, setBukus] = useState([]);
  const [siswas, setSiswas] = useState([]);

  // state error validasi → harus objek
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();

  // detail edit
  const fetchDetailPeminjaman = async () => {
    try {
      const res = await api.get(`/peminjamans/${id}`);
      const d = res.data?.data ?? res.data;

      setBuku_id(String(d.buku_id ?? ''));
      setSiswa_id(String(d.siswa_id ?? ''));
      // pastikan format YYYY-MM-DD
      setTanggal_Peminjaman((d.tanggal_peminjaman || '').slice(0, 10));
      setTanggal_Pengembalian((d.tanggal_pengembalian || '').slice(0, 10));
      setStatus(d.status ?? '');
    } catch (error) {
      console.error('Gagal memuat detail peminjaman:', error);
      setErrors((error?.response?.data ?? { message: 'Gagal memuat detail.' }));
    }
  };

  useEffect(() => {
    if (id) fetchDetailPeminjaman();
  }, [id]); // masukkan id ke dependency

  // list buku & siswa
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bukuRes, siswaRes] = await Promise.all([
          api.get('/bukus'),
          api.get('/siswas'),
        ]);
        const bukusData = bukuRes.data?.data?.data || bukuRes.data?.data || bukuRes.data || [];
        const siswasData = siswaRes.data?.data?.data || siswaRes.data?.data || siswaRes.data || [];

        setBukus(Array.isArray(bukusData) ? bukusData : []);
        setSiswas(Array.isArray(siswasData) ? siswasData : []);
      } catch (error) {
        console.error('Gagal memuat data:', error);
        setErrors((prev) => ({ ...prev, fetch_dropdown: 'Gagal memuat data dropdown.' }));
      }
    };
    fetchData();
  }, []);

  // update
  const updatePeminjaman = async (e) => {
    e.preventDefault();

    try {
      // Kalau backend support PUT:
      // await api.put(`/api/peminjamans/${id}`, {
      //   buku_id: Number(buku_id) || null,
      //   siswa_id: Number(siswa_id) || null,
      //   tanggal_peminjaman,
      //   tanggal_pengembalian,
      //   status,
      // });

      // Jika wajib spoof _method (mis. Laravel form-data):
      const formData = new FormData();
      formData.append('buku_id', buku_id);
      formData.append('siswa_id', siswa_id);
      formData.append('tanggal_peminjaman', tanggal_peminjaman);
      formData.append('tanggal_pengembalian', tanggal_pengembalian);
      formData.append('status', status);
      formData.append('_method', 'PUT');

      await api.post(`/peminjamans/${id}`, formData);

      navigate('/peminjamans');
    } catch (error) {
      const payload = error?.response?.data ?? { message: 'Gagal menyimpan.' };
      setErrors(payload);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card border-0 rounded shadow">
        <div className="card-body">
          <form onSubmit={updatePeminjaman}>
            {/* === Buku === */}
            <div className="mb-3">
              <label className="form-label fw-bold">Buku</label>
              <select
                className="form-select"
                value={buku_id}
                onChange={(e) => setBuku_id(e.target.value)}
                required
              >
                <option value="">-- Pilih Buku --</option>
                {Array.isArray(bukus) &&
                  bukus.map((buku) => (
                    <option key={buku.id} value={String(buku.id)}>
                      {buku.judul || buku.nama || `Buku #${buku.id}`}
                    </option>
                  ))}
              </select>
              {errors?.buku_id && (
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
                required
              >
                <option value="">-- Pilih Siswa --</option>
                {Array.isArray(siswas) &&
                  siswas.map((siswa) => (
                    <option key={siswa.id} value={String(siswa.id)}>
                      {siswa.nama || siswa.name || `Siswa #${siswa.id}`}
                    </option>
                  ))}
              </select>
              {errors?.siswa_id && (
                <div className="alert alert-danger mt-2">{errors.siswa_id[0]}</div>
              )}
            </div>

            {/* === Tanggal Peminjaman === */}
            <div className="mb-3">
              <label className="form-label fw-bold">Tanggal Peminjaman</label>
              <input
                type="date"
                className="form-control"
                value={tanggal_peminjaman}
                onChange={(e) => setTanggal_Peminjaman(e.target.value)}
                required
              />
              {errors?.tanggal_peminjaman && (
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
                value={tanggal_pengembalian}
                onChange={(e) => setTanggal_Pengembalian(e.target.value)}
              />
              {errors?.tanggal_pengembalian && (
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
                required
              >
                <option value="">-- Pilih Status --</option>
                <option value="dipinjam">Dipinjam</option>
                <option value="dikembalikan">Dikembalikan</option>
                <option value="terlambat">Terlambat</option>
              </select>
              {errors?.status && (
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
