
import { componentRegistry } from "@/components/componentRegistry";

async function getSite(slug) {
  const res = await fetch(
    "https://blinkflo.onrender.com/api/websites/" + slug,
    { cache: "no-store" }
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function Page({ params }) {
  const { slug, page } = params;
  const site = await getSite(slug);
  if (!site) return <div>Website not found</div>;

  const pageData = site.pages.find((p) => p.route === page);
  if (!pageData) return <div>Page not found</div>;

  return (
    <main>
      {pageData.components?.map((block, i) => {
        const Comp = componentRegistry[block.type];
        if (!Comp) return null;
        return <Comp key={i} {...block.props} children={block.children} />;
      })}
    </main>
  );
}
