export default function NotFound({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-4xl font-extrabold text-marca">404</h1>
      <p className="mt-3 text-base text-slate-600">Página não encontrada.</p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="rounded-xl bg-marca px-5 py-2.5 text-sm font-bold text-white"
        >
          Ir para o início
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-marca"
        >
          Ver blog
        </button>
      </div>
    </div>
  );
}
