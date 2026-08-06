import ProcessClient from "./processClient";

export const metadata = {
  title: "Our Process",
  description:
    "Discover how Markora partners with education providers: Discover, Strategize, Launch, Optimise, and Grow.",
  alternates: {
    canonical: "https://markora.com.au/process",
  },
};

export default function ProcessPage() {
  return <ProcessClient />;
}
