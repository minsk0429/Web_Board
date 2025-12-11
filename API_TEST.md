# API 테스트 예시

이 파일은 API를 테스트할 수 있는 curl 명령어 예시를 제공합니다.

---

## 🔧 사전 준비

1. 백엔드 서버가 실행 중이어야 합니다: `npm run server`
2. 터미널 또는 명령 프롬프트에서 실행하세요

---

## 1. 회원가입 API 테스트

### 성공 케이스
```bash
curl -X POST http://localhost:3000/adduser \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test1234"}'
```

**예상 응답:**
```json
{"message":"가입 성공"}
```

### 실패 케이스 (중복 사용자)
```bash
curl -X POST http://localhost:3000/adduser \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test1234"}'
```

**예상 응답:**
```json
{"error":"이미 존재하는 ID"}
```

---

## 2. 로그인 API 테스트

### 성공 케이스
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test1234"}'
```

**예상 응답:**
```json
{"message":"로그인 성공","username":"testuser"}
```

### 실패 케이스 (잘못된 비밀번호)
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"wrongpassword"}'
```

**예상 응답:**
```json
{"error":"비밀번호 불일치"}
```

---

## 3. 게시글 목록 조회

### 전체 목록
```bash
curl http://localhost:3000/posts
```

**예상 응답:**
```json
[
  {
    "id":"1",
    "title":"첫 번째 게시글",
    "content":"게시글 내용입니다.",
    "author":"testuser",
    "createdAt":"2024-12-10"
  }
]
```

### 검색 (키워드: React)
```bash
curl "http://localhost:3000/posts?keyword=React"
```

---

## 4. 게시글 상세 조회

```bash
curl http://localhost:3000/posts/1
```

**예상 응답:**
```json
{
  "id":"1",
  "title":"첫 번째 게시글",
  "content":"게시글 내용입니다.",
  "author":"testuser",
  "createdAt":"2024-12-10"
}
```

---

## 5. 게시글 작성

```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title":"새로운 게시글",
    "content":"이것은 테스트 게시글입니다.",
    "author":"testuser"
  }'
```

**예상 응답:**
```json
{"success":true}
```

---

## 6. 게시글 수정

```bash
curl -X PUT http://localhost:3000/posts/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title":"수정된 제목",
    "content":"수정된 내용입니다."
  }'
```

**예상 응답:**
```json
{"success":true}
```

---

## 7. 게시글 삭제

```bash
curl -X DELETE http://localhost:3000/posts/1
```

**예상 응답:**
```json
{"success":true}
```

---

## 8. 댓글 목록 조회

```bash
curl "http://localhost:3000/comments?postId=1"
```

**예상 응답:**
```json
[
  {
    "id":"1",
    "postId":"1",
    "author":"testuser",
    "content":"좋은 글이네요!",
    "createdAt":"2024-12-10"
  }
]
```

---

## 9. 댓글 작성

```bash
curl -X POST http://localhost:3000/comments \
  -H "Content-Type: application/json" \
  -d '{
    "postId":"1",
    "author":"testuser",
    "content":"댓글 내용입니다."
  }'
```

**예상 응답:**
```json
{"success":true}
```

---

## 🧪 통합 테스트 시나리오

### 전체 플로우 테스트
```bash
# 1. 회원가입
curl -X POST http://localhost:3000/adduser \
  -H "Content-Type: application/json" \
  -d '{"username":"demo","password":"demo1234"}'

# 2. 로그인
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo","password":"demo1234"}'

# 3. 게시글 작성
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"데모 게시글","content":"테스트 내용","author":"demo"}'

# 4. 게시글 목록 조회
curl http://localhost:3000/posts

# 5. 댓글 작성 (게시글 ID가 2라고 가정)
curl -X POST http://localhost:3000/comments \
  -H "Content-Type: application/json" \
  -d '{"postId":"2","author":"demo","content":"테스트 댓글"}'

# 6. 댓글 조회
curl "http://localhost:3000/comments?postId=2"

# 7. 검색
curl "http://localhost:3000/posts?keyword=데모"
```

---

## 📊 Postman 컬렉션

Postman을 사용하는 경우, 다음 JSON을 import하세요:

```json
{
  "info": {
    "name": "게시판 API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "회원가입",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"username\":\"testuser\",\"password\":\"test1234\"}"
        },
        "url": "http://localhost:3000/adduser"
      }
    },
    {
      "name": "로그인",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"username\":\"testuser\",\"password\":\"test1234\"}"
        },
        "url": "http://localhost:3000/login"
      }
    },
    {
      "name": "게시글 목록",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/posts"
      }
    },
    {
      "name": "게시글 작성",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"title\":\"테스트\",\"content\":\"내용\",\"author\":\"testuser\"}"
        },
        "url": "http://localhost:3000/posts"
      }
    }
  ]
}
```

---

## 💡 Windows 사용자를 위한 팁

Windows에서 curl 사용 시 따옴표를 다음과 같이 변경하세요:

```bash
# 원본 (macOS/Linux)
curl -d '{"username":"test"}'

# Windows (PowerShell)
curl -d '{\"username\":\"test\"}'

# Windows (CMD)
curl -d "{\"username\":\"test\"}"
```

또는 PowerShell에서 `Invoke-RestMethod` 사용:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/posts" -Method GET

Invoke-RestMethod -Uri "http://localhost:3000/adduser" -Method POST `
  -ContentType "application/json" `
  -Body '{"username":"test","password":"1234"}'
```
