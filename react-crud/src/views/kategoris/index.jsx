import { useState, useEffect } from 'react';
import api from '../../api';
import { Link } from 'react-router-dom';
import './kategori.css'; // ← tambahkan ini

export default function KategoriIndex() {

    const [kategoris, setKategoris] = useState([]);

    const fetchDataKategoris = async () => {
        await api.get('/kategoris')
            .then(response => {
                setKategoris(response.data.data.data);
            })
    }

    useEffect(() => {
        fetchDataKategoris();
    }, []);

    const deletekategori = async (id) => {
        await api.delete(`/kategoris/${id}`)
            .then(() => {
                fetchDataKategoris();
            })
    }

    return (
        <div className="kategori-container">
            
            <div className="kategori-header">
                <h2>Daftar Kategori</h2>
                <Link to="/kategoris/create" className="btn btn-primary rounded-pill px-3 fw-semibold shadow-sm">
            + Tambah Kategori
          </Link>
            </div>

            <div className="kategori-grid">
                {
                    kategoris.length > 0 ? kategoris.map((kategori, index) => (
                        <div className="kategori-card" key={index}>
                            <div className="kategori-info">
                                <h4>{kategori.name}</h4>
                            </div>

                            <div className="kategori-actions">
                                <Link to={`/kategoris/edit/${kategori.id}`} className="btn-edit">
                                    Edit
                                </Link>

                                <button 
                                    onClick={() => deletekategori(kategori.id)} 
                                    className="btn-delete"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    )) : (
                        <div className="no-data">
                            <p>Data kategori belum tersedia.</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
}
