import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BoardWrite() {
  const [form, setForm] = useState({ title: '', content: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const username = localStorage.getItem('username');
    if (!username) {
      alert('로그인이 필요합니다.');
      navigate('/login');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const author = localStorage.getItem('username');

    const res = await fetch('http://localhost:3000/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, author })
    });

    if (res.ok) {
      navigate('/board');
    } else {
      alert('글 작성 실패');
    }
  };

  return (
    <div className="write-container">
      <h2>새 글 작성</h2>
      <form onSubmit={handleSubmit}>
        <input 
          className="input-title"
          placeholder="제목" 
          value={form.title}
          onChange={e => setForm({...form, title: e.target.value})}
        />
        <textarea 
          className="input-content"
          placeholder="내용"
          value={form.content}
          onChange={e => setForm({...form, content: e.target.value})}
        />
        <button className="btn primary">등록</button>
      </form>
    </div>
  );
}