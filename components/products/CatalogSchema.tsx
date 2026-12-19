import { breadcrumbs } from "@/data/breadcrumbs";
import { publisherIdentity } from "@/data/organizationSchema";
import { siteUrl } from "@/data/siteUrl";
import { clinicalThermometersCategory, clinicalThermometersHref } from "@/data/thermometerModels";

const pulse = { name: "Pulse Oximeters", href: "/products/pulse-oximeter" };
const fingertip = { name: "Fingertip", href: "/products/fingertip-pulse-oximeter" };

// Use the buyer's navigation path. YM detail URLs skip the fingertip category.
const paths = {
  pulse: [pulse],
  fingertip: [pulse, fingertip],
  pediatric: [pulse, fingertip, { name: "Pediatric", href: "/products/pediatric-pulse-oximeter" }],
  handheld: [pulse, { name: "Handheld", href: "/products/handheld-pulse-oximeter" }],
  wearable: [pulse, { name: "Wearable", href: "/products/wearable-monitoring" }],
  pressure: [{ name: "Blood Pressure Monitors", href: "/products/blood-pressure-monitor" }],
  thermometer: [{ name: clinicalThermometersCategory, href: clinicalThermometersHref }],
  nebulizer: [{ name: "Nebulizers", href: "/products/nebulizers" }],
  modules: [{ name: "SpO₂ Modules", href: "/products/monitoring-modules" }],
};

type Section = keyof typeof paths;
type Entry = { name: string; href: string };

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  }} />;
}

export type Collection = { section: Section; items: Entry[] };

export function CollectionSchema({ section, items, name, description }: Collection & {
  name: string;
  description: string;
}) {
  const trail = paths[section];
  const url = siteUrl(trail[trail.length - 1].href);
  return <JsonLd data={{
    "@type": "CollectionPage", "@id": url + "#webpage", url, name, description,
    isPartOf: { "@id": siteUrl("/#website") },
    breadcrumb: breadcrumbs(trail),
    mainEntity: {
      "@type": "ItemList", "@id": url + "#list", name,
      numberOfItems: items.length,
      itemListElement: items.map(({ name, href }, index) => ({
        "@type": "ListItem", position: index + 1, name,
        url: siteUrl(href),
      })),
    },
  }} />;
}

type Detail = {
  section: Section;
  href: string;
  name: string;
  description: string;
  image?: string;
  properties?: Record<string, string>;
} & (
  | { model: string; variants?: never }
  | { model?: never; design: string; variants: { id: string; power: { label: string } }[] }
);

export function ProductSchema(props: Detail) {
  const { section, href, name, description, image, variants } = props;
  const url = siteUrl(href);
  const trail = paths[section];
  const manufacturer = { "@id": publisherIdentity["@id"] };
  const common = {
    name, description, url, manufacturer,
    category: trail.map(({ name }) => name).join(" > "),
    image: image ? siteUrl(image) : undefined,
    additionalProperty: props.properties && Object.entries(props.properties).map(([name, value]) => ({
      "@type": "PropertyValue", name, value,
    })),
  };
  const product = variants ? {
    "@type": "ProductGroup", "@id": url + "#group", ...common,
    variesBy: "Power supply",
    hasVariant: variants.map(({ id, power }) => ({
      "@type": "Product", "@id": url + "#" + id, ...common,
      name: id + " Compressor Nebulizer", model: id,
      additionalProperty: { "@type": "PropertyValue", name: "Power supply", value: power.label },
    })),
  } : {
    "@type": "Product", "@id": url + "#product", ...common, model: props.model,
  };

  return <JsonLd data={{
    "@graph": [
      publisherIdentity,
      {
        "@type": "WebPage", "@id": url + "#webpage", url, name,
        isPartOf: { "@id": siteUrl("/#website") },
        breadcrumb: breadcrumbs([...trail, { name: variants ? props.design : props.model, href }]),
        mainEntity: product,
      },
    ],
  }} />;
}
