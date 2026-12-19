// Offer one close comparison first, then a different display or housing.
const comparisons: Record<string, readonly string[]> = {
  YM101: ["YM103", "YM301"],
  YM103: ["YM101", "YM301"],
  YM201: ["YM301", "YM211"],
  YM301: ["YM201", "YM111"],
  YM111: ["YM211", "YM104"],
  YM211: ["YM111", "YM202"],
  YM104: ["YM202", "YM111"],
  YM202: ["YM104", "YM211"],
  YM112: ["YM212", "YM111"],
  YM212: ["YM112", "YM211"],
  YM401: ["YM403", "YM501"],
  YM403: ["YM401", "YM503"],
  YM501: ["YM503", "YM401"],
  YM503: ["YM501", "YM403"],
  YM601: ["YM603"],
  YM603: ["YM601"],

  // Compare the two white front panels before switching to the black panel.
  YP7101: ["YP7202", "YP7201"],
  YP7201: ["YP7202", "YP7101"],
  YP7202: ["YP7201", "YP7101"],

  // Keep the two extended probes together.
  YT101: ["YT102", "YT103"],
  YT102: ["YT103", "YT101"],
  YT103: ["YT102", "YT101"],
};

export function relatedModels<T extends { model: string; targetUser?: string }>(
  catalog: readonly T[],
  model: string,
): T[] {
  const current = catalog.find((item) => item.model === model);
  if (!current) return [];
  const candidates = catalog.filter((item) =>
    item.model !== model && item.targetUser === current.targetUser
  );
  const order = comparisons[model] ?? [];
  const preferred = order.flatMap((code) => candidates.filter((item) => item.model === code));
  return [...new Set([...preferred, ...candidates])].slice(0, 2);
}
