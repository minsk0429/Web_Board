import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function BoardList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState(''); // 검색어 상태

  // 데이터 불러오기 함수 (검색어 포함)
  const fetchPosts = async (keyword = '') => {
    setLoading(true);
    setError(null);
    try {
      const url = keyword 
        ? `http://localhost:3000/posts?keyword=${encodeURIComponent(keyword)}`
        : 'http://localhost:3000/posts';
      
      const res = await fetch(url);
      if (!res.ok) throw new Error('데이터 로드 실패');
      const data = await res.json();
      setPosts(data);
      // 성공 로그는 너무 빈번하므로 콘솔에만 찍거나 생략 가능하지만, 요구사항이므로 표시
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(search);
  };

  return (
    <div className="board-container">
      <h2>자유 게시판</h2>

      {/* 상태 로그 표시 (필수 요구사항) */}
      <div className="status-bar">
        {loading && <span className="log loading">🔄 로딩 중...</span>}
        {error && <span className="log error">⚠️ 에러: {error}</span>}
        {!loading && !error && posts.length > 0 && <span className="log success">✅ 데이터 로드 완료</span>}
      </div>

      {/* 검색 및 글쓰기 버튼 */}
      <div className="toolbar">
        <form onSubmit={handleSearch} className="search-form">
          <input 
            type="text" 
            placeholder="제목 검색..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn ghost">검색</button>
        </form>
        <Link to="/write" className="btn primary">글쓰기</Link>
      </div>

      <table className="board-table">
        <thead>
          <tr>
            <th>No</th>
            <th>제목</th>
            <th>작성자</th>
            <th>날짜</th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <tr><td colSpan="4">게시글이 없습니다.</td></tr>
          ) : (
            posts.map(post => (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td><Link to={`/board/${post.id}`}>{post.title}</Link></td>
                <td>{post.author}</td>
                <td>{post.createdAt}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}