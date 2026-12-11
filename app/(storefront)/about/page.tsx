import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, HeartHandshake, Leaf, ShieldCheck, Users } from "lucide-react";
import { IMG, avatarImages } from "@/lib/images";
import { brands, vendors } from "@/data";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "VÉNTRA is a multi-vendor marketplace for considered objects, independent ateliers and lasting design. This is why it exists and how it works.",
};

const values = [
  { icon: BadgeCheck, title: "Vetted in person", text: "Every vendor is visited, asked and verified before a single piece is listed. The badge means something." },
  { icon: Users, title: "Small by design", text: "Eighteen brands, not eighteen thousand. The index should be readable in one sitting." },
  { icon: HeartHandshake, title: "The maker gets paid", text: "Vendors set their prices, run their stores and receive their own payouts. The marketplace takes a published commission." },
  { icon: Leaf, title: "Repair before replace", text: "Objects are chosen to last, and the return policy is built around keeping them, not discarding them." },
];

const team = [
  { name: "Camille Aubert", role: "Founder & buying desk", avatar: avatarImages[0] },
  { name: "Maya Chen", role: "Editorial director", avatar: avatarImages[2] },
  { name: "Noor Kapoor", role: "Maker partnerships", avatar: avatarImages[4] },
  { name: "Jonas Weiss", role: "Marketplace engineering", avatar: avatarImages[1] },
];

const timeline = [
  { year: "2024", title: "A rail of clothes", text: "Camille starts selling unsold atelier pieces from a single rail in the 11th arrondissement." },
  { year: "2025", title: "The first dozen", text: "Twelve makers agree to a shared standard: own your storefront, answer your customers, publish your policies." },
  { year: "2026", title: "VÉNTRA opens", text: "The marketplace launches with three experiences, one checkout and a simple promise: consider everything." },
];

export default function AboutPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>About VÉNTRA · Est. 2026</span>
              <h1 className={styles.title}>A marketplace of <span>considered things</span>.</h1>
              <p className={styles.lead}>
                We bring together independent ateliers who still answer their own emails, and the objects worth
                keeping. One checkout, many makers, no algorithm deciding what deserves to be seen.
              </p>
              <div className={styles.heroActions}>
                <ButtonLink href="/shop">Shop the marketplace</ButtonLink>
                <Link href="/vendors" className={styles.textLink}>Meet the vendors <ArrowRight size={13} /></Link>
              </div>
            </div>
            <figure className={styles.heroMedia}>
              <Image src={IMG.campaign4} alt="Independent fashion studio editorial" fill sizes="(max-width: 900px) 100vw, 45vw" className={styles.cover} priority />
              <figcaption>
                <span>Fig. 01</span>
                <span>The studio floor · Paris</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      <section className={`${styles.section} ${styles.manifesto}`}>
        <div className={`container ${styles.manifestoInner}`}>
          <span className={styles.sectionIndex}>01 / The idea</span>
          <div>
            <p className={styles.manifestoText}>
              The internet made everything available. It did not make anything <em>easy to choose</em>.
            </p>
            <div className={styles.manifestoColumns}>
              <p>
                VÉNTRA is an attempt at a smaller kind of marketplace: fewer things, better explained, sold by the
                people who actually know them. Every vendor runs their own storefront and fulfils their own orders.
                We provide the shared checkout, the standards and the spotlight.
              </p>
              <p>
                No sponsored placements. No infinite feed. No drop-shipping with a borrowed story. If a piece is
                here, a person chose it, touched it, and can tell you where it came from.
              </p>
            </div>
            <dl className={styles.stats}>
              <div><dt>Vetted vendors</dt><dd>{vendors.length}</dd></div>
              <div><dt>Independent brands</dt><dd>{brands.length}</dd></div>
              <div><dt>Departments</dt><dd>09</dd></div>
              <div><dt>Countries</dt><dd>11</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.surface}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div><span className={styles.sectionIndex}>02 / What we keep</span><h2 className={styles.sectionTitle}>Four standards, <span>no exceptions</span>.</h2></div>
            <p className={styles.sectionNote}>They are not values on a wall. They are the reasons a vendor gets removed.</p>
          </div>
          <div className={styles.values}>
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className={styles.value}>
                  <span className={styles.valueTop}><Icon size={18} strokeWidth={1.5} /><span>{String(index + 1).padStart(2, "0")}</span></span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.split}`}>
          <figure className={styles.splitMedia}>
            <Image src={IMG.homeInterior} alt="Interior with considered objects" fill sizes="(max-width: 900px) 100vw, 45vw" className={styles.cover} />
          </figure>
          <div className={styles.splitCopy}>
            <span className={styles.sectionIndex}>03 / The middle</span>
            <h2 className={styles.sectionTitle}>The marketplace is the <span>middle</span>.</h2>
            <p>
              The customer and the maker should be the two ends of the transaction. We sit between them only to make
              it safe: one checkout, one place to see every suborder, one support team when something goes wrong.
            </p>
            <p>
              Vendors keep their names, their customers and their returns. The marketplace keeps the standard.
              That is the whole architecture.
            </p>
            <Link href="/vendors" className={styles.textLink}>Read the vendor directory <ArrowUpRight size={13} /></Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.surface}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div><span className={styles.sectionIndex}>04 / How it got here</span><h2 className={styles.sectionTitle}>Short history, <span>long patience</span>.</h2></div>
          </div>
          <div className={styles.timeline}>
            {timeline.map((entry) => (
              <div key={entry.year} className={styles.timelineItem}>
                <span className={styles.timelineYear}>{entry.year}</span>
                <div><strong>{entry.title}</strong><p>{entry.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div><span className={styles.sectionIndex}>05 / The people</span><h2 className={styles.sectionTitle}>Small team, <span>real names</span>.</h2></div>
            <p className={styles.sectionNote}>San Francisco & Paris · Reachable at care@ventra.example.com</p>
          </div>
          <div className={styles.team}>
            {team.map((member) => (
              <div key={member.name} className={styles.member}>
                <span className={styles.memberAvatar}><Image src={member.avatar} alt="" fill sizes="80px" className={styles.cover} /></span>
                <strong>{member.name}</strong>
                <span>{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <span className={styles.sectionIndex}>The next chapter</span>
            <h2>Come look around.</h2>
            <p>Eighteen brands, twelve vendors, and a catalogue small enough to read.</p>
          </div>
          <div className={styles.ctaActions}>
            <ButtonLink href="/shop" variant="inverse" size="lg">Shop the marketplace <ArrowRight size={15} /></ButtonLink>
            <ButtonLink href="/become-a-vendor" variant="outline" size="lg">Become a vendor <ArrowUpRight size={14} /></ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
