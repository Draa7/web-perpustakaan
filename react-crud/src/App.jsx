//import Link from react router dom
import { Link } from "react-router-dom";

//import routes
import Routes from './routes';

export default function App() {

  return (
    <>
      <div>
        <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
          <div className="container">
            <Link to="/" className="navbar-brand">HOME</Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link to="/siswas" className="nav-link active" aria-current="page">SISWA</Link>
                </li>
                <li className="nav-item">
                  <Link to="/bukus" className="nav-link active" aria-current="page">BUKU</Link>
                </li>
                <li className="nav-item">
                  <Link to="/kategoris" className="nav-link active" aria-current="page">KATEGORI</Link>
                </li>
                <li className="nav-item">
                  <Link to="/peminjamans" className="nav-link active" aria-current="page">PEMINJAMAN</Link>
                </li>
                <li className="nav-item">
                  <Link to="/users" className="nav-link active" aria-current="page">USER</Link>
                </li>
              </ul>
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0" role="search">
                
              </ul>
            </div>
          </div>
        </nav>
      </div>

      <Routes />

    </>
  )
  
}