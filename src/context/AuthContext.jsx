import React, { createContext, useState, useEffect } from 'react';
import api from '../api';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
    const getInitialUser = () => {
        const token = localStorage.getItem('access');
        if (!token) return null;
        try {
            return jwtDecode(token);
        } catch (e) {
            console.error("Invalid token in storage", e);
            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            return null;
        }
    };

    let [user, setUser] = useState(getInitialUser);
    let [authTokens, setAuthTokens] = useState(() => {
        const access = localStorage.getItem('access');
        const refresh = localStorage.getItem('refresh');
        return access ? { access, refresh } : null;
    });
    let [loading, setLoading] = useState(true);

    let loginUser = async (e) => {
        e.preventDefault();
        try {
            const username = e.target.username.value;
            const password = e.target.password.value;
            console.log("Attempting login for:", username);

            let response = await axios.post('http://localhost:8000/api/token/', {
                username,
                password
            });

            if (response.status === 200) {
                setAuthTokens(response.data);
                setUser(jwtDecode(response.data.access));
                localStorage.setItem('access', response.data.access);
                localStorage.setItem('refresh', response.data.refresh);
                return true;
            }
        } catch (error) {
            console.error("Login Error Details:", error.response?.data || error.message);
            const detail = error.response?.data?.detail || "Invalid username or password";
            alert(`Login failed: ${detail}`);
            return false;
        }
    };

    let registerUser = async (e) => {
        e.preventDefault();
        try {
            const username = e.target.username.value;
            const password = e.target.password.value;
            const email = e.target.email.value;

            await axios.post('http://localhost:8000/api/register/', {
                username,
                password,
                email
            });
            alert('Registration Successful! Redirecting to login...');
            return true;
        } catch (error) {
            console.error("Registration Error Details:", error.response?.data || error.message);
            let msg = 'Registration failed!';
            const errors = error.response?.data;
            if (errors) {
                if (errors.username) msg = `Username: ${errors.username[0]}`;
                else if (errors.email) msg = `Email: ${errors.email[0]}`;
                else if (errors.detail) msg = errors.detail;
            }
            alert(msg);
            return false;
        }
    }

    let logoutUser = () => {
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
    };

    useEffect(() => {
        if (authTokens) {
            setUser(jwtDecode(authTokens.access));
        }
        setLoading(false);
    }, [authTokens, loading])

    let contextData = {
        user: user,
        authTokens: authTokens,
        loginUser: loginUser,
        registerUser: registerUser,
        logoutUser: logoutUser,
    };

    return (
        <AuthContext.Provider value={contextData}>
            {loading ? null : children}
        </AuthContext.Provider>
    )
}
