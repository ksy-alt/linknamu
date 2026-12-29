import { Suspense } from "react";
import { getClickCounts } from "@/lib/clicks";

async function CurrentCount({ id }: { id: string }) {
  const counts = await getClickCounts();
  return `${(counts[id] ?? 0).toLocaleString("ko-KR")}회`;
}

// 데이터를 받기 전에는 "0회"를 보여주고, 받으면 실제 값으로 바뀝니다.
export default function ClickCount({ id }: { id: string }) {
  return (
    <span className="justify-self-end text-xs font-normal text-muted tabular-nums">
      <Suspense fallback="0회">
        <CurrentCount id={id} />
      </Suspense>
    </span>
  );
}
