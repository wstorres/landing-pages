import { BRAND_LEGAL_NAME, PRIVACY_CONFIG } from '@/config';

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-marca">Aviso de Privacidade (LGPD)</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>{PRIVACY_CONFIG.text}</p>
        <p>
          <strong>Controlador:</strong> {BRAND_LEGAL_NAME}
        </p>
        <p>
          <strong>Finalidade:</strong> {PRIVACY_CONFIG.purpose}
        </p>
        <p>
          <strong>Base legal:</strong> {PRIVACY_CONFIG.legalBasis}
        </p>
        <p>
          <strong>Retenção:</strong> {PRIVACY_CONFIG.retention}
        </p>
      </div>
    </div>
  );
}
