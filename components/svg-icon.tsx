import type { SVGProps } from "react";

type SvgIconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  path: string;
  size?: number;
};

export default function SvgIcon({
  path,
  size = 20,
  className,
  ...props
}: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden={true}
      className={className}
      {...props}
    >
      <path d={path} />
    </svg>
  );
}
