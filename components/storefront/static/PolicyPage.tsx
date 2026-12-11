import Link from "next/link";
import { ArrowUpRight, LifeBuoy } from "lucide-react";
import type { PolicyDoc } from "@/lib/staticContent";
import { Breadcrumbs } from "@/components/ui/Primitives";
import styles from "./PolicyPage.module.css";

export function PolicyPage({ doc, slug }: { doc: PolicyDoc; slug: string }) {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help", href: "/help" }, { label: doc.title }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>{doc.kicker}</span>
              <h1 className={styles.title}>{doc.title}</h1>
              <p className={styles.description}>{doc.description}</p>
            </div>
            <div className={styles.updated}>
              <span>Last updated</span>
              <strong>{doc.updated}</strong>
              <span>{doc.sections.length} sections · ~{doc.sections.length * 2} min read</span>
            </div>
          </div>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.toc} aria-label="On this page">
          <span className={styles.tocTitle}>On this page</span>
          <ol>
            {doc.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>
              </li>
            ))}
          </ol>
          <div className={styles.helpCard}>
            <LifeBuoy size={16} />
            <strong>Still stuck?</strong>
            <p>Support reads every ticket. Vendors answer their own orders first.</p>
            <Link href="/account/support">Open a ticket <ArrowUpRight size={11} /></Link>
          </div>
        </aside>

        <article className={styles.article}>
          <div className={styles.summary}>
            <span>In short</span>
            <p>{doc.sections[0]?.body[0]}</p>
          </div>
          {doc.sections.map((section, index) => (
            <section key={section.id} id={section.id} className={styles.section}>
              <div className={styles.sectionHead}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{section.title}</h2>
              </div>
              {section.body.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
          <div className={styles.articleFoot}>
            <span>This is demo content for VÉNTRA, not legal advice.</span>
            <div>
              <Link href="/help">Help centre</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/sitemap">Sitemap</Link>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
