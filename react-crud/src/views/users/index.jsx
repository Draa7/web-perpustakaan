import { useState, useEffect } from 'react';
import api from '../../api';
import { Link } from 'react-router-dom';
import './user.css'; // ← tambahkan ini

export default function UserIndex() {

    const [users, setUsers] = useState([]);

    const fetchDataUsers = async () => {
        await api.get('/users')
            .then(response => {
                setUsers(response.data.data.data);
            })
    };

    useEffect(() => {
        fetchDataUsers();
    }, []);

    const deleteUser = async (id) => {
        await api.delete(`/users/${id}`)
            .then(() => {
                fetchDataUsers();
            })
    };

    const getInitial = (name) => {
        return name ? name.charAt(0).toUpperCase() : "?";
    };

    return (
        <div className="user-container">

            <div className="user-header">
                <h2>Daftar User</h2>
                <Link to="/users/create" className="btn-create">+ Tambah User</Link>
            </div>

            <div className="user-grid">
                {
                    users.length > 0 ? users.map((user, index) => (
                        <div className="user-card" key={index}>

                            <div className="user-avatar">
                                {getInitial(user.name)}
                            </div>

                            <div className="user-info">
                                <h4>{user.name}</h4>
                                <p>{user.email}</p>

                                <span className={`role-badge role-${user.role}`}>
                                    {user.role}
                                </span>
                            </div>

                            <div className="user-actions">
                                <Link 
                                    to={`/users/edit/${user.id}`} 
                                    className="btn-edit"
                                >
                                    Edit
                                </Link>

                                <button 
                                    onClick={() => deleteUser(user.id)} 
                                    className="btn-delete"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    )) : (
                        <div className="no-data">
                            <p>Data user belum tersedia.</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
}
