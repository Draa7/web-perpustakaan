import { useState, useEffect } from "react";
import api from "../api";

export default function Profile() {
  const [data, setData] = useState({
    name: "",
    email: "",
    nis: "",
    kelas: "",
    no_hp: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    alamat: "",
  });

  useEffect(() => {
    api.get("/profile").then((res) => {
      const user = res.data.data;

      setData({
        name: user.name,
        email: user.email,
        nis: user.siswa?.nis || "",
        kelas: user.siswa?.kelas || "",
        no_hp: user.siswa?.no_hp || "",
        tempat_lahir: user.siswa?.tempat_lahir || "",
        tanggal_lahir: user.siswa?.tanggal_lahir || "",
        alamat: user.siswa?.alamat || "",
      });
    });
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitProfile = async (e) => {
    e.preventDefault();
    await api.post("/profile/update", data);
    alert("Profil berhasil diperbarui!");
  };

  const submitPassword = async (e) => {
    e.preventDefault();

    await api.post("/profile/password", {
      old_password: e.target.old_password.value,
      password: e.target.password.value,
      password_confirmation: e.target.password_confirmation.value,
    });

    alert("Password berhasil diubah!");
    e.target.reset();
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold text-primary mb-1">Profil Saya</h2>
        <div className="text-secondary">
          Kelola informasi akun dan keamanan Anda
        </div>
      </div>

      {/* === FORM DATA DIRI === */}
      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body p-4">
          <h5 className="fw-semibold text-primary mb-3">Informasi Data Diri</h5>

          <form onSubmit={submitProfile}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Nama</label>
                <input
                  className="form-control"
                  name="name"
                  value={data.name}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">NIS</label>
                <input
                  className="form-control"
                  name="nis"
                  value={data.nis}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Kelas</label>
                <input
                  className="form-control"
                  name="kelas"
                  value={data.kelas}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">No HP</label>
                <input
                  className="form-control"
                  name="no_hp"
                  value={data.no_hp}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Tempat Lahir</label>
                <input
                  className="form-control"
                  name="tempat_lahir"
                  value={data.tempat_lahir}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Tanggal Lahir</label>
                <input
                  type="date"
                  className="form-control"
                  name="tanggal_lahir"
                  value={data.tanggal_lahir}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Alamat</label>
                <textarea
                  className="form-control"
                  name="alamat"
                  value={data.alamat}
                  onChange={handleChange}
                  rows="3"
                ></textarea>
              </div>
            </div>

            <div className="d-flex justify-content-end mt-4">
              <button className="btn btn-primary rounded-pill px-4 fw-semibold">
                Update Profil
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* === FORM PASSWORD === */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <h5 className="fw-semibold text-primary mb-3">Keamanan Akun</h5>

          <form onSubmit={submitPassword}>
            <label className="form-label">Password Lama</label>
            <input
              type="password"
              className="form-control mb-3"
              name="old_password"
            />

            <label className="form-label">Password Baru</label>
            <input
              type="password"
              className="form-control mb-3"
              name="password"
            />

            <label className="form-label">Konfirmasi Password</label>
            <input
              type="password"
              className="form-control mb-3"
              name="password_confirmation"
            />

            <div className="d-flex justify-content-end">
              <button className="btn btn-warning rounded-pill px-4 fw-semibold">
                Ubah Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
