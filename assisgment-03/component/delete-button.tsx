"use client";

export default function DeleteButton({
  studentName,
  onDelete,
}: {
  studentName: string;
  onDelete: () => void;
}) {
  return (
    <button
      aria-label={`Remove ${studentName}`}
      className="row-action delete-action"
      onClick={onDelete}
      title={`Remove ${studentName} from this demo`}
      type="button"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9.5H6.1L5.5 6m3 2.5v4m3-4v4" />
      </svg>
    </button>
  );
}
