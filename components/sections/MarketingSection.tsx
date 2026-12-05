import { getSectionById } from "@/lib/sections";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import CtaLink from "@/components/ui/CtaLink";

const section = getSectionById("marketing");

export default function MarketingSection() {
  return (
    <SectionShell
      section={section}
      title="Selected Works / Marketing Portfolio"
      lead="Digital marketing, social content, and campaigns for Triply."
      note="Marketing Executive · 21 November 2026 — Present"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="caption-mono text-brass">Creative focus</p>
          <h2 className="mt-5 font-display text-3xl text-ivory">
            Connecting Triply with its community.
          </h2>
          <p className="mt-6 leading-relaxed text-bone">
            Marketing campaigns, promotional videos, reels, and carousel
            designs that support the Triply app and local guide services.
          </p>
          <p className="mt-4 leading-relaxed text-fog">
            Instagram, Facebook, TikTok, YouTube, and X.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={60}>
          <div className="border border-hairline bg-ivory/[0.03] p-6 sm:p-10">
            <p className="caption-mono text-brass">Selected works</p>
            <h2 className="mt-5 font-display text-3xl text-ivory">
              Work samples coming soon
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-bone">
              A selection of reels, promotional videos, carousel designs,
              and campaigns will be shared here.
            </p>
            <div className="mt-8">
              <CtaLink href="/experience" variant="ghost">
                View experience
              </CtaLink>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
