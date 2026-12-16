# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 1. 준비물

| 도구                            | 버전                            | 확인 명령       |
| ------------------------------- | ------------------------------- | --------------- |
| [Git](https://git-scm.com/)     | 최신 버전                       | `git --version` |
| [Node.js](https://nodejs.org/)  | 20.9 이상 (Next.js 16 요구사항) | `node -v`       |
| [bun](https://bun.sh/)          | 1.3.6 이상                      | `bun -v`        |

bun이 없다면 설치합니다. 설치한 뒤에는 터미널을 새로 열어야 `bun` 명령이 잡힙니다.

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash
```

```powershell
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

### 2. 저장소 받기

```bash
git clone https://github.com/kyungyunpark/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Ready` 가 뜨면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. "내 할 일" 화면이 보이면 성공입니다. 서버는 터미널에서 `Ctrl + C` 로 끕니다.

> 3000번 포트가 이미 쓰이고 있으면 Next.js가 다른 포트(예: 3001)로 열고 터미널에 그 주소를 보여 줍니다.

### 5. 설치 확인 (선택)

새 터미널에서 실행합니다.

```bash
bun run test       # 테스트 (vitest)
bun run lint       # ESLint
bun run typecheck  # 타입 검사
```

> `bun test` 가 아니라 `bun run test` 로 실행하세요. `bun test` 는 bun 자체 테스트 러너를 띄워서 이 프로젝트의 vitest 설정을 쓰지 않습니다.

### 자주 쓰는 스크립트

```bash
bun dev            # 개발 서버
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (build 먼저)
bun run test       # 테스트 한 번 실행
bun run test:watch # 테스트 감시 모드
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run format     # Prettier 포맷팅
```

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
