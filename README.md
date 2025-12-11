# 게시판 만들기 프로젝트

## 📋 프로젝트 개요
React + Express를 활용한 풀스택 게시판 웹 애플리케이션입니다.
CSV 파일을 데이터베이스로 사용하며, 회원가입/로그인, 게시글 CRUD, 댓글, 검색 기능을 제공합니다.

---

## 🛠 기술 스택

### Frontend
- **React 18.2.0** - UI 라이브러리
- **React Router DOM 6.20.0** - 클라이언트 사이드 라우팅
- **Vite 5.0.0** - 빌드 도구 및 개발 서버

### Backend
- **Node.js 25.2.1** - 런타임 환경
- **Express 4.18.2** - 웹 프레임워크
- **bcrypt 5.1.1** - 비밀번호 해싱
- **cors 2.8.5** - CORS 처리

### 데이터베이스
- **CSV 파일** - 경량 데이터 저장소
  - `users.csv` - 사용자 정보
  - `posts.csv` - 게시글 정보
  - `comments.csv` - 댓글 정보

---

## 📁 프로젝트 구조

```
Web_Final/
├── src/
│   ├── pages/
│   │   ├── Login.jsx          # 로그인 페이지
│   │   ├── Signup.jsx         # 회원가입 페이지
│   │   ├── BoardList.jsx      # 게시글 목록 페이지
│   │   ├── BoardDetail.jsx    # 게시글 상세 페이지
│   │   └── BoardWrite.jsx     # 게시글 작성 페이지
│   ├── App.jsx                # 메인 앱 컴포넌트
│   ├── App.css                # 전역 스타일
│   ├── main.jsx               # 진입점
│   └── index.css              # 기본 스타일
├── server.js                  # Express 백엔드 서버
├── users.csv                  # 사용자 데이터
├── posts.csv                  # 게시글 데이터
├── comments.csv               # 댓글 데이터
├── package.json               # 프로젝트 설정
├── vite.config.js             # Vite 설정
└── index.html                 # HTML 템플릿
```

---

## 🚀 실행 방법

### 1. 필수 사전 설치
- **Node.js** (v18 이상)
- **npm** (Node.js와 함께 설치됨)

### 2. 의존성 설치
```bash
cd Web_Final
npm install
```

### 3. 서버 실행

#### 백엔드 서버 실행 (포트 3000)
```bash
npm run server
# 또는
node server.js
```

#### 프론트엔드 개발 서버 실행 (포트 5173)
새 터미널을 열고:
```bash
npm run dev
```

### 4. 브라우저 접속
```
http://localhost:5173
```

---

## 📡 API 명세

### Base URL
```
http://localhost:3000
```

### 1. 인증 API

#### 회원가입
```http
POST /adduser
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

**응답 (성공)**
```json
{
  "message": "가입 성공"
}
```

**응답 (실패 - 중복 사용자)**
```json
{
  "error": "이미 존재하는 ID"
}
```

#### 로그인
```http
POST /login
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

**응답 (성공)**
```json
{
  "message": "로그인 성공",
  "username": "testuser"
}
```

**응답 (실패)**
```json
{
  "error": "비밀번호 불일치"
}
```

---

### 2. 게시글 API

#### 게시글 목록 조회
```http
GET /posts
```

**응답**
```json
[
  {
    "id": "1",
    "title": "첫 번째 게시글",
    "content": "게시글 내용입니다.",
    "author": "testuser",
    "createdAt": "2024-12-10"
  }
]
```

#### 게시글 검색
```http
GET /posts?keyword=검색어
```

**예시**
```
GET /posts?keyword=React
```

#### 게시글 상세 조회
```http
GET /posts/:id
```

**예시**
```
GET /posts/1
```

**응답**
```json
{
  "id": "1",
  "title": "첫 번째 게시글",
  "content": "게시글 내용입니다.",
  "author": "testuser",
  "createdAt": "2024-12-10"
}
```

#### 게시글 작성
```http
POST /posts
Content-Type: application/json

{
  "title": "새 게시글",
  "content": "게시글 내용",
  "author": "testuser"
}
```

**응답**
```json
{
  "success": true
}
```

#### 게시글 수정
```http
PUT /posts/:id
Content-Type: application/json

{
  "title": "수정된 제목",
  "content": "수정된 내용"
}
```

**응답**
```json
{
  "success": true
}
```

#### 게시글 삭제
```http
DELETE /posts/:id
```

**예시**
```
DELETE /posts/1
```

**응답**
```json
{
  "success": true
}
```

---

### 3. 댓글 API

#### 댓글 목록 조회
```http
GET /comments?postId=1
```

**응답**
```json
[
  {
    "id": "1",
    "postId": "1",
    "author": "testuser",
    "content": "좋은 글이네요!",
    "createdAt": "2024-12-10"
  }
]
```

#### 댓글 작성
```http
POST /comments
Content-Type: application/json

{
  "postId": "1",
  "author": "testuser",
  "content": "댓글 내용입니다."
}
```

**응답**
```json
{
  "success": true
}
```

---

## ✨ 주요 기능

### 필수 구현 기능

#### 1. 게시판 글 CRUD ✅
- **Create**: 로그인 후 게시글 작성
- **Read**: 게시글 목록 조회 및 상세 보기
- **Update**: 게시글 수정 API 구현
- **Delete**: 게시글 삭제 기능

#### 2. 로그인/회원가입 (비밀번호 해시) ✅
- **bcrypt** 라이브러리를 사용한 비밀번호 해싱 (salt rounds: 10)
- 회원가입 시 비밀번호 암호화 저장
- 로그인 시 해시 비교를 통한 인증

#### 3. 로딩/에러/성공 로그 표시 ✅
- 🔄 **로딩 중**: 데이터 fetch 중 표시
- ⚠️ **에러**: 요청 실패 시 에러 메시지 표시
- ✅ **성공**: 데이터 로드 완료 시 성공 메시지 표시

### 추가 구현 기능

#### 4. 댓글 기능 ✅
- 게시글별 댓글 작성 및 조회
- 작성자, 내용, 작성일 표시
- 실시간 댓글 목록 업데이트

#### 5. 검색 기능 ✅
- 게시글 제목 기준 검색
- 검색어 입력 후 필터링된 결과 표시
- URL 파라미터를 통한 검색 구현

---

## 🎨 화면 구성

### 1. 로그인/회원가입
- 로그인 페이지: 아이디, 비밀번호 입력
- 회원가입 페이지: 아이디, 비밀번호, 비밀번호 확인
- 로그인하지 않으면 글쓰기 불가

### 2. 게시판 목록
- 게시글 번호, 제목, 작성자, 작성일 표시
- 검색 폼 (제목 검색)
- 로딩/에러/성공 상태 표시
- 글쓰기 버튼

### 3. 게시글 상세
- 제목, 내용, 작성자, 작성일 표시
- 목록/삭제 버튼
- 댓글 목록 및 작성 폼

### 4. 게시글 작성
- 제목, 내용 입력 폼
- 로그인 체크 (미로그인 시 로그인 페이지로 리다이렉트)

---

## 🔒 보안 기능

1. **비밀번호 해싱**: bcrypt를 사용한 단방향 암호화
2. **로그인 상태 관리**: localStorage를 통한 클라이언트 상태 관리
3. **입력 검증**: 회원가입 시 중복 사용자 체크
4. **CSV 인젝션 방지**: 쉼표(,) 제거 처리

---

## 📝 데이터 구조

### users.csv
```csv
username,password
admin,$2b$10$hashedPasswordExample...
```

### posts.csv
```csv
id,title,content,author,createdAt
1,환영합니다,게시판이 오픈되었습니다.,admin,2024-12-10
```

### comments.csv
```csv
id,postId,author,content,createdAt
1,1,admin,첫 댓글입니다!,2024-12-10
```

---

## 🐛 트러블슈팅

### 문제 1: 서버가 실행되지 않음
**해결**: CSV 파일에 헤더가 있는지 확인
```bash
echo "username,password" > users.csv
echo "id,title,content,author,createdAt" > posts.csv
echo "id,postId,author,content,createdAt" > comments.csv
```

### 문제 2: 게시글 번호가 NaN으로 표시
**해결**: `parseInt(p.id) || 0` 사용하여 빈 값 처리

### 문제 3: CORS 에러
**해결**: 서버에서 `cors` 미들웨어 사용

---

## 📦 배포 방법

### 프로덕션 빌드
```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

### 프로덕션 서버 실행
```bash
# 백엔드
NODE_ENV=production node server.js

# 프론트엔드 (정적 파일 서빙)
npm run preview
```

---

## 👥 개발자 정보

- **개발 기간**: 2024.12.10 - 2024.12.11
- **개발 인원**: 1명
- **개발 환경**: macOS, VS Code, Node.js 25.2.1

---

## 📄 라이센스

이 프로젝트는 학습 목적으로 제작되었습니다.
