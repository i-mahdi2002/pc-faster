import { useEffect } from "react";
import { dataProvider } from "@/data";
import { SectionRenderer } from "@/components/sections/registry";
import { useRoute } from "@/lib/router";

export function HomePage() {
  const sections = dataProvider.getHomepageSections();
  const { anchor } = useRoute();
  useEffect(() => { if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }), 80); }, []); // eslint-disable-line
  return <>{sections.map((s) => <SectionRenderer key={s.id} section={s} />)}</>;
}
