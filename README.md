# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 내용 수정

이름, 소개, 사진, 링크는 `src/data/profile.ts`에서 수정합니다.

## 클릭 수 집계

`.env.example`을 `.env.local`로 복사하고 `MONGODB_URI`에 MongoDB Atlas 연결 문자열을 넣습니다.
클릭 수는 `linknamu` 데이터베이스의 `clicks` 컬렉션에 링크별로 저장됩니다.
값이 없으면 링크 이동은 되지만 클릭 수는 저장되지 않습니다.
