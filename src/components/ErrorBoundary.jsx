import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    padding: '20px',
                    color: '#e0e0e0',
                    backgroundColor: '#0f172a',
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'monospace'
                }}>
                    <h2 style={{ color: '#ef4444' }}>Something went wrong.</h2>
                    <p style={{ marginBottom: '20px' }}>The application encountered an unexpected error.</p>

                    <div style={{
                        backgroundColor: '#1e293b',
                        padding: '10px',
                        borderRadius: '4px',
                        maxWidth: '600px',
                        overflow: 'auto',
                        marginBottom: '20px',
                        border: '1px solid #334155'
                    }}>
                        <code>{this.state.error && this.state.error.toString()}</code>
                    </div>

                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            marginTop: '10px',
                            padding: '10px 20px',
                            background: '#10b981',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            color: '#000',
                            fontWeight: 'bold'
                        }}
                    >
                        Reload Application
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
