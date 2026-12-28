import type { LinkItem } from "@/data/profile";

// /api/click/[id]가 클릭을 기록한 뒤 실제 주소로 이동시킵니다.
// Route Handler로 가는 링크이므로 next/link가 아닌 <a>를 사용합니다.
export default function LinkCard({ id, title }: Pick<LinkItem, "id" | "title">) {
  return (
    <a
      href={`/api/click/${id}`}
      target="_blank"
      rel="noopener nofollow"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-foreground/20 px-5 py-3 text-center font-medium transition-colors hover:border-emerald-700 hover:bg-emerald-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      {title}
    </a>
  );
}
