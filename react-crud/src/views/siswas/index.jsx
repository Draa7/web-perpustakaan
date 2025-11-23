import { useState, useEffect } from "react";
import api from "../../api";
import { Link } from "react-router-dom";

import "./siswa-cards.css";

export default function SiswaIndex() {
  const [siswas, setSiswas] = useState([]);

  const fetchDataSiswas = async () => {
    const response = await api.get("/siswas");
    setSiswas(response.data.data.data);
  };

  useEffect(() => {
    fetchDataSiswas();
  }, []);

  const deleteSiswa = async (id) => {
    if (!window.confirm("Yakin ingin menghapus siswa ini?")) return;

    await api.delete(`/siswas/${id}`);
    fetchDataSiswas();
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-primary">Daftar Siswa</h3>

       <Link to="/siswas/create" className="btn btn-primary rounded-pill px-3 fw-semibold shadow-sm">
            + Tambah Siswa
          </Link>
      </div>

      <div className="siswa-grid">
        {siswas.length > 0 ? (
          siswas.map((siswa, index) => (
            <div className="siswa-card" key={index}>
              <div className="siswa-card-header">{siswa.name}</div>

              <div className="siswa-card-body">
                <div className="siswa-field">
                  <span className="siswa-label">NIS:</span>{" "}
                  <span className="siswa-value">{siswa.nis}</span>
                </div>

                <div className="siswa-field">
                  <span className="siswa-label">Kelas:</span>{" "}
                  <span className="siswa-value">{siswa.kelas}</span>
                </div>

                <div className="siswa-field">
                  <span className="siswa-label">No HP:</span>{" "}
                  <span className="siswa-value">{siswa.no_hp}</span>
                </div>

                <div className="siswa-field">
                  <span className="siswa-label">Email:</span>{" "}
                  <span className="siswa-value">{siswa.email}</span>
                </div>

                <div className="siswa-field">
                  <span className="siswa-label">Tempat Lahir:</span>{" "}
                  <span className="siswa-value">{siswa.tempat_lahir}</span>
                </div>

                <div className="siswa-field">
                  <span className="siswa-label">Tanggal Lahir:</span>{" "}
                  <span className="siswa-value">{siswa.tanggal_lahir}</span>
                </div>

                <div className="siswa-field">
                  <span className="siswa-label">Alamat:</span>{" "}
                  <span className="siswa-value">{siswa.alamat}</span>
                </div>
              </div>

              <div className="siswa-actions d-flex justify-content-between">
                <Link
                  to={`/siswas/edit/${siswa.id}`}
                  className="btn btn-sm btn-edit px-3"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteSiswa(siswa.id)}
                  className="btn btn-sm btn-delete px-3"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="alert alert-danger w-100 text-center">
            Data Belum Tersedia!
          </div>
        )}
      </div>
    </div>
  );
}
