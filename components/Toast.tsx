"use client";

type ToastProps = {
  message: string;
  isVisible: boolean;
  onClose: () => void;
};

export default function Toast({ message, isVisible, onClose }: ToastProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed right-6 top-6 z-50 flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-white shadow-lg">
      <span>{message}</span>
      <button
        type="button"
        aria-label="Close notification"
        onClick={onClose}
        className="text-slate-400 transition hover:text-white"
      >
        ×
      </button>
    </div>
  );
}
