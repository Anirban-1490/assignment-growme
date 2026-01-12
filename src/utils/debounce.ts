export function debounce(cb: (value?: any) => any, delay = 900) {
  let timeoutId: number;

  return (...args) => {
    if (timeoutId) return clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      cb(...args);
    }, delay);
  };
}
