export type StageIconName = 'discover' | 'build' | 'launch' | 'cash' | 'record' | 'close';

const paths: Record<StageIconName, string> = {
  discover: 'M9 18h6m-5 4h4M8.2 14.5a6 6 0 1 1 7.6 0c-.7.6-1.1 1.3-1.1 2.5h-5.4c0-1.2-.4-1.9-1.1-2.5Z',
  build: 'm9 18-6-6 6-6m6 12 6-6-6-6m-2-3-2 18',
  launch: 'M3 9l9-5 9 5-9 5-9-5Zm3 2v5c3 3 9 3 12 0v-5m3-2v7',
  cash: 'M3 7h18v11H3zM7 11h2m6 3h2m-5 2a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  record: 'M6 3h10l3 3v15H6zM15 3v4h4M9 11h7m-7 4h7m-7 3h4',
  close: 'M9 12l2 2 4-5M5 3h14v18H5zM8 17h8',
};

export function StageIcon({ name }: { name: StageIconName }) {
  return (
    <svg className="stage-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
