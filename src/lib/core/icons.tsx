import type { SVGProps } from 'react';

/** Signs drawn as single strokes, so they read as carved lines. All use `currentColor`. */
function sign(d: string) {
  return function Sign(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={d} />
      </svg>
    );
  };
}

export const SunSign = sign(
  'M12 7.5l3.2 1.3 1.3 3.2-1.3 3.2-3.2 1.3-3.2-1.3-1.3-3.2 1.3-3.2zM12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
);
export const MoonSign = sign('M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z');
export const StarSign = sign('M12 2.5l2.1 7.4L21.5 12l-7.4 2.1L12 21.5l-2.1-7.4L2.5 12l7.4-2.1z');
export const PlusSign = sign('M12 5v14M5 12h14');
export const MinusSign = sign('M5 12h14');
export const CloseSign = sign('M6 6l12 12M18 6L6 18');
export const CheckSign = sign('M4.5 12.5l4.8 4.6L19.5 7');
export const ChevronDownSign = sign('M6 9.5l6 6 6-6');
export const ChevronRightSign = sign('M9.5 6l6 6-6 6');
export const ChevronLeftSign = sign('M14.5 6l-6 6 6 6');
export const SearchSign = sign('M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.4 15.4L20.5 20.5');
export const EyeSign = sign('M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z');
export const CompassSign = sign('M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM15.5 8.5l-2 5-5 2 2-5z');
export const FeatherSign = sign('M20 4c-6 0-11 4-12.5 11.5L5 20M8.5 13.5h6M10.5 9.5h6.5M20 4c0 6-3 10-8.5 11.5');
export const DragSign = sign('M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01');
export const TrashSign = sign('M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13');
export const GemSign = sign('M7 4h10l4 5-9 11L3 9zM3 9h18M10 4L8.5 9 12 20M14 4l1.5 5L12 20');
