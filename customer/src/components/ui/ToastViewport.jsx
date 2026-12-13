import { CheckCircle2, X } from 'lucide-react';
import { Toast } from '@base-ui/react/toast';

export default function ToastViewport() {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Portal>
      <Toast.Viewport className="fixed right-4 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 outline-none">
        {toasts.map((toast) => (
          <Toast.Root
            key={toast.id}
            toast={toast}
            className="rounded-2xl border border-emerald-200 bg-white text-emerald-900 shadow-xl shadow-emerald-950/10 transition-[opacity,transform] duration-300 data-ending-style:translate-x-5 data-ending-style:opacity-0 data-starting-style:translate-x-5 data-starting-style:opacity-0"
          >
            <Toast.Content className="flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 size={22} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <Toast.Title className="text-sm font-bold" />
                <Toast.Description className="mt-0.5 text-sm text-emerald-800/80" />
              </span>
              <Toast.Close aria-label="Tutup notifikasi" className="rounded-lg p-1.5 text-emerald-800/60 transition hover:bg-emerald-50 hover:text-emerald-900">
                <X size={18} aria-hidden="true" />
              </Toast.Close>
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}
