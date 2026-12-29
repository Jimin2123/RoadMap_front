# 길라JOB 프론트엔드

이력서를 바탕으로 역량을 진단하고 자격증과 채용공고를 추천하는 서비스의 화면입니다. 서버는 별도 저장소인 [roadMap_backend](https://github.com/Jimin2123/roadMap_backend)에 있습니다.

## 설치 및 실행

### 1. 준비물

- Node.js 20 또는 22 이상
- 실행 중인 백엔드 서버. **먼저 [백엔드 README](https://github.com/Jimin2123/roadMap_backend#readme)를 따라 `http://localhost:8080` 에 서버를 켜 주세요.**

### 2. 받기

```bash
git clone https://github.com/Jimin2123/RoadMap_front.git
cd RoadMap_front
npm install
```

### 3. 설정 파일 만들기

프로젝트 최상위 폴더에 `.env` 파일을 만들고 아래 내용을 붙여 넣습니다. 이 파일은 Git에 올라가지 않습니다.

```properties
VITE_BACKEND_BASE_URL=http://localhost:8080
VITE_APP_SERVER_PORT=5173
VITE_APP_SERVER_OPEN=true
```

### 4. 켜기

```bash
npm run dev
```

브라우저에서 <http://localhost:5173> 을 열고 회원가입하면 바로 로그인됩니다. 가입할 때 주소는 검색 버튼으로 찾아 넣어야 합니다. 끌 때는 `Ctrl + C` 를 누릅니다.

### 써볼 수 있는 기능

| 기능 | API 키 |
| :--- | :--- |
| 회원가입, 로그인, 이력서 작성, 설정 | 필요 없음 |
| 메인 채용공고, 관심 채용 공고 | 사람인 |
| 청년 지원정책 | 온통청년 |
| 나의 역량 진단, 맞춤 채용 정보 | OpenAI(유료), NCS, 사람인, 커리어넷 |

키는 모두 백엔드의 `.env.dev` 에 넣습니다. 메인에 `공고 없음` 이 나오면 사람인 키가 없는 상태입니다.

### 그 밖의 명령

```bash
npm run build    # 타입 검사와 배포용 빌드
npm run lint     # 코드 검사
npm run preview  # 빌드 결과 미리보기
```

## 📁 Project Structure

This project follows a well-organized folder structure to maintain scalability and readability. Below is an overview of the directory structure:

```
📦 src
 ├── 📂 assets       # Static assets (images, icons, etc.)
 ├── 📂 components   # Reusable UI components
 ├── 📂 configs      # Configuration files (e.g., API settings, environment configs)
 ├── 📂 hooks        # Custom React hooks
 ├── 📂 layouts      # Layout components (e.g., Header, Sidebar, Footer)
 ├── 📂 middleware   # API and Redux middleware (e.g., auth, logging, error handling)
 ├── 📂 pages        # Page-level components
 ├── 📂 routes       # Application routing setup
 ├── 📂 services     # API calls and external service integrations
 ├── 📂 store        # State management (e.g., Recoil, Zustand, Redux)
 │    ├── 📂 slices  # Redux slices for state management
 ├── 📂 styles       # Global styles and theme configurations
 ├── 📂 types        # TypeScript type definitions
 ├── 📂 utils        # Utility functions and helpers
```

Each folder serves a specific purpose to enhance maintainability and scalability in the project. Keeping a modular approach helps in better organization and easier debugging.

## License Notice

This project uses icons from [Material Icons](https://fonts.google.com/icons), which are licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).

© Google LLC

일부 아이콘은 [Font Awesome](https://fontawesome.com)에서 제공되었습니다.
