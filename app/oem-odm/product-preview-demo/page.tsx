import { redirect } from "next/navigation";

export default async function ProductPreviewDemoPage({ searchParams }: PageProps<"/oem-odm/product-preview-demo">) {
  const { model } = await searchParams;
  const studio = "/3d-studio/preview.html";
  redirect(model === "YM403" || model === "YM503" ? `${studio}?model=${model}` : studio);
}
