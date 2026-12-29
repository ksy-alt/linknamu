import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-7 py-16 sm:px-6 sm:py-24">
      <ProfileHeader {...profile} />
      <nav aria-label="링크 목록" className="mt-12">
        <ul className="flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard id={link.id} title={link.title} redPlayIcon={link.redPlayIcon} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
