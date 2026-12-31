import { headers, cookies } from "next/headers";
import { redirect } from "next/navigation";
export default async function Root() {
  const lang = (await cookies()).get("lang")?.value;
  const langs = ((await headers()).get("accept-language") || "")
    .split(",")
    .map((part) => {
      const [id, q] = part.trim().split(";q=");
      return { id: id.slice(0, 2).toLowerCase(), weight: Number(q ?? 1) };
    })
    .filter((a) => ["en", "pt"].includes(a.id) && a.weight > 0)
    .sort((a, b) => b.weight - a.weight);
  redirect(
    "/" + (lang === "en" || lang === "pt" ? lang : langs[0]?.id || "pt"),
  );
}
