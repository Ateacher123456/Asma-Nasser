interface ArabicNoteProps {
  show: boolean;
  text: string;
  className?: string;
}

export function ArabicNote({ show, text, className = '' }: ArabicNoteProps) {
  if (!show || !text) return null;

  return (
    <p
      dir="rtl"
      lang="ar"
      className={`font-arabic text-sm leading-relaxed text-teal-800/90 ${className}`}
    >
      {text}
    </p>
  );
}
