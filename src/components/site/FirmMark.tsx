import type { ArchitectProfile } from "@/data/architectProfiles";

export default function FirmMark({
  profile,
  large = false,
  compact = false,
}: {
  profile: ArchitectProfile;
  large?: boolean;
  compact?: boolean;
}) {
  if (!profile.mark || profile.mark.permissionStatus !== "official-identifying-mark") return null;
  const size = large ? "h-10 max-w-[11rem]" : compact ? "h-6 max-w-[7.5rem]" : "h-7 max-w-[8.5rem]";
  return (
    <img
      src={profile.mark.src}
      alt=""
      className={`${profile.markOnInk ? "bg-ink px-1.5 py-1" : ""} ${size} w-auto object-contain`}
    />
  );
}
