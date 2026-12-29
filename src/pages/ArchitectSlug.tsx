import { useParams } from "react-router-dom";
import ArchitectPlace from "@/pages/ArchitectPlace";
import ArchitectProfile from "@/pages/ArchitectProfile";
import { cityGuideBySlug } from "@/data/architectCities";

export default function ArchitectSlug() {
  const { city } = useParams();
  if (cityGuideBySlug(city)) return <ArchitectPlace />;
  return <ArchitectProfile />;
}
