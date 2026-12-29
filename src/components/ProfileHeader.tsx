import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, bio, image }: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="size-32 rounded-full bg-white object-cover shadow-[0_18px_40px_-12px_rgb(150_85_50/0.45),0_4px_10px_rgb(150_85_50/0.12)] ring-4 ring-white/80"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex size-32 items-center justify-center rounded-full bg-white text-5xl font-semibold text-foreground shadow-[0_18px_40px_-12px_rgb(150_85_50/0.45),0_4px_10px_rgb(150_85_50/0.12)] ring-4 ring-white/80"
        >
          {name.charAt(0).toUpperCase()}
        </div>
      )}
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-2.5 break-keep text-[0.95rem] leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
