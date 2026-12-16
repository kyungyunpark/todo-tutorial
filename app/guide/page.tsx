import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 · todo",
  description: "Todo 앱 사용법 안내",
}

const SECTIONS: { title: string; items: React.ReactNode[] }[] = [
  {
    title: "할 일 추가",
    items: [
      "입력창에 할 일을 적고 Enter를 누르면 목록 맨 위에 추가됩니다.",
      "추가하면 필터가 자동으로 '전체'로 돌아갑니다.",
    ],
  },
  {
    title: "완료 표시와 수정",
    items: [
      "체크박스를 눌러 완료/미완료를 전환합니다.",
      "할 일 텍스트를 더블클릭하면 수정할 수 있습니다. Enter 또는 바깥 클릭으로 저장, Esc로 취소합니다.",
      "수정 중 내용을 모두 지우면 원래 텍스트가 유지됩니다.",
    ],
  },
  {
    title: "삭제",
    items: [
      "항목 오른쪽 휴지통 아이콘으로 하나씩 삭제합니다.",
      "완료한 항목이 있으면 '완료한 일 지우기' 버튼으로 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "필터",
    items: ["'전체', '진행중', '완료' 탭으로 보이는 항목을 고릅니다."],
  },
  {
    title: "저장과 테마",
    items: [
      "할 일은 이 브라우저(localStorage)에 저장되며, 다른 탭에서 바꾼 내용도 반영됩니다.",
      <>
        입력창 밖에서{" "}
        <kbd className="rounded border px-1 font-mono text-xs">D</kbd> 키를
        누르면 라이트/다크 테마가 바뀝니다.
      </>,
    ],
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex items-baseline justify-between">
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:underline"
        >
          ← 할 일로 돌아가기
        </Link>
      </div>
      {SECTIONS.map(({ title, items }) => (
        <section key={title} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
