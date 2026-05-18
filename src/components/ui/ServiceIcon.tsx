import { Image as ImageIcon, PenTool, Signpost, Printer } from "lucide-react";
import type { ServicePillar } from "@/lib/services";

const map = {
  image: ImageIcon,
  "pen-tool": PenTool,
  signpost: Signpost,
  printer: Printer,
};

export default function ServiceIcon({
  icon,
  className,
}: {
  icon: ServicePillar["icon"];
  className?: string;
}) {
  const Comp = map[icon];
  return <Comp className={className} aria-hidden="true" />;
}
