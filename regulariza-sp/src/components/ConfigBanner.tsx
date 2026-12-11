// Faixa discreta no topo avisando o que falta configurar.
// Só aparece em modo de desenvolvimento — no site publicado ela não existe.
import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { checarConfig } from '@/lib/validarConfig';

export default function ConfigBanner() {
  const [problemas, setProblemas] = useState<string[]>([]);
  const [fechado, setFechado] = useState(false);

  useEffect(() => {
    if (import.meta.env.DEV) {
      setProblemas(checarConfig());
    }
  }, []);

  if (!import.meta.env.DEV || fechado || problemas.length === 0) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 rounded-xl border border-amber-400/50 bg-amber-100 p-3 text-amber-900 shadow-lg sm:left-auto sm:w-96">
      <div className="flex items-start gap-2">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
        <div className="flex-1 text-xs leading-relaxed">
          <p className="font-bold">Configuração pendente (só você vê isto):</p>
          <ul className="mt-1 list-disc pl-4">
            {problemas.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-1">Edite o arquivo src/config.ts — veja o GUIA-DE-CONFIGURACAO.md.</p>
        </div>
        <button
          onClick={() => setFechado(true)}
          aria-label="Fechar aviso"
          className="shrink-0 rounded p-0.5 hover:bg-amber-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
