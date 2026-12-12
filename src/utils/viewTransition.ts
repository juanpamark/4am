import type { NavigateFunction } from 'react-router-dom';

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function navigateWithViewTransition(
  navigate: NavigateFunction,
  to: string,
  sourceImage?: HTMLImageElement | null
): void {
  const doc = document as DocumentWithVT;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!doc.startViewTransition || prefersReduced) {
    navigate(to);
    return;
  }

  if (sourceImage) {
    sourceImage.style.viewTransitionName = 'product-hero-media';
  }

  const transition = doc.startViewTransition(() => {
    navigate(to);
  });

  transition.finished.finally(() => {
    if (sourceImage) {
      sourceImage.style.viewTransitionName = '';
    }
  });
}
