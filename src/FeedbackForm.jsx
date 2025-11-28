import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';

function LoginForm() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Username and password required');
      return;
    }
    setSuccess(true);
    setForm({ username: '', password: '' });
  };

  return (
    <div style={{ maxWidth: 370, margin: '60px auto', padding: 24, border: '1px solid #eee', borderRadius: 8, fontFamily: 'sans-serif', background: '#f9fcfe', boxShadow: '0 2px 12px #ccd8e360' }}>
      <h2 style={{textAlign:'center', marginBottom:28}}>Login</h2>
      {success && <div style={{ color: 'green', marginBottom: 14, textAlign: 'center', fontWeight: 500 }}>Login successful!</div>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 22, position: 'relative' }}>
          <FaUser style={{position:'absolute', left:10, top:14, color:'#5a7bd6'}} />
          <input
            style={{ width: '100%', padding: '10px 10px 10px 34px', borderRadius: 4, border: '1px solid #bbb', fontSize: 16 }}
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
          />
        </div>
        <div style={{ marginBottom: 22, position: 'relative' }}>
          <FaLock style={{position:'absolute', left:10, top:14, color:'#5a7bd6'}} />
          <input
            style={{ width: '100%', padding: '10px 10px 10px 34px', borderRadius: 4, border: '1px solid #bbb', fontSize: 16 }}
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
        </div>
        {error && <div style={{ color: 'crimson', marginBottom: 16, textAlign: 'center' }}>{error}</div>}
        <button style={{ width: '100%', padding: 11, background: '#2b7cff', color: '#fff', border: 'none', borderRadius: 5, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
