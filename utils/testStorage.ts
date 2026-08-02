import { Test } from "@/types/tests";

const KEY =
  "study-os-tests";

export function loadTests() {

  if (typeof window === "undefined")
    return [];

  const data =
    localStorage.getItem(KEY);

  if (!data)
    return [];

  try {

    return JSON.parse(data) as Test[];

  } catch {

    return [];

  }

}

export function saveTests(
  tests: Test[]
) {

  if (typeof window === "undefined")
    return;

  localStorage.setItem(
    KEY,
    JSON.stringify(tests)
  );

}