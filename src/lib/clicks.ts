import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

// 개발 중 코드가 다시 로드되어도 연결이 계속 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

export async function recordClick(linkId: string): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI가 없어 클릭 수를 저장하지 않았습니다.");
    return;
  }

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  await globalForMongo.mongoClient
    .db("linknamu")
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
