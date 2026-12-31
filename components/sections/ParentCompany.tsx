import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/lib/company";
import { getProjectBySlug } from "@/lib/projects";

const SCREENS = [
  {
    src: "/images/kollywood-games/home.jpg",
    alt: "Kollywood Games home screen with four ways to play",
    width: 736,
    height: 1670,
    className: "mt-12 lg:mt-20",
  },
  {
    src: "/images/kollywood-games/match.jpg",
    alt: "A movie scene with four movie names to choose from",
    width: 796,
    height: 1796,
    className: "",
  },
  {
    src: "/images/kollywood-games/play-with-friends.jpg",
    alt: "Inviting a friend to a match with a code or WhatsApp",
    width: 736,
    height: 1670,
    className: "mt-12 lg:mt-20",
  },
];

export function ParentCompany() {
  const { parent } = company;
  const storeUrl = getProjectBySlug(parent.product.slug)?.storeUrl;

  return (
    <section id="parent-company" data-theme="dark" className="overflow-hidden bg-ink">
      <Container className="flex flex-col gap-12 pt-18 lg:flex-row lg:items-center lg:gap-20 lg:pt-0">
        <div className="flex flex-col gap-8 lg:w-1/2 lg:py-30">
          <div className="flex flex-col gap-4 lg:gap-5">
            <h2 className="text-32 font-extrabold text-white lg:text-48">{parent.title}</h2>
            <p className="text-16 leading-155 text-muted-dark lg:text-18">{parent.text}</p>
          </div>
          <div className="flex flex-col gap-3 border-t border-line-dark pt-8">
            <h3 className="text-22 font-extrabold text-white lg:text-26">{parent.product.title}</h3>
            <p className="text-16 leading-155 text-muted-dark lg:text-18">{parent.product.text}</p>
          </div>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            {storeUrl && (
              <Button href={storeUrl} isExternal width="fullOnMobile">
                Get it on Google Play
              </Button>
            )}
            <Button href={parent.url} isExternal variant="onDark" width="fullOnMobile">
              Visit Website
            </Button>
          </div>
        </div>
        <ul className="grid h-80 grid-cols-3 gap-3 lg:h-160 lg:flex-1 lg:gap-5 lg:pt-20">
          {SCREENS.map((screen) => (
            <li key={screen.src} className={screen.className}>
              <Image
                src={screen.src}
                alt={screen.alt}
                width={screen.width}
                height={screen.height}
                sizes="(min-width: 1024px) 190px, 30vw"
                className="w-full rounded-card border border-line-dark"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
