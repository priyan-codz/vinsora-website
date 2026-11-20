import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className="w-full px-5 lg:px-10">
      <div className={`mx-auto w-full max-w-content ${className}`.trim()}>{children}</div>
    </div>
  );
}
