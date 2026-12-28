"use client";

import { useSearchParams } from "next/navigation";
import { TestDriveForm } from "@/components/forms/TestDriveForm";

/** Reads ?model= on the client so the page itself can be served statically */
export function TestDriveFormWithParams({ confirmsByEmail }: { confirmsByEmail: boolean }) {
  const model = useSearchParams().get("model") ?? "";
  return <TestDriveForm initialModel={model} confirmsByEmail={confirmsByEmail} />;
}
