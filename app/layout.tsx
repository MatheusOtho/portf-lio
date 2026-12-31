import { headers } from "next/headers";
import "@fontsource-variable/sora/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./base.css";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const en = (await headers()).get("x-mo-lang") === "en";
  return (
    <html lang={en ? "en" : "pt-BR"}>
      <body>{children}</body>
    </html>
  );
}
