"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main>
      <section>
        <h2>Erro ao carregar / Loading error</h2>
        <button onClick={reset}>Tentar novamente / Retry</button>
      </section>
    </main>
  );
}
