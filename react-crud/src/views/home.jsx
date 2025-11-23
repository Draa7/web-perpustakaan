export default function Home() {
  return (
    <div className="min-vh-100 bg-white text-dark font-sans">
      {/* Navigation */}
      <nav className="bg-primary py-4 shadow-sm">
        <div className="container d-flex justify-content-between align-items-center">
          <h1 className="fw-bold fs-3 text-white m-0">E-Perpus Sekolah</h1>
          <div>
            <a
              href="/login"
              className="btn btn-outline-light me-2 fw-semibold px-4 rounded-pill"
            >
              Login
            </a>
            <a
              href="/register"
              className="btn btn-light text-primary fw-semibold px-4 rounded-pill"
            >
              Register
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="display-4 fw-bold mb-3 text-primary">
              Portal Perpustakaan Digital <br /> Modern untuk Sekolah
            </h2>
            <p className="fs-5 text-secondary">
              Akses ribuan buku pelajaran, literatur umum, dan materi guru dalam
              platform digital yang dirancang khusus untuk lingkungan sekolah.
            </p>
            
          </div>

          <div className="col-md-6 text-center mt-4 mt-md-0">
            <img
              src="src/views/img/logo.png"
              alt="Modern School Library Icon"
              className="img-fluid"
              style={{ maxHeight: "330px" }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-primary text-white py-5 rounded-top-5 shadow-lg">
        <div className="container text-center">
          <h3 className="fw-bold mb-4">Keunggulan E-Perpus Sekolah</h3>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 rounded-4 shadow-sm bg-white text-dark h-100">
                <img
                  src="src/views/img/student.png"
                  alt="Student Icon"
                  className="mb-3"
                  style={{ width: "65px" }}
                />
                <h5 className="fw-bold text-primary">Untuk Siswa & Siswi</h5>
                <p className="text-secondary">
                  Akses cepat ke ribuan koleksi buku digital, materi belajar,
                  dan referensi sekolah.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 shadow-sm bg-white text-dark h-100">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1903/1903162.png"
                  alt="Teacher Icon"
                  className="mb-3"
                  style={{ width: "65px" }}
                />
                <h5 className="fw-bold text-primary">Untuk Guru</h5>
                <p className="text-secondary">
                  Platform terpadu yang mendukung kegiatan belajar mengajar
                  secara modern dan efisien.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 shadow-sm bg-white text-dark h-100">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Staff Icon"
                  className="mb-3"
                  style={{ width: "65px" }}
                />
                <h5 className="fw-bold text-primary">Untuk Petugas</h5>
                <p className="text-secondary">
                  Sistem manajemen perpustakaan yang praktis, aman, dan mudah
                  digunakan oleh petugas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW FEATURE SECTION — FITUR UTAMA */}
      <section className="container py-5 text-center">
        <h3 className="fw-bold mb-4 text-primary">Fitur Utama</h3>

        <div className="row g-4">
          {/* Tambah Buku */}
          <div className="col-md-4">
            <div className="p-4 rounded-4 shadow-sm border bg-white h-100">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
                alt="Tambah Buku Icon"
                className="mb-3"
                style={{ width: "65px" }}
              />
              <h5 className="fw-bold text-primary">Tambah Buku</h5>
              <p className="text-secondary">
                Admin dapat menambahkan buku baru dengan mudah ke dalam sistem.
              </p>
            </div>
          </div>

          {/* Kategori */}
          <div className="col-md-4">
            <div className="p-4 rounded-4 shadow-sm border bg-white h-100">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3594/3594373.png"
                alt="Kategori Icon"
                className="mb-3"
                style={{ width: "65px" }}
              />
              <h5 className="fw-bold text-primary">Kategori Buku</h5>
              <p className="text-secondary">
                Mengelompokkan buku berdasarkan kategori agar lebih mudah dicari.
              </p>
            </div>
          </div>

          {/* Lihat Stok */}
          <div className="col-md-4">
            <div className="p-4 rounded-4 shadow-sm border bg-white h-100">
              <img
                src="https://cdn-icons-png.flaticon.com/512/5087/5087579.png"
                alt="Stok Icon"
                className="mb-3"
                style={{ width: "65px" }}
              />
              <h5 className="fw-bold text-primary">Lihat Stok</h5>
              <p className="text-secondary">
                Memantau jumlah buku tersedia dan stok yang mulai menipis.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
