import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/index';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const nav = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); 
    setError('');
    try {
      const { data } = await api.post('/register', form);
      localStorage.setItem('token', data.token);
      const me = await api.get('/me');
      setUser(me.data);
      nav('/dashboard');
    } catch (err) {
      const msg = err?.response?.data?.message;
      setError(msg || 'Register gagal');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-primary bg-gradient" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <div className="bg-white p-4 p-md-5 rounded-4 shadow-lg" style={{ width: '100%', maxWidth: '420px' }}>

        {/* Header */}
        <h2 className="text-center fw-bold text-primary mb-1">E-Perpus Sekolah</h2>
        <p className="text-center text-secondary mb-4">Pendaftaran Akun Baru</p>

        {/* Icon */}
        <div className="text-center mb-3">
          <img src="src\views\img\logo.png" alt="Library Icon" style={{ width: '100px' }} />
        </div>

        {error && (
          <p className="text-center text-danger bg-danger bg-opacity-10 p-2 rounded mb-3">{error}</p>
        )}

        <form onSubmit={submit}>
          <div className="mb-3">
            <input
              name="name"
              placeholder="Nama"
              value={form.name}
              onChange={onChange}
              required
              className="form-control py-2"
            />
          </div>

          <div className="mb-3">
            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={onChange}
              required
              className="form-control py-2"
            />
          </div>

          <div className="mb-3 position-relative">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={form.password}
              onChange={onChange}
              required
              className="form-control py-2"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="position-absolute end-0 top-50 translate-middle-y me-3"
              style={{ cursor: 'pointer' }}
            >
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>

          <div className="mb-4 position-relative">
            <input
              name="password_confirmation"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Konfirmasi Password"
              value={form.password_confirmation}
              onChange={onChange}
              required
              className="form-control py-2"
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="position-absolute end-0 top-50 translate-middle-y me-3"
              style={{ cursor: 'pointer' }}
            >
              {showConfirmPassword ? '🙈' : '👁️'}
            </span>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold rounded-pill shadow">
            Daftar
          </button>
        </form>

        <p className="text-center mt-3 text-secondary">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-primary fw-semibold text-decoration-none">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
