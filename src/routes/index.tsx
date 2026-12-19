import { createFileRoute } from "@tanstack/react-router";
import { Surprise } from "@/components/surprise/Surprise";

const TITLE = "For Salma \u2661 A Surprise from Moaz";
const DESCRIPTION =
  "Open your surprise, Lomy: a bouquet, a little envelope and something made just for you.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Surprise />;
}
