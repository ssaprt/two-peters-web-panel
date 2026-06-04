export function observeVisibility(
  element: Element,
  callback: (isVisible: boolean, entry: IntersectionObserverEntry) => void,
  options: IntersectionObserverInit = {}
): () => void {
  const observer = new IntersectionObserver(
    ([entry]) => {
      callback(entry.isIntersecting, entry);
    },
    {
      root: null,
      threshold: 0.1,
      rootMargin: "150px", // срабатывает заранее
      ...options,
    }
  );

  observer.observe(element);
  return () => observer.disconnect();
}
