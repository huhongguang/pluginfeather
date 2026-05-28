import { CopyButton } from '../ui/CopyButton';

interface PropertyRowProps {
  label: string;
  value: string | number;
  copyValue?: string;
  prefix?: React.ReactNode;
}

export function PropertyRow({ label, value, copyValue, prefix }: PropertyRowProps) {
  const displayValue = String(value);
  return (
    <div className="flex items-center justify-between py-1.5 group">
      <span className="text-gray-500 text-xs shrink-0 mr-2">{label}</span>
      <div className="flex items-center gap-1 min-w-0">
        {prefix}
        <span className="text-gray-900 text-xs font-mono truncate max-w-[160px]" title={displayValue}>
          {displayValue}
        </span>
        <CopyButton value={copyValue || displayValue} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
}
