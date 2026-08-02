import { Revision } from "@/types/revision";

const KEY =
  "study-os-revision";

export function loadRevision() {

  if (
    typeof window ===
    "undefined"
  )
    return [];

  const data =
    localStorage.getItem(KEY);

  if (!data)
    return [];

  try {

    return JSON.parse(
      data
    ) as Revision[];

  } catch {

    return [];

  }

}

export function saveRevision(

  revisions: Revision[]

) {

  if (
    typeof window ===
    "undefined"
  )
    return;

  localStorage.setItem(

    KEY,

    JSON.stringify(revisions)

  );

}