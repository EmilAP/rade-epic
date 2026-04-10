interface Props {
  note: string;
}

export default function ChartNotePanel({ note }: Props) {
  const handleCopy = () => {
    navigator.clipboard.writeText(note);
  };

  return (
    <div className="card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.75rem",
        }}
      >
        <h2>Chart Note</h2>
        <button
          onClick={handleCopy}
          style={{
            padding: "0.25rem 0.75rem",
            fontSize: "0.8rem",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius)",
            background: "var(--color-surface)",
          }}
        >
          Copy
        </button>
      </div>
      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "monospace",
          fontSize: "0.8125rem",
          background: "#f9fafb",
          padding: "0.75rem",
          borderRadius: "var(--radius)",
          border: "1px solid var(--color-border)",
          maxHeight: "24rem",
          overflow: "auto",
        }}
      >
        {note}
      </pre>
    </div>
  );
}
