import Link from "next/link";

export default function Missing() {
  return (
    <main>
      <section>
        <h1>404</h1>
        <p>
          Página não encontrada · <Link href="/pt">Início</Link>
        </p>
        <p lang="en">
          Page not found · <Link href="/en">Home</Link>
        </p>
      </section>
    </main>
  );
}
