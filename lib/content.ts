import about from "@/site/pages/about.json";
import charging from "@/site/pages/charging.json";
import contact from "@/site/pages/contact.json";
import home from "@/site/home.json";
import legal from "@/site/pages/legal.json";
import ownership from "@/site/pages/ownership.json";
import services from "@/site/pages/services.json";
import showrooms from "@/site/pages/showrooms.json";
import testDrive from "@/site/pages/test-drive.json";
import { fill } from "@/lib/fill";
import type {
  AboutContent,
  ChargingContent,
  ContactContent,
  HomeContent,
  LegalPage,
  OwnershipContent,
  ServicesContent,
  ShowroomsContent,
  TestDriveContent,
} from "@/lib/types";

/*
 * Page text from the site folder. Import this in pages only, and pass what a
 * browser component needs as props, so visitors don't download every page.
 */

export const homeContent = fill(home) as unknown as HomeContent;
export const aboutContent = fill(about) as unknown as AboutContent;
export const chargingContent = fill(charging) as unknown as ChargingContent;
export const contactContent = fill(contact) as unknown as ContactContent;
export const legalContent = fill(legal) as unknown as { privacy: LegalPage; terms: LegalPage };
export const ownershipContent = fill(ownership) as unknown as OwnershipContent;
export const servicesContent = fill(services) as unknown as ServicesContent;
export const showroomsContent = fill(showrooms) as unknown as ShowroomsContent;
export const testDriveContent = fill(testDrive) as unknown as TestDriveContent;
