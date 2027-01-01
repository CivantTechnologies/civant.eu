"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useJanuaryWindow } from "../../../components/site/useJanuaryWindow";
import { JanuaryActionText } from "../../january-head-start/JanuaryActionText";

export function TermsOfferLink({ openAtRender }: { openAtRender: boolean }) {
  // A tab can outlive the offer. A device clock must never reopen a closed edition.
  const windowStatus = useJanuaryWindow("requests");
  const open = openAtRender && (windowStatus === "pending" || windowStatus === "open");
  return (
    <Link href={open ? "/january-head-start#fit-call" : "/january-head-start"}>
      {open ? <JanuaryActionText /> : "View January Head Start"} <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
