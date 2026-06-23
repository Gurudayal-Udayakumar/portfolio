import { useEffect, useRef, useState } from 'react';
import './TransitionZone.css';

export default function TransitionZone() {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`transition-zone${revealed ? ' revealed' : ''}`} ref={ref}>
      <div className="transition-zone__inner">
        <div className="transition-zone__stitch"></div>
        <div className="transition-zone__label">{'// end shopify_work'}</div>
      </div>
    </div>
  );
}
