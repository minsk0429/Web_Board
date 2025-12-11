import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (form.password !== form.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다');
      return;
    }

    const res = await fetch('http://localhost:3000/adduser', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: form.username, password: form.password })
    });

    if (res.ok) {
      alert('회원가입 성공!');
      navigate('/login');
    } else {
      alert('회원가입 실패');
    }
  };

  return (
    <div className="login-container">
      <h2>회원가입</h2>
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
        <input 
          type="password"
          placeholder="비밀번호 확인"
          value={form.confirmPassword}
          onChange={e => setForm({...form, confirmPassword: e.target.value})}
          required
        />
        <button className="btn primary">회원가입</button>
      </form>
    </div>
  );
}
