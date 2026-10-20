import { HoverEffect, HoverEffectItem } from "@/components/ui/card-hover-effect";
import { CINEVANE_CRAFTS, CraftId } from "@/lib/cinevane-films";

export default function CardHoverEffectDemo({
  selectedCraftId,
  onSelectCraft,
  audienceLens = "viewer",
}: {
  selectedCraftId?: CraftId | "all";
  onSelectCraft?: (craftId: CraftId) => void;
  audienceLens?: "viewer" | "critic" | "filmmaker";
}) {
  const items: HoverEffectItem[] = CINEVANE_CRAFTS.map((craft) => {
    const lensCopy =
      audienceLens === "viewer"
        ? craft.viewerBenefit
        : audienceLens === "critic"
        ? craft.criticBenefit
        : craft.filmmakerBenefit;

    return {
      id: craft.id,
      meta: `Craft ${String(craft.index).padStart(2, "0")} / 11`,
      badge: "1.0–5.0 Scale",
      title: craft.name,
      description: `${craft.description} ${lensCopy}`,
    };
  });

  return (
    <div className="max-w-6xl mx-auto">
      <HoverEffect
        items={items}
        selectedId={selectedCraftId === "all" ? undefined : selectedCraftId}
        onSelectItem={(item) => {
          if (item.id && onSelectCraft) {
            onSelectCraft(item.id as CraftId);
          }
        }}
      />
    </div>
  );
}
