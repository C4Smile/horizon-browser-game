import { useEffect, useRef } from "react";
import tippy, { Instance } from "tippy.js";

// types
import { TooltipProps } from "./types";

/**
 * Tooltip
 *
 * Wraps tippy.js itself instead of `@tippyjs/react`: that package clones its
 * child to read `element.ref`, which React 19 removed and warns about on every
 * render. Here the anchor is a span this component owns.
 * @param props - Props
 * @returns Tooltip component
 */
function Tooltip(props: TooltipProps) {
  const { content, children, className } = props;

  const anchor = useRef<HTMLSpanElement>(null);
  const contentRef = useRef(content);
  const instance = useRef<Instance | null>(null);

  // the instance outlives every content change, the effect below updates it
  useEffect(() => {
    if (!anchor.current) return;
    instance.current = tippy(anchor.current, { content: contentRef.current });
    return () => {
      instance.current?.destroy();
      instance.current = null;
    };
  }, []);

  useEffect(() => {
    contentRef.current = content;
    instance.current?.setContent(content);
  }, [content]);

  return (
    <span ref={anchor} className={`inline-flex ${className ?? ""}`}>
      {children}
    </span>
  );
}

export default Tooltip;
