import { after } from "next/server";
import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/click/[id]">,
) {
  const { id } = await params;
  const link = links.find((item) => item.id === id);
  if (!link) {
    return new Response("존재하지 않는 링크입니다.", { status: 404 });
  }

  // 응답을 보낸 뒤 기록하므로, DB가 느리거나 실패해도 이동은 막히지 않습니다.
  after(async () => {
    try {
      await recordClick(link.id);
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
    }
  });

  return new Response(null, {
    status: 302,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
