import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const res = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      const data = await res.json();
      localStorage.setItem('username', data.username);
      navigate('/board');
    } else {
      alert('로그인 실패');
    }
  };

  return (
    <div className="login-container">
      <h2>로그인</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          placeholder="아이디" 
          value={form.username}
          onChange={e => setForm({...form, username: e.target.value})}
          required
        />
        <input 
          type="password"
          placeholder="비밀번호"
          value={form.password}
          onChange={e => setForm({...form, password: e.target.value})}
          required
        />
        <button className="btn primary">로그인</button>
      </form>
    </div>
  );
}
