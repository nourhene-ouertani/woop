import { X, Mail, Phone, CheckCircle2 } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
};

export function Modal({ open, onClose, title, children, icon }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden woop-slide-in">
        <div className="bg-gradient-to-r from-orange-500 to-rose-500 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
          >
            <X size={18} />
          </button>
          {icon && <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-3">
            {icon}
          </div>}
          <h2 className="text-2xl font-black">{title}</h2>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function InfoModal({
  open,
  onClose,
  title,
  icon,
  description,
  items,
  cta,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: React.ReactNode;
  description: string;
  items?: string[];
  cta?: { label: string; onClick: () => void };
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} icon={icon}>
      <p className="text-slate-600 leading-relaxed">{description}</p>
      {items && (
        <ul className="mt-4 space-y-2">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 pt-5 border-t border-slate-100 flex gap-3 flex-wrap text-sm">
        <a
          href="mailto:contact@woop.tn"
          className="flex items-center gap-2 text-slate-700 hover:text-orange-600 font-semibold"
        >
          <Mail size={14} /> contact@woop.tn
        </a>
        <a
          href="tel:+21671000000"
          className="flex items-center gap-2 text-slate-700 hover:text-orange-600 font-semibold"
        >
          <Phone size={14} /> +216 71 000 000
        </a>
      </div>
      {cta && (
        <button
          onClick={cta.onClick}
          className="mt-4 w-full h-11 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-md shadow-orange-200"
        >
          {cta.label}
        </button>
      )}
    </Modal>
  );
}
