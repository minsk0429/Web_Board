import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Login from './pages/Login';   // 기존 강의 파일 활용
import Signup from './pages/Signup'; // 기존 강의 파일 활용
import BoardList from './pages/BoardList';
import BoardWrite from './pages/BoardWrite';
import BoardDetail from './pages/BoardDetail';
import './App.css';

function Nav() {
  const { pathname } = useLocation();
  const user = localStorage.getItem('username');

  const logout = () => {
    localStorage.removeItem('username');
    window.location.href = '/login';
  };

  return (
    <header className="site-header">
      <div className="logo">게시판 만들기</div>
      <nav>
        <Link to="/board">게시판</Link>
        {user ? (
          <>
            <span>{user}님</span>
            <button onClick={logout}>로그아웃</button>
          </>
        ) : (
          <>
            <Link to="/login">로그인</Link>
            <Link to="/signup">회원가입</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<BoardList />} />
          <Route path="/board" element={<BoardList />} />
          <Route path="/board/:id" element={<BoardDetail />} />
          <Route path="/write" element={<BoardWrite />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
    </div>
  );
}