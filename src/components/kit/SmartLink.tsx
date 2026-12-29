import type { ComponentPropsWithoutRef } from "react";
import { Link } from "react-router-dom";

type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

const isInternalRoute = (href: string) =>
  href.startsWith("/") && !href.startsWith("//");

export default function SmartLink({ href, ...props }: SmartLinkProps) {
  if (isInternalRoute(href)) {
    return <Link to={href} {...props} />;
  }
  return <a href={href} {...props} />;
}
