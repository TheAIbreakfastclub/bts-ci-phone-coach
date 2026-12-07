// Conservative routing: only a clearly desktop, non-touch browser may receive the AI launch.
export function desktopEligible({userAgent='', mobile, maxTouchPoints, finePointer=false}={}) {
  if (mobile === true || !Number.isFinite(maxTouchPoints) || maxTouchPoints > 0 || !finePointer) return false;
  if (/Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle|Opera Mini|Windows Phone/i.test(userAgent)) return false;
  return /Windows NT|Macintosh|X11|CrOS|Linux x86_64/i.test(userAgent);
}
