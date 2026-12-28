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
        className="cookie-notice fixed inset-x-0 bottom-0 z-[60] flex items-center justify-between gap-4 border-t border-black/10 bg-white px-5 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 sm:justify-center sm:gap-6"
      >
        <p className="text-[13px] leading-snug text-mist-dim">
          We use only what this site needs, no tracking cookies.{" "}
          <Link href="/privacy#cookies" className="font-semibold text-mist underline underline-offset-2">
            Privacy Policy
          </Link>
        </p>
        <Button size="sm" className="shrink-0" data-accept-cookies="">
          Accept
        </Button>
      </div>
    </>
  );
}
