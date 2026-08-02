"use client";

interface Props {
  open: boolean;
  onCancel: () => void;
  onDelete: () => void;
}

export default function DeleteDialog({
  open,
  onCancel,
  onDelete,
}: Props) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white rounded-xl p-8 w-[420px]">

        <h2 className="text-2xl font-bold">
          Delete Task
        </h2>

        <p className="mt-4">
          Are you sure you want to delete
          this task?
        </p>

        <div className="flex gap-3 mt-8">

          <button
            onClick={onCancel}
            className="flex-1 bg-gray-300 py-3 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="flex-1 bg-red-600 text-white py-3 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}