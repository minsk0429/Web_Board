import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt'; // npm install bcrypt 필요

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// --- 데이터 파일 경로 ---
const USERS_FILE = path.join(__dirname, 'users.csv');
const POSTS_FILE = path.join(__dirname, 'posts.csv');
const COMMENTS_FILE = path.join(__dirname, 'comments.csv');

// --- [Helper] CSV 파일 읽기/쓰기 함수 ---
const readCSV = (filePath) => {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, 'utf8');
  const rows = data.trim().split('\n');
  if (rows.length < 2) return [];
  
  const headers = rows[0].split(',');
  return rows.slice(1).map(row => {
    const values = row.split(',');
    let obj = {};
    headers.forEach((header, index) => {
      obj[header.trim()] = values[index] ? values[index].trim() : '';
    });
    return obj;
  });
};

const writeCSV = (filePath, headers, data) => {
  const headerStr = headers.join(',');
  const rowsStr = data.map(item => headers.map(h => item[h]).join(',')).join('\n');
  fs.writeFileSync(filePath, `${headerStr}\n${rowsStr}`);
};

// --- [API 1] 인증 (로그인/회원가입) ---
app.post('/adduser', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: '정보 부족' });

  const users = readCSV(USERS_FILE);
  if (users.find(u => u.username === username)) {
    return res.status(409).json({ error: '이미 존재하는 ID' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  // CSV는 쉼표로 구분하므로 데이터 내 쉼표 제거 처리 필요
  const newRow = `\n${username},${hashedPassword}`;
  fs.appendFileSync(USERS_FILE, newRow);
  res.status(201).json({ message: '가입 성공' });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const users = readCSV(USERS_FILE);
  const user = users.find(u => u.username === username);

  if (!user) return res.status(400).json({ error: '사용자 없음' });

  const match = await bcrypt.compare(password, user.password);
  if (match) {
    res.json({ message: '로그인 성공', username: user.username });
  } else {
    res.status(401).json({ error: '비밀번호 불일치' });
  }
});

// --- [API 2] 게시판 CRUD + 검색 ---
app.get('/posts', (req, res) => {
  const { keyword } = req.query; // 검색어 파라미터
  let posts = readCSV(POSTS_FILE);

  // 검색 기능 (제목 기준)
  if (keyword) {
    posts = posts.filter(p => p.title.includes(keyword));
  }

  // 최신순 정렬
  res.json(posts.reverse());
});

app.get('/posts/:id', (req, res) => {
  const posts = readCSV(POSTS_FILE);
  const post = posts.find(p => p.id === req.params.id);
  if (post) res.json(post);
  else res.status(404).json({ error: '글 없음' });
});

app.post('/posts', (req, res) => {
  const { title, content, author } = req.body;
  const posts = readCSV(POSTS_FILE);
  
  // ID 생성
  const lastId = posts.length > 0 ? Math.max(...posts.map(p => parseInt(p.id) || 0)) : 0;
  const newId = lastId + 1;
  const createdAt = new Date().toISOString().split('T')[0];

  // CSV 포맷 안전 처리 (쉼표 제거)
  const safeTitle = title.replace(/,/g, ' ');
  const safeContent = content.replace(/,/g, ' ');

  const newRow = `\n${newId},${safeTitle},${safeContent},${author},${createdAt}`;
  fs.appendFileSync(POSTS_FILE, newRow);
  res.json({ success: true });
});

app.put('/posts/:id', (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const posts = readCSV(POSTS_FILE);
  
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: '글 없음' });

  posts[index].title = title.replace(/,/g, ' ');
  posts[index].content = content.replace(/,/g, ' ');

  writeCSV(POSTS_FILE, ['id','title','content','author','createdAt'], posts);
  res.json({ success: true });
});

app.delete('/posts/:id', (req, res) => {
  const { id } = req.params;
  let posts = readCSV(POSTS_FILE);
  const filteredParams = posts.filter(p => p.id !== id);
  
  if (posts.length === filteredParams.length) return res.status(404).json({ error: '삭제 실패' });

  writeCSV(POSTS_FILE, ['id','title','content','author','createdAt'], filteredParams);
  
  // 관련 댓글도 삭제 (선택사항)
  let comments = readCSV(COMMENTS_FILE);
  const filteredComments = comments.filter(c => c.postId !== id);
  writeCSV(COMMENTS_FILE, ['id','postId','author','content','createdAt'], filteredComments);

  res.json({ success: true });
});

// --- [API 3] 댓글 기능 (추가 구현) ---
app.get('/comments', (req, res) => {
  const { postId } = req.query;
  const comments = readCSV(COMMENTS_FILE);
  const filtered = comments.filter(c => c.postId === postId);
  res.json(filtered);
});

app.post('/comments', (req, res) => {
  const { postId, author, content } = req.body;
  const comments = readCSV(COMMENTS_FILE);
  
  const lastId = comments.length > 0 ? Math.max(...comments.map(c => parseInt(c.id))) : 0;
  const newId = lastId + 1;
  const createdAt = new Date().toISOString().split('T')[0];
  const safeContent = content.replace(/,/g, ' ');

  const newRow = `\n${newId},${postId},${author},${safeContent},${createdAt}`;
  fs.appendFileSync(COMMENTS_FILE, newRow);
  res.json({ success: true });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});