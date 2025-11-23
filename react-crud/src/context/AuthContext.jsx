import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/index';


const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);


export default function AuthProvider({ children }) {
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);


// coba restore sesi dari token
useEffect(() => {
const token = localStorage.getItem('token');
if (!token) { setLoading(false); return; }
api.get('/me')
.then(res => setUser(res.data))
.catch(() => { localStorage.removeItem('token'); })
.finally(() => setLoading(false));
}, []);


const value = useMemo(() => ({ user, setUser }), [user]);


if (loading) return <div>Loading...</div>;
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}