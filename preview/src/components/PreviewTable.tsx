import { type ComponentPropsWithRef, useEffect, useRef } from "react";

/** Keep wide tables scrollable without moving the section heading or the rest of the page. */
export function PreviewTable(props: ComponentPropsWithRef<"table">) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = container.current!;
    // Only add a keyboard stop when there's content to scroll.
    const observer = new ResizeObserver(() => {
      area.tabIndex = area.scrollWidth > area.clientWidth ? 0 : -1;
    });
    observer.observe(area);
    observer.observe(area.firstElementChild!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="table-scroll" ref={container}>
      <table {...props} />
    </div>
  );
}
