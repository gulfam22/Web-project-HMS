import React from 'react';

const Input = ({ label, type = 'text', placeholder, value, onChange, className = '', error, icon, ...props }) => {
    // Determine appropriate autocomplete value based on input type
    const getAutocomplete = () => {
        if (type === 'password') return 'current-password';
        if (type === 'email') return 'email';
        return 'off';
    };

    return (
        <div className={`input-group ${className}`} style={{ marginBottom: '1.5rem' }}>
            {label && <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>{label}</label>}
            <div style={{ position: 'relative' }}>
                {icon && (
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                        {icon}
                    </div>
                )}
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className="input-field"
                    autoComplete={getAutocomplete()}
                    style={{ paddingLeft: icon ? '2.5rem' : '1rem' }}
                    {...props}
                />
            </div>
            {error && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{error}</span>}
        </div>
    );
};

export default Input;
