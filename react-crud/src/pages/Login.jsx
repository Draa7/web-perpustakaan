import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/index';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const nav = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/login', form);
      const token = data?.token || data?.access_token || data?.data?.token;
      if (!token) throw new Error('Token tidak ditemukan.');

      localStorage.setItem('token', token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      const user = data?.user || data?.data?.user;
      if (user) {
        setUser(user);
      } else {
        const me = await api.get('/me');
        setUser(me.data);
      }

      nav('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-primary bg-gradient" style={{ fontFamily:'Poppins, sans-serif' }}>
      <div className="bg-white p-4 p-md-5 rounded-4 shadow-lg" style={{ width:'100%', maxWidth:'420px' }}>
        <h2 className="text-center fw-bold text-primary mb-1">E-Perpus Sekolah</h2>
        <p className="text-center text-secondary mb-4">Selamat Datang Kembali</p>

        <div className="text-center mb-3">
          <img src="src\views\img\logo.png" alt="Login Icon" style={{ width:'100px' }} />
        </div>

        {error && (
          <p className="text-center text-danger bg-danger bg-opacity-10 p-2 rounded mb-3">{error}</p>
        )}

        <form onSubmit={submit}>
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

          <div className="mb-4 position-relative">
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
              style={{ cursor:'pointer' }}
            >
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary w-100 py-2 fw-semibold rounded-pill shadow">
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <p className="text-center mt-3 text-secondary">
          Belum punya akun?{' '}
          <Link to="/register" className="text-primary fw-semibold text-decoration-none">Daftar</Link>
        </p>
      </div>
    </div>
  );
}