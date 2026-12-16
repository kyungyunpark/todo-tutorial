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

### 1. 필요한 도구 설치

| 도구 | 버전 | 확인 명령 |
| --- | --- | --- |
| Git | 최신 버전 | `git --version` |
| Node.js | 20.9 이상 (LTS 권장) | `node --version` |
| bun | 1.3.6 이상 | `bun --version` |

Next.js 16은 bun으로 실행하더라도 내부적으로 Node.js를 사용하므로 Node.js도 함께 설치해야 합니다.

bun이 없다면 아래 명령으로 설치한 뒤 **터미널을 새로 열어** `bun --version`이 나오는지 확인하세요. (자세한 방법: https://bun.sh/docs/installation)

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

> **Windows 사용자**: 이 프로젝트는 Prettier 설정상 줄바꿈을 LF로 씁니다. Git의 `core.autocrlf`가 `true`(Windows 기본값)이면 파일이 CRLF로 받아져서, 나중에 `bun run format`을 실행했을 때 내용은 그대로인데 거의 모든 파일이 수정됨으로 표시됩니다. clone할 때 아래처럼 받으면 이 문제를 피할 수 있습니다.
>
> ```powershell
> git clone -c core.autocrlf=input https://github.com/kyungyunpark/todo-tutorial.git
> ```

### 3. 의존성 설치

```bash
bun install
```

`bun.lock`에 적힌 버전 그대로 `node_modules`에 설치됩니다. 별도의 환경 변수(`.env`) 설정은 필요 없습니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Ready`가 출력되면 브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다. "내 할 일" 화면이 보이면 준비가 끝났습니다. 서버를 끄려면 터미널에서 `Ctrl + C`를 누릅니다.

> 3000번 포트를 이미 다른 프로그램이 쓰고 있으면 Next.js가 3001처럼 다른 포트로 띄웁니다. 터미널에 출력된 `Local:` 주소를 확인하세요.

### 5. 잘 동작하는지 확인 (선택)

```bash
bun run test       # Vitest 테스트 실행
bun run lint       # ESLint
bun run typecheck  # 타입 검사 (tsc --noEmit)
```

### 자주 쓰는 스크립트

```bash
bun dev            # 개발 서버 (http://localhost:3000)
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (먼저 build 필요)
bun run test       # 테스트 한 번 실행
bun run test:watch # 파일이 바뀔 때마다 테스트 다시 실행
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run format     # Prettier 포맷팅
```

> `bun run start`는 `bun dev`와 달리 3000번 포트가 사용 중이면 다른 포트로 넘어가지 않고 `EADDRINUSE` 에러로 종료됩니다. 이때는 `bun run start -- -p 3001`처럼 포트를 직접 지정하세요.

> `bun test`가 아니라 `bun run test`로 실행해야 합니다. `bun test`는 bun 자체 테스트 러너를 실행해서 이 프로젝트의 Vitest 설정을 쓰지 않습니다.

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
