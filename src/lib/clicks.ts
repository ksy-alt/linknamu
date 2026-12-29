import { MongoClient } from "mongodb";
import { connection } from "next/server";
import { cache } from "react";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

// 개발 중 코드가 다시 로드되어도 연결이 계속 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

function getClicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  return globalForMongo.mongoClient.db("linknamu").collection<ClickDoc>("clicks");
}

/**
 * 모든 링크의 클릭 수를 한 번에 가져옵니다.
 * cache() 덕분에 카드마다 호출해도 DB 조회는 페이지 요청당 한 번만 실행됩니다.
 */
export const getClickCounts = cache(async (): Promise<Record<string, number>> => {
  // 빌드 시점의 값으로 고정되지 않고 페이지를 열 때마다 조회하게 합니다.
  await connection();

  try {
    const docs = await getClicksCollection()?.find().toArray();
    return Object.fromEntries((docs ?? []).map((doc) => [doc._id, doc.count]));
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return {};
  }
});

export async function recordClick(linkId: string): Promise<void> {
  const clicks = getClicksCollection();
  if (!clicks) {
    console.warn("MONGODB_URI가 없어 클릭 수를 저장하지 않았습니다.");
    return;
  }

  await clicks.updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
    { upsert: true },
  );
}
