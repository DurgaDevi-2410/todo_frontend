import React, { useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Circle } from 'lucide-react';
import './Auth.css';

const Register = () => {
    let { registerUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        const success = await registerUser(e);
        if (success) {
            navigate('/login');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-header-logo">
                <div className="auth-logo-icon">
                    <Zap size={20} fill="currentColor" />
                </div>
                <div className="auth-logo-text">
                    <div style={{ fontWeight: 'bold', color: 'white', letterSpacing: '1px' }}>TASKLY</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>v2.0.24</div>
                </div>
            </div>

            <div className="auth-card">
                <div className="auth-terminal-header">{">"} SYSTEM.AUTH: INITIALIZE_NEW_USER</div>

                <h2 className="auth-title">
                    CREATE_IDENTITY <Zap size={28} className="neon-icon" fill="currentColor" style={{ display: 'inline', verticalAlign: 'middle' }} />
                </h2>
                <div className="auth-subtitle">// Initialize new user protocol</div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="auth-input-group">
                        <span className="auth-input-prefix">{">"}</span>
                        <input type="text" name="username" placeholder="Enter username..." className="auth-input" required autoFocus />
                    </div>

                    <div className="auth-input-group">
                        <span className="auth-input-prefix">{">"}</span>
                        <input type="email" name="email" placeholder="Enter email..." className="auth-input" />
                    </div>

                    <div className="auth-input-group">
                        <span className="auth-input-prefix">{">"}</span>
                        <input type="password" name="password" placeholder="Enter password..." className="auth-input" required />
                    </div>

                    <button type="submit" className="auth-button">
                        + CREATE_IDENTITY
                    </button>
                </form>

                <div className="auth-footer" style={{ marginTop: '2.5rem' }}>
                    <p className="auth-footer-text">
                        // Already have an account? <Link to="/login" className="auth-link">LOGIN</Link>
                    </p>
                    <div className="auth-status">
                        <Circle size={10} fill="#22c55e" color="#22c55e" />
                        <span style={{ marginLeft: '8px' }}>STATUS: ONLINE</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
