import { Routes, Route } from 'react-router-dom';

import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile.jsx';
import Home from '../views/home.jsx';
import SiswaIndex from '../views/siswas/index.jsx';
import SiswaCreate from '../views/siswas/create.jsx';
import SiswaEdit from '../views/siswas/edit.jsx';
import BukuIndex from '../views/bukus/index.jsx';
import BukuCreate from '../views/bukus/create.jsx';
import BukuEdit from '../views/bukus/edit.jsx';
import BukuShow from '../views/bukus/show.jsx';
import KategoriIndex from '../views/kategoris/index.jsx';
import KategoriCreate from '../views/kategoris/create.jsx';
import KategoriEdit from '../views/kategoris/edit.jsx';
import PeminjamanIndex from '../views/peminjamans/index.jsx';
import PeminjamanCreate from '../views/peminjamans/create.jsx';
import PeminjamanEdit from '../views/peminjamans/edit.jsx';
import PeminjamanMine from '../views/peminjamans/mine.jsx';
import UserIndex from '../views/users/index.jsx';
import UserCreate from '../views/users/create.jsx';
import UserEdit from '../views/users/edit.jsx';

import ProtectedLayout from '../layouts/ProtectedLayout';
import AuthLayout from '../layouts/AuthLayout';
import RequireRole from "../components/RequireRole";

export default function RoutesIndex() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      
      {/* Layout Auth (tanpa navbar) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Layout Protected (dengan Navbar) */}
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        

        {/* Admin Only */}
        <Route path="/siswas" element={<RequireRole allowed={['admin']}><SiswaIndex /></RequireRole>} />
        <Route path="/siswas/create" element={<RequireRole allowed={['admin']}><SiswaCreate /></RequireRole>} />
        <Route path="/siswas/edit/:id" element={<RequireRole allowed={['admin']}><SiswaEdit /></RequireRole>} />
         {/* Profil Siswa - hanya siswa */}

        {/* Buku: semua user (bebas lihat) */}
        <Route path="/bukus" element={<BukuIndex />} />
        <Route path="/bukus/show/:id" element={<BukuShow />} />

        {/* Admin only for Buku CRUD */}
        <Route path="/bukus/create" element={<RequireRole allowed={['admin']}><BukuCreate /></RequireRole>}/>
        <Route path="/bukus/edit/:id" element={<RequireRole allowed={['admin']}><BukuEdit /></RequireRole>}/>

        {/* Admin only for Kategori */}
        <Route path="/kategoris" element={<RequireRole allowed={['admin']}><KategoriIndex /></RequireRole>}/>
        <Route path="/kategoris/create" element={<RequireRole allowed={['admin']}><KategoriCreate /></RequireRole>} />
        <Route path="/kategoris/edit/:id" element={<RequireRole allowed={['admin']}><KategoriEdit /></RequireRole>} />

        {/* Admin only for Peminjaman */}
        <Route path="/peminjamans" element={<RequireRole allowed={['admin']}><PeminjamanIndex /></RequireRole>} />
        <Route path="/peminjamans/create" element={<RequireRole allowed={['admin']}><PeminjamanCreate /></RequireRole>} />
        <Route path="/peminjamans/edit/:id" element={<RequireRole allowed={['admin']}><PeminjamanEdit /></RequireRole>} />

        {/* Peminjaman Saya - hanya siswa */}
        <Route path="/peminjamans/mine" element={<RequireRole allowed={['siswa']}><PeminjamanMine /></RequireRole>}/>
        
        {/* Admin only for User */}
        <Route path="/users" element={<RequireRole allowed={['admin']}><UserIndex /></RequireRole>} />
        <Route path="/users/create" element={<RequireRole allowed={['admin']}><UserCreate /></RequireRole>} />
        <Route path="/users/edit/:id" element={<RequireRole allowed={['admin']}><UserEdit /></RequireRole>} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<div>Halaman tidak ditemukan</div>} />
    </Routes>
  );
}
