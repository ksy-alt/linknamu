import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-12 sm:py-20">
      <ProfileHeader {...profile} />
      <nav aria-label="링크 목록" className="mt-8">
        <ul className="flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard id={link.id} title={link.title} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
