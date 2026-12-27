import { redirect } from "next/navigation";

/** News lives on XPENG's global site. */
export default function NewsRedirect() {
  redirect("https://www.xpeng.com/news");
}
