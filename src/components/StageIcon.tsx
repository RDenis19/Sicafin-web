const paths = {
  discover: 'M9 18h6m-5 4h4M8.2 14.5a6 6 0 1 1 7.6 0c-.7.6-1.1 1.3-1.1 2.5h-5.4c0-1.2-.4-1.9-1.1-2.5Z',
  build: 'm9 18-6-6 6-6m6 12 6-6-6-6m-2-3-2 18',
  launch: 'M3 9l9-5 9 5-9 5-9-5Zm3 2v5c3 3 9 3 12 0v-5m3-2v7',
  cash: 'M3 7h18v11H3zM7 11h2m6 3h2m-5 2a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  record: 'M6 3h10l3 3v15H6zM15 3v4h4M9 11h7m-7 4h7m-7 3h4',
  close: 'M9 12l2 2 4-5M5 3h14v18H5zM8 17h8',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-7.9a4 4 0 0 1 0 7.8',
  window: 'M3 4h18v13H3zM8 21h8m-4-4v4m-5-8 3-3 3 2 4-4',
  server: 'M3 4h18v6H3zm0 10h18v6H3zm4-7h.01M7 17h.01m7-10h3m-3 10h3',
  chart: 'M4 4v16h16M8 16v-4m5 4V8m5 8V5',
  message: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H5l1.4-3.3A8.5 8.5 0 1 1 21 11.5ZM9 11h6m-6 3h4',
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Zm0 14.5A2.5 2.5 0 0 1 6.5 17.5H20',
} as const;

export type StageIconName = keyof typeof paths;

export function StageIcon({ name }: { name: StageIconName }) {
  return (
    <svg className="stage-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
