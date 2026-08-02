import { Chapter } from "@/types/chapters";

const KEY = "study-os-chapters";

export function loadChapters() {

  if (typeof window === "undefined")
    return [];

  const data =
    localStorage.getItem(KEY);

  if (!data)
    return [];

  try {

    return JSON.parse(data) as Chapter[];

  } catch {

    return [];

  }

}

export function saveChapters(
  chapters: Chapter[]
) {

  if (typeof window === "undefined")
    return;

  localStorage.setItem(
    KEY,
    JSON.stringify(chapters)
  );

}