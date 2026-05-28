interface ColorSwatchProps {
  color: string;
  size?: number;
  className?: string;
}

export function ColorSwatch({ color, size = 24, className = '' }: ColorSwatchProps) {
  return (
    <div
      className={`rounded border border-gray-200 shrink-0 ${className}`}
      style={{
        backgroundColor: color,
        width: size,
        height: size,
        minWidth: size,
      }}
    />
  );
}
