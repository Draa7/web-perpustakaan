//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function KategoriCreate() {

    //define state
    const [name, setName] = useState('');
    
    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //method handle file change
    //method store post
    const storeKategori = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
       
        formData.append('name', name);

        //send data with API
        await api.post('/kategoris', formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/kategoris');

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
                            <form onSubmit={storeKategori}>
                            

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama Kategori</label>
                                    <input type="text" className="form-control" onChange={(e) => setName(e.target.value)} placeholder="Nama Kategori"/>
                                    {
                                        errors.name && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.name[0]}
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