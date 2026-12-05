import { Animal, Paw } from '@/components/animals/Animal';
import '@/components/projects/case-study.css';

export default function RoomLoading() {
  return (
    <main id="main-content" tabIndex={-1} className="case-loading" data-theme="light">
      <div role="status">
        <div className="case-loading-art" aria-hidden="true">
          <Paw />
          <Paw />
          <Paw />
          <Animal species="cat" behavior="walking" />
        </div>
        <p className="case-kicker">Opening the room…</p>
      </div>
    </main>
  );
}
