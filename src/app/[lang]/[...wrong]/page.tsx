import { notFound } from "next/navigation";

/** Any wrong address. Without this, that page would lose the layout and its practice label. */
export default function WrongAddress() {
  notFound();
}
