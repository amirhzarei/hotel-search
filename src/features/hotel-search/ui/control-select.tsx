import type { ComponentProps } from "react";

export function ControlSelect(props: ComponentProps<"select">) {
  return (
    <span className="relative block">
      <select {...props} className={`field-control field-select block cursor-pointer ${props.className ?? ""}`} />
      <span aria-hidden="true" className="field-chevron absolute end-4 top-[calc(50%-0.375rem)]" />
    </span>
  );
}
