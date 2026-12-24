'use client';

/**
 * Downloads the given text content as a file, client-side.
 * Used for the split-fee agreement template.
 */
export default function DownloadTextButton({
  content,
  filename,
  label,
}: {
  content: string;
  filename: string;
  label: string;
}) {
  const onClick = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="rx2-btn"
    >
      {label}
    </button>
  );
}
