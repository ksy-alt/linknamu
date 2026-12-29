export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 마세요. (바꾸면 0부터 다시 집계됩니다) */
  id: string;
  title: string;
  /** 제목 앞에 유튜브 로고 모양의 빨간 재생 버튼을 표시합니다. */
  redPlayIcon?: boolean;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public 폴더 기준 경로 (예: "/profile.jpg"). null이면 이름 첫 글자를 표시합니다. */
  image: string | null;
};

export const profile: Profile = {
  name: "강호상",
  bio: "회계를 ai로 엮어냅니다",
  image: "/1번.jpg",
};

// TODO: 예시 주소입니다. 본인의 주소로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "instagram", title: "📸 Instagram", url: "https://www.instagram.com/" },
  { id: "youtube", title: "YouTube", url: "https://www.youtube.com/", redPlayIcon: true },
  { id: "github", title: "🐙 GitHub", url: "https://github.com/" },
  { id: "blog", title: "📝 블로그", url: "https://blog.naver.com/" },
];
