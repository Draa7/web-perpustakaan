//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function PostEdit() {

    //define state
    const [image, setImage] = useState('');
    const [judul, setJudul] = useState('');
    const [kode, setKode] = useState('');
    const [pengarang, setPengarang] = useState('');
    const [penerbit, setPenerbit] = useState('');
    const [isbn, setIsbn] = useState('');
    const [kategori_id, setKategori_id] = useState('');
    const [kategoris, setKategoris] = useState('');
    const [stok, setStok] = useState('');

    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailBuku = async () => {
        
        //fetch data
        await api.get(`/bukus/${id}`)
            .then(response => {
                
                //assign to state
                setJudul(response.data.data.judul);
                setKode(response.data.data.kode);
                setPengarang(response.data.data.pengarang);
                setPenerbit(response.data.data.penerbit);
                setIsbn(response.data.data.isbn);
                setKategori_id(response.data.data.kategori_id);
                setStok(response.data.data.stok);
            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailBuku();

    }, []);

    //method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    }

    //method update post
    const updateBuku = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('image', image);
        formData.append('judul', judul);
        formData.append('kode', kode);
        formData.append('pengarang', pengarang);
        formData.append('penerbit', penerbit);
        formData.append('isbn', isbn);
        formData.append('kategori_id', kategori_id);
        formData.append('stok', stok);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/bukus/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/bukus');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

     useEffect(() => {
            const fetchKategoris = async () => {
                try {
                const response = await api.get('/kategoris');
                console.log("RESPON API:", response.data);
                console.log("TIPE DATA:", typeof response.data);
                console.log("ISI DATA.DATA:", response.data.data);
                setKategoris(response.data.data.data || response.data);
                } catch (error) {
                console.error('Gagal memuat kategori:', error);
                }
            };

            fetchKategoris();
            }, []);

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={updateBuku}>
                            
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Image</label>
                                    <input type="file" onChange={handleFileChange} className="form-control"/>
                                    {
                                        errors.image && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.image[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Judul</label>
                                    <input type="text" className="form-control" value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Judul"/>
                                    {
                                        errors.judul && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.judul[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Kode Buku</label>
                                    <input type="text" className="form-control" value={kode} onChange={(e) => setKode(e.target.value)} placeholder="Kode Buku"/>
                                    {
                                        errors.kode && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.kode[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Pengarang</label>
                                    <input type="text" className="form-control" value={pengarang} onChange={(e) => setPengarang(e.target.value)} placeholder="Pengarang"/>
                                    {
                                        errors.pengarang && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.pengarang[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Penerbit</label>
                                    <input type="text" className="form-control" value={penerbit} onChange={(e) => setPenerbit(e.target.value)} placeholder="Penerbit"/>
                                    {
                                        errors.penerbit && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.penerbit[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Isbn</label>
                                    <input type="text" className="form-control" value={isbn} onChange={(e) => setIsbn(e.target.value)} placeholder="isbn"/>
                                    {
                                        errors.isbn && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.isbn[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Kategori</label>
                                    <select
                                    className="form-select"
                                    value={kategori_id}
                                    onChange={(e) => setKategori_id(e.target.value)}
                                    >
                                    <option value="">-- Pilih Kategori --</option>
                                    {Array.isArray(kategoris) &&
                                        kategoris.map((kategori) => (
                                        <option key={kategori.id} value={kategori.id}>
                                            {kategori.name}
                                        </option>
                                        ))}
                                    </select>
                                    {
                                        errors.kategori_id && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.kategori_id[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Stok</label>
                                    <input type="text" className="form-control" value={stok} onChange={(e) => setStok(e.target.value)} placeholder="Stok"/>
                                    {
                                        errors.stok && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.stok[0]}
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