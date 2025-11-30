import { createContext, useState, useEffect, useContext } from 'react';
import { login as loginApi, registrar as registrarApi, getPerfil } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);

    if(!context){
        throw new Error('useAuth precisa ser usado dentro de um AuthProvider');
    }

    return context;
}

export const AuthProvider =({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('blog:token')
        if(token) {
            carregarUsuario()
        }
        else {
            setLoading(false)
        }
    }, [])

    const carregarUsuario = async () => {
        try {
            const response = await getPerfil()
        } catch (error) {
            localStorage.removeItem('blog:token')
        }
        finally{
            setLoading(false)
        }
    }

    const login = async (email, senha) => {
        const response = await loginApi({email, senha})
        localStorage.setItem("blog:token", response.data.token)
        setUser(response.data.user)
        return response.data
    }

    const registrar = async (nome, email, senha) => {
        const response = await registrarApi({nome, email, senha})
        localStorage.setItem('blog:token', response.data.token)
        setUser(response.data.user)
        return response.data
    }
    
    const logout = () => {
        localStorage.removeItem("blog:token")
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{user, loading, login, registrar, logout}}>
            {children}
        </AuthContext.Provider>
    )
}