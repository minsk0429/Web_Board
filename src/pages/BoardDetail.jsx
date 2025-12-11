import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function BoardDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]); // 댓글 목록
  const [newComment, setNewComment] = useState(''); // 댓글 입력
  const [loading, setLoading] = useState(true);

  // 게시글 및 댓글 가져오기
  useEffect(() => {
    const fetchData = async () => {
      try {
        // 게시글 조회
        const postRes = await fetch(`http://localhost:3000/posts/${id}`);
        if (!postRes.ok) throw new Error('게시글 없음');
        const postData = await postRes.json();
        setPost(postData);

        // 댓글 조회
        const commentRes = await fetch(`http://localhost:3000/comments?postId=${id}`);
        const commentData = await commentRes.json();
        setComments(commentData);
      } catch (err) {
        alert('데이터를 불러오지 못했습니다.');
        navigate('/board');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleDelete = async () => {
    if(!confirm('삭제하시겠습니까?')) return;
    await fetch(`http://localhost:3000/posts/${id}`, { method: 'DELETE' });
    navigate('/board');
  };

  // 댓글 등록
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const currentUser = localStorage.getItem('username') || '익명';
    
    await fetch('http://localhost:3000/comments', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ postId: id, author: currentUser, content: newComment })
    });
    
    setNewComment('');
    // 댓글 목록 새로고침
    const res = await fetch(`http://localhost:3000/comments?postId=${id}`);
    setComments(await res.json());
  };

  if (loading) return <div>로딩 중...</div>;

  return (
    <div className="detail-container">
      <div className="post-header">
        <h1>{post.title}</h1>
        <div className="meta">
          <span>작성자: {post.author}</span>
          <span>{post.createdAt}</span>
        </div>
      </div>
      <div className="post-content">{post.content}</div>
      
      <div className="action-row">
        <button onClick={() => navigate('/board')} className="btn ghost">목록</button>
        <button onClick={handleDelete} className="btn danger">삭제</button>
      </div>

      <hr />
      
      {/* 댓글 영역 (추가 기능) */}
      <div className="comment-section">
        <h3>댓글 ({comments.length})</h3>
        <ul className="comment-list">
          {comments.map(c => (
            <li key={c.id} className="comment-item">
              <strong>{c.author}:</strong> {c.content} <small>({c.createdAt})</small>
            </li>
          ))}
        </ul>
        <form onSubmit={handleCommentSubmit} className="comment-form">
          <input 
            type="text" 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="댓글을 입력하세요..."
            required
          />
          <button type="submit" className="btn primary">등록</button>
        </form>
      </div>
    </div>
  );
}