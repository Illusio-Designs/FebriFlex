import { cn } from "@/lib/cn";

export default function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cn("container-x", className)} {...props}>
      {children}
    </Tag>
  );
}
