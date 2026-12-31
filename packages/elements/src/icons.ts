/**
 * Vendored Lucide subset. See LICENSE.lucide.txt.
 * Models pick these names only. SVG markup is not an accepted input.
 */
export type IconShape =
  | { kind: "path"; d: string }
  | { kind: "circle"; cx: string; cy: string; r: string }
  | { kind: "rect"; x: string; y: string; width: string; height: string; rx?: string };

export const iconShapes: Record<string, IconShape[]> = {
  search: [
    { kind: "path", d: "m21 21-4.34-4.34" },
    { kind: "circle", cx: "11", cy: "11", r: "8" },
  ],
  close: [
    { kind: "path", d: "M18 6 6 18" },
    { kind: "path", d: "m6 6 12 12" },
  ],
  check: [{ kind: "path", d: "M20 6 9 17l-5-5" }],
  alert: [
    { kind: "path", d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" },
    { kind: "path", d: "M12 9v4" },
    { kind: "path", d: "M12 17h.01" },
  ],
  info: [
    { kind: "circle", cx: "12", cy: "12", r: "10" },
    { kind: "path", d: "M12 16v-4" },
    { kind: "path", d: "M12 8h.01" },
  ],
  calendar: [
    { kind: "path", d: "M8 2v3" },
    { kind: "path", d: "M16 2v3" },
    { kind: "rect", x: "3", y: "3", width: "18", height: "18", rx: "2" },
    { kind: "path", d: "M3 9h18" },
  ],
  chevronUp: [{ kind: "path", d: "m18 15-6-6-6 6" }],
  chevronDown: [{ kind: "path", d: "m6 9 6 6 6-6" }],
  chevronLeft: [{ kind: "path", d: "m15 18-6-6 6-6" }],
  chevronRight: [{ kind: "path", d: "m9 18 6-6-6-6" }],
  download: [
    { kind: "path", d: "M12 15V3" },
    { kind: "path", d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" },
    { kind: "path", d: "m7 10 5 5 5-5" },
  ],
  refresh: [
    { kind: "path", d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" },
    { kind: "path", d: "M21 3v5h-5" },
    { kind: "path", d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" },
    { kind: "path", d: "M8 16H3v5" },
  ],
  filter: [
    { kind: "path", d: "M2 5h20" },
    { kind: "path", d: "M6 12h12" },
    { kind: "path", d: "M9 19h6" },
  ],
  user: [
    { kind: "path", d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" },
    { kind: "circle", cx: "12", cy: "7", r: "4" },
  ],
  shield: [
    {
      kind: "path",
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    },
  ],
};

export const iconNames = Object.keys(iconShapes);
