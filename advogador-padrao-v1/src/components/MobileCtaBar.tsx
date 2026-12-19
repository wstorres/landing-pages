import { useEffect, useState } from 'react';
import { mobileBarConfig } from '@/config';

export default function MobileCtaBar() {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const formEl = document.getElementById('formulario-lead');
    if (!formEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(formEl);
    return () => observer.disconnect();
  }, []);

  if (!mobileBarConfig.enabled || formVisible) return null;

  const scrollToForm = () => {
    document.getElementById('formulario-lead')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-md sm:hidden">
      <button
        type="button"
        onClick={scrollToForm}
        className="w-full rounded-xl bg-botao py-3 text-sm font-bold text-white shadow-md hover:bg-botao-hover"
      >
        {mobileBarConfig.text}
      </button>
    </div>
  );
}
