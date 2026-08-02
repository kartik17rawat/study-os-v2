"use client";

interface Props {
  dueToday: number;
}

export default function RevisionReminder({
  dueToday,
}: Props) {

  if (dueToday === 0)
    return null;

  return (

    <div className="bg-yellow-100 border border-yellow-400 rounded-xl p-5">

      <h2 className="font-bold text-xl">
        Reminder
      </h2>

      <p className="mt-2">
        You have <b>{dueToday}</b> revision(s)
        due today.
      </p>

    </div>

  );

}