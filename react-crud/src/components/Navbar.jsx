import { NavLink, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, setUser } = useAuth();
  const nav = useNavigate();

  const logout = async () => {
    try { await api.post('/logout'); } catch {}
    localStorage.removeItem('token');
    setUser(null);
    nav('/');
  };

  const role = user?.role || '';

  return (
    <nav className='navbar navbar-expand-lg shadow-sm' style={{ background:'#ffffff', borderBottom:'3px solid #007bff' }}>
      <div className='container'>

        {/* Brand Logo */}
        <NavLink to='/dashboard' className='navbar-brand fw-bold d-flex align-items-center' style={{ color:'#007bff' }}>
          <i className='bi bi-book-half me-2'></i>
          E‑Perpus
        </NavLink>

        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarNav'
        >
          <span className='navbar-toggler-icon'></span>
        </button>

        <div className='collapse navbar-collapse' id='navbarNav'>
          <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
            {/* Admin Menu */}
            {role === 'admin' && (
              <>
                {[,'Siswas','Kategoris','Bukus','Peminjamans','Users'].map((menu) => (
                  <li className='nav-item' key={menu}>
                    <NavLink
                      to={`/${menu.toLowerCase()}`}
                      className={({ isActive }) =>
                        'nav-link fw-semibold ' +
                        (isActive ? 'text-primary border-bottom border-2 border-primary' : 'text-dark')
                      }
                    >
                      {menu}
                    </NavLink>
                  </li>
                ))}
              </>
            )}

            {/* Siswa Menu */}
            {role === 'siswa' && (
              <>
                <li className='nav-item'>
                  <NavLink
                    to='/bukus'
                    className={({ isActive }) =>
                      'nav-link fw-semibold ' + (isActive ? 'text-primary border-bottom border-2 border-primary' : 'text-dark')
                    }
                  >
                    Bukus
                  </NavLink>
                </li>

                <li className='nav-item'>
                  <NavLink
                    to='/peminjamans/mine'
                    className={({ isActive }) =>
                      'nav-link fw-semibold ' + (isActive ? 'text-primary border-bottom border-2 border-primary' : 'text-dark')
                    }
                  >
                    Peminjaman Saya
                  </NavLink>
                </li>

                
              </>
            )}
          </ul>

          {/* USER DROPDOWN */}
            <div className="dropdown">
              <button
                className="btn btn-light dropdown-toggle fw-semibold d-flex align-items-center"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ borderRadius: "20px" }}
              >
                <i className="bi bi-person-circle me-2"></i>
                {user?.name}
              </button>

              <ul className="dropdown-menu dropdown-menu-end shadow">
                <li>
                  <NavLink className="dropdown-item" to="/profile">
                    <i className="bi bi-person-lines-fill me-2"></i> Profil Saya
                  </NavLink>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <button className="dropdown-item text-danger" onClick={logout}>
                    <i className="bi bi-box-arrow-right me-2"></i> Logout
                  </button>
                </li>
              </ul>
            </div>

        </div>
      </div>
    </nav>
  );
}
