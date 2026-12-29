import ClickCount from "@/components/ClickCount";
import type { LinkItem } from "@/data/profile";

// /api/click/[id]가 클릭을 기록한 뒤 실제 주소로 이동시킵니다.
// Route Handler로 가는 링크이므로 next/link가 아닌 <a>를 사용합니다.
export default function LinkCard({
  id,
  title,
  redPlayIcon,
}: Pick<LinkItem, "id" | "title" | "redPlayIcon">) {
  return (
    <a
      href={`/api/click/${id}`}
      target="_blank"
      rel="noopener nofollow"
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center font-medium shadow-[0_8px_24px_-10px_rgb(150_85_50/0.25),inset_0_1px_0_rgb(255_255_255/0.7)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground/60 motion-reduce:transform-none motion-reduce:transition-none"
    >
      {/* 제목은 가운데 열, 클릭 수는 오른쪽 열에 둡니다. */}
      <span className="col-start-2 inline-flex items-center justify-center">
        {redPlayIcon && (
          <span
            aria-hidden="true"
            className="mr-1.5 inline-flex h-4 w-5.5 items-center justify-center rounded bg-red-600"
          >
            <svg viewBox="0 0 10 10" className="size-2.5 fill-white">
              <path d="M2 1l7 4-7 4z" />
            </svg>
          </span>
        )}
        {title}
      </span>
      <ClickCount id={id} />
    </a>
  );
}
