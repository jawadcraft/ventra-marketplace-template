import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { IMG } from "@/lib/images";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { ContactForm } from "@/components/storefront/static/ContactForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to VÉNTRA support, the vendor team or the press desk.",
};

export default function ContactPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>Contact · Two cities, one inbox</span>
              <h1 className={styles.title}>Say something <em>useful</em>.</h1>
            </div>
            <p className={styles.headText}>
              Orders, returns, a product question, a press request, or a complaint with a name attached. A person
              reads it, usually within a business day.
            </p>
          </div>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        <div className={styles.formSide}>
          <span className={styles.sideKicker}>01 / Send a message</span>
          <h2 className={styles.sideTitle}>The form</h2>
          <ContactForm />
        </div>

        <aside className={styles.aside}>
          <span className={styles.sideKicker}>02 / Reach us directly</span>
          <div className={styles.infoCard}>
            <Mail size={16} />
            <div><span>Customer care</span><a href="mailto:care@ventra.example.com">care@ventra.example.com</a></div>
          </div>
          <div className={styles.infoCard}>
            <Phone size={16} />
            <div><span>Phone · Mon–Fri</span><a href="tel:+924235770180">+92 42 3577 0180</a></div>
          </div>
          <div className={styles.infoCard}>
            <MessageSquare size={16} />
            <div><span>Vendors</span><Link href="/vendor-dashboard/support">The vendor workspace <ArrowUpRight size={10} /></Link></div>
          </div>
          <div className={styles.infoCard}>
            <Clock size={16} />
            <div><span>Hours</span><p>10am–7pm PKT · Monday to Friday<br />Weekend email is answered Monday.</p></div>
          </div>

          <div className={styles.addresses}>
            <span><MapPin size={13} /> Lahore · House 24, Street 12, DHA Phase 5</span>
            <span><MapPin size={13} /> Islamabad · Office 7, F-7 Markaz</span>
          </div>

          <figure className={styles.mapCard}>
            <Image src={IMG.campaign2} alt="VÉNTRA storefront in Lahore" fill sizes="320px" className={styles.mapImage} />
            <span className={styles.mapShade} aria-hidden />
            <figcaption><span>Visit the studio</span><span>By appointment · Lahore</span></figcaption>
          </figure>

          <div className={styles.quickLinks}>
            <span className={styles.sideKicker}>03 / Maybe faster</span>
            <Link href="/faq">Frequently asked questions <ArrowUpRight size={11} /></Link>
            <Link href="/help">The help centre <ArrowUpRight size={11} /></Link>
            <Link href="/account/support">Your support tickets <ArrowUpRight size={11} /></Link>
          </div>
        </aside>
      </div>
    </>
  );
}
