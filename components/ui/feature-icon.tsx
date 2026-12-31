import {
  Activity,
  BarChart3,
  Clock,
  Fingerprint,
  Globe,
  Timer,
} from "lucide-react";
import type { FeatureIconKey } from "@/config/features";

interface FeatureIconProps {
  name: FeatureIconKey;
  className?: string;
}

export function FeatureIcon({ name, className }: FeatureIconProps) {
  switch (name) {
    case "clock":
      return <Clock className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "fingerprint":
      return <Fingerprint className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "timer":
      return <Timer className={className} aria-hidden="true" />;
  }
}
