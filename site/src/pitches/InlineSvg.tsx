/**
 * An SVG file drawn inline, inside its own shadow root: its CSS animations run everywhere (mobile
 * Chrome freezes them in an <img>), its background stays transparent (an <object> gets an opaque
 * backdrop), and its stylesheet cannot leak into the page.
 *
 * @module pitches/InlineSvg
 * @example
 * ```tsx
 * <InlineSvg className="ev2-anim" src="./architecture_evolution.svg" label="Client - Server, then Clustered" />
 * ```
 */

// Used as a callback ref: fetches the file into the host's shadow root, returns a cancel function
const mountSvg = (src: string) => (host: HTMLElement | null) => {
  const abort = new AbortController(),
    root = host && (host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  if (!root) return;
  void fetch(src, { signal: abort.signal })
    .then((res) => res.text())
    .then((svg) => {
      root.innerHTML = `<style>:host{display:block}svg{display:block;width:100%;height:100%}</style>${svg}`;
    })
    .catch(() => undefined);
  return () => abort.abort();
};

export const InlineSvg = ({ src, label, className = "" }: { src: string; label: string; className?: string }) => (
  <div className={className} role="img" aria-label={label} ref={mountSvg(src)} />
);
