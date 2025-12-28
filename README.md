# 김민수 - 자기소개 페이지

보라색 그라데이션과 모던한 애니메이션을 적용한 자기소개 포트폴리오 페이지입니다.

## 🚀 GitHub Pages 배포 방법

### 1단계: GitHub 저장소 생성

1. [GitHub](https://github.com)에 로그인
2. 우측 상단의 **+** 버튼 클릭 → **New repository** 선택
3. 저장소 이름 입력 (예: `introduce` 또는 `portfolio`)
4. **Public** 선택 (GitHub Pages는 Public 저장소에서 무료)
5. **Initialize this repository with a README** 체크 해제 (이미 파일이 있으므로)
6. **Create repository** 클릭

### 2단계: 로컬에서 Git 초기화 및 파일 업로드

터미널(또는 PowerShell)에서 프로젝트 폴더로 이동 후 다음 명령어 실행:

```bash
# Git 저장소 초기화
git init

# 모든 파일 추가
git add .

# 첫 커밋 생성
git commit -m "Initial commit: 자기소개 페이지"

# GitHub 저장소 연결 (YOUR_USERNAME과 YOUR_REPO_NAME을 실제 값으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 메인 브랜치로 이름 변경 (필요한 경우)
git branch -M main

# GitHub에 푸시
git push -u origin main
```

### 3단계: GitHub Pages 활성화

1. GitHub 저장소 페이지로 이동
2. 상단 메뉴에서 **Settings** 클릭
3. 왼쪽 사이드바에서 **Pages** 클릭
4. **Source** 섹션에서:
   - **Branch** 선택: `main`
   - **Folder** 선택: `/ (root)`
5. **Save** 클릭

### 4단계: 사이트 확인

몇 분 후 다음 URL로 접속:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

예: `https://tgifi.github.io/introduce/`

## 📁 파일 구조

```
introduce/
├── index.html          # 메인 HTML 파일
├── style.css           # 스타일시트
├── script.js           # JavaScript 파일
├── P.png              # 프로필 사진
└── README.md          # 이 파일
```

## 🎨 주요 기능

- ✨ 보라색 그라데이션 디자인
- 🎭 부드러운 애니메이션 효과
- 📱 반응형 디자인 (모바일/태블릿/데스크톱)
- 🔒 우클릭 방지 기능
- 🖼️ 프로필 이미지 통합

## 🔧 커스터마이징

- `style.css`에서 색상 및 스타일 수정
- `index.html`에서 내용 수정
- `script.js`에서 애니메이션 및 기능 수정

## 📝 업데이트 방법

파일 수정 후:

```bash
git add .
git commit -m "업데이트 내용 설명"
git push
```

GitHub Pages는 자동으로 업데이트됩니다 (몇 분 소요).

## 💡 팁

- 커스텀 도메인을 사용하려면 Settings > Pages에서 설정 가능
- HTTPS는 자동으로 활성화됨
- 저장소를 Private으로 변경하면 GitHub Pages 무료 기능 사용 불가

