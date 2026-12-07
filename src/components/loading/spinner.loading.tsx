import { Spinner } from '../ui';

export function LoadingSpin({ className }: { className?: string }) {
  return (
    <div className="flex items-center gap-6">
      <Spinner className={`size-8 ${className || 'text-main'}`} />
    </div>
  );
}
