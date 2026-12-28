export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 마세요. (바꾸면 0부터 다시 집계됩니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public 폴더 기준 경로 (예: "/profile.jpg"). null이면 이름 첫 글자를 표시합니다. */
  image: string | null;
};

export const profile: Profile = {
  name: "kang ho sang",
  bio: "더 나은 세상을 위해 항상 노력합니다",
  image: null,
};

// TODO: 예시 주소입니다. 본인의 주소로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "instagram", title: "Instagram", url: "https://www.instagram.com/" },
  { id: "youtube", title: "YouTube", url: "https://www.youtube.com/" },
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/" },
];
