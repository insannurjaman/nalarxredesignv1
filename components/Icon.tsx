const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7 7-7-7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  out: "M5 19 19 5M6 5h13v13",
  down: "m6 9 6 6 6-6",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
  moon: "M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2C6 8 6 16 12 22M12 2c6 6 6 14 0 20",
  check: "m4 12 5 5L20 6",
  branch: "M4 6h4v4H4zM16 14h4v4h-4zM8 8h4v8h4",
  file: "M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  phone:
    "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 18h4",
  people:
    "M15 20v-2a5 5 0 0 0-5-5H8a5 5 0 0 0-5 5v2M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM16 4a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v2",
  data: "M20 6a8 3.5 0 1 1-16 0 8 3.5 0 1 1 16 0ZM4 6v12a8 3.5 0 0 0 16 0V6M4 12a8 3.5 0 0 0 16 0",
  shield: "M12 2 3.5 6v5c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V6ZM8 12l3 3 5-6",
};
export function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
