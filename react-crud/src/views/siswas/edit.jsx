//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function SiswaEdit() {

    //define state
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

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailSiswa = async () => {
        
        //fetch data
        await api.get(`/siswas/${id}`)
            .then(response => {
                
                //assign to state
                setName(response.data.data.name);
                setNis(response.data.data.nis);
                setKelas(response.data.data.kelas);
                setNo_Hp(response.data.data.no_hp);
                setEmail(response.data.data.email);
                setTempat_Lahir(response.data.data.tempat_lahir);
                setTanggal_Lahir(response.data.data.tanggal_lahir);   
                setAlamat(response.data.data.alamat);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailSiswa();

    }, []);


    //method update post
    const updateSiswa = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('name', name);
        formData.append('nis', nis);
        formData.append('kelas', kelas);
        formData.append('no_hp', no_hp);
        formData.append('email', email);
        formData.append('tempat_lahir', tempat_lahir);
        formData.append('tanggal_lahir', tanggal_lahir);
        formData.append('alamat', alamat);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/siswas/${id}`, formData)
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
                            <form onSubmit={updateSiswa}>
                            

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama"/>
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
                                    <input type="text" className="form-control" value={nis} onChange={(e) => setNis(e.target.value)} placeholder="Nis"/>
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
                                    <label className="form-label fw-bold">No hp</label>
                                    <input type="text" className="form-control" value={no_hp} onChange={(e) => setNo_Hp(e.target.value)} placeholder="No Hp"/>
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
                                    <input type="text" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"/>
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
                                    <input type="text" className="form-control" value={tempat_lahir} onChange={(e) => setTempat_Lahir(e.target.value)} placeholder="Tempat Lahir"/>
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
                                    <input type="date" className="form-control" value={tanggal_lahir} onChange={(e) => setTanggal_Lahir(e.target.value)} placeholder="Tanggal Lahir"/>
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
                                    <textarea className="form-control" value={alamat} onChange={(e) => setAlamat(e.target.value)} rows="5" placeholder="Alamat"></textarea>
                                    {
                                        errors.alamat && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.alamat[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">Update</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}