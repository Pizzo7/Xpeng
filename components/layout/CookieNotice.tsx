import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/data";

/**
 * Runs before the notice is painted: hides it for visitors who already
 * accepted, and handles the Accept button without waiting for the app.
 */
const script = `(function(k,d){
function ok(){d.documentElement.dataset.cookies="ok"}
try{if(localStorage.getItem(k))ok()}catch(e){}
d.addEventListener("click",function(e){
if(!e.target.closest||!e.target.closest("[data-accept-cookies]"))return;
try{localStorage.setItem(k,"1")}catch(e){}
ok()})
})(${JSON.stringify(`${site.id}-cookie-ok`)},document)`;

/** Cookie message. Part of the page itself, so it never pops in late. */
export function CookieNotice() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div
        role="dialog"
        aria-label="Cookie notice"
        className="cookie-notice fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 z-[60] mx-auto max-w-xl rounded-sm border border-transparent bg-ink-soft/95 p-4 shadow-2xl backdrop-blur-md sm:left-6 sm:right-auto"
      >
        <p className="text-sm text-mist-dim leading-relaxed">
          We use only what this site needs to work, and no tracking cookies. See our{" "}
          <Link href="/privacy#cookies" className="text-mist hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="mt-3 flex justify-end">
          <Button size="sm" variant="primary" data-accept-cookies="">
            Accept
          </Button>
        </div>
      </div>
    </>
  );
}
