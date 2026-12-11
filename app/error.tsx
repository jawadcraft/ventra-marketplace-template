"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import styles from "@/components/storefront/static/NotFound.module.css";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.errorShell}>
      <div className={styles.errorTop}>
        <Link href="/" className={styles.errorBrand}><span className={styles.errorMark}>V</span>VÉNTRA</Link>
        <Link href="/help">Get help</Link>
      </div>
      <div className={styles.errorBody}>
        <span className={styles.errorCode}>500</span>
        <span className={styles.kicker}>Something broke · Not your fault</span>
        <h1 className={styles.errorTitle}>A page fell off the shelf.</h1>
        <p className={styles.errorText}>
          The error was caught by the boundary, so the rest of the marketplace is fine. Try the page again, or take a
          different door. If it keeps happening, the support inbox is open.
        </p>
        <div className={styles.errorActions}>
          <Button onClick={reset}>Try again</Button>
          <Button variant="outline" onClick={() => router.push("/")}>Back to home</Button>
          <Button variant="ghost" onClick={() => router.push("/contact")}>Contact support</Button>
        </div>
        {error.digest ? <span className={styles.kicker}>Reference · {error.digest}</span> : null}
      </div>
      <div className={styles.errorFoot}>
        <span>VÉNTRA frontend · error boundary</span>
        <span>Nothing in your bag was lost.</span>
      </div>
    </div>
  );
}
