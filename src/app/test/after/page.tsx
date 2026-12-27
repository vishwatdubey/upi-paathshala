import type { Metadata } from "next";
import { SoloTest } from "../SoloTest";

export const metadata: Metadata = {
  title: "अकेले कोशिश करें | UPI पाठशाला",
};

export default function AfterTestPage() {
  return <SoloTest test="after" />;
}
