//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function SiswaCreate() {

    //define state
    const [user_id, setUser_id] = useState('');
    const [name, setName] = useState('');
    const [nis, setNis] = useState('');
    const [kelas, setKelas] = useState('');
    const [no_hp, setNo_Hp] = useState('');
    const [email, setEmail] = useState('');
    const [tempat_lahir, setTempat_Lahir] = useState('');
    const [tanggal_lahir, setTanggal_Lahir] = useState('');
    const [alamat, setAlamat] = useState('');
    //state validation
    const [errors, setErrors] = useState([]);

    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
          try {
            const [userRes] = await Promise.all([
              api.get('/users'),
            ]);
    
            // Sesuaikan struktur API kamu, misalnya kalau data paginated:
            setUsers(userRes.data.data?.data || userRes.data.data || userRes.data);
    
          } catch (error) {
            console.error('Gagal memuat data:', error);
          }
        };
    
        fetchData();
      }, []);

    //useNavigate
    const navigate = useNavigate();

    //method handle file change
    //method store post
    const storeSiswa = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('user_id', user_id);
        formData.append('name', name);
        formData.append('nis', nis);
        formData.append('kelas', kelas);
        formData.append('no_hp', no_hp);
        formData.append('email', email);
        formData.append('tempat_lahir', tempat_lahir);
        formData.append('tanggal_lahir', tanggal_lahir);
        formData.append('alamat', alamat);

        //send data with API
        await api.post('/siswas', formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/siswas');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={storeSiswa}>
                            
                                <div className="mb-3">
                                    <label className="form-label fw-bold">User</label>
                                    <select
                                        className="form-select"
                                        value={user_id}
                                        onChange={(e) => setUser_id(e.target.value)}
                                    >
                                        <option value="">-- Pilih User --</option>
                                        {Array.isArray(users) &&
                                        users.map((user) => (
                                            <option key={user.id} value={user.id}>
                                            {user.name || `User #${user.id}`}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.buku_id && (
                                        <div className="alert alert-danger mt-2">{errors.buku_id[0]}</div>
                                    )}
                                    </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" onChange={(e) => setName(e.target.value)} placeholder="Nama"/>
                                    {
                                        errors.name && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.name[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Nis</label>
                                    <input type="text" className="form-control" onChange={(e) => setNis(e.target.value)} placeholder="Nis"/>
                                    {
                                        errors.nis && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nis[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Kelas</label>
                                    <select
                                        className="form-select"
                                        value={kelas}
                                        onChange={(e) => setKelas(e.target.value)}
                                    >
                                        <option value="">-- Pilih Kelas --</option>
                                        <option value="10 rpl">10 rpl</option>
                                        <option value="11 rpl">11 rpl</option>
                                        <option value="12 rpl">12 rpl</option>
                                    </select>
                                    {errors.kelas && (
                                        <div className="alert alert-danger mt-2">{errors.kelas[0]}</div>
                                    )}
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">No Hp</label>
                                    <input type="text" className="form-control" onChange={(e) => setNo_Hp(e.target.value)} placeholder="No Hp"/>
                                    {
                                        errors.no_hp && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.no_hp[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Email</label>
                                    <input type="text" className="form-control" onChange={(e) => setEmail(e.target.value)} placeholder="Email"/>
                                    {
                                        errors.email && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.email[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Tempat Lahir</label>
                                    <input type="text" className="form-control" onChange={(e) => setTempat_Lahir(e.target.value)} placeholder="Tempat Lahir"/>
                                    {
                                        errors.tempat_lahir && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.tempat_lahir[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Tanggal Lahir</label>
                                    <input type="date" className="form-control" onChange={(e) => setTanggal_Lahir(e.target.value)} placeholder="Tanggal Lahir"/>
                                    {
                                        errors.tanggal_lahir && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.tanggal_lahir[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                  <div className="mb-3">
                                    <label className="form-label fw-bold">Alamat</label>
                                    <textarea className="form-control" onChange={(e) => setAlamat(e.target.value)} rows="5" placeholder="Alamat"></textarea>
                                    {
                                        errors.alamat && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.alamat[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}