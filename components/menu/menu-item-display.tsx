import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { bakeryMenuPhoto } from "@/config/bakery-photos";
import { Badge } from "@/components/ui/badge";
import type { MENU_ITEM_BY_SLUGS_QUERYResult } from "@/types/cms";

type MenuItemType = NonNullable<MENU_ITEM_BY_SLUGS_QUERYResult["item"]>;

interface MenuItemDisplayProps {
  item: MenuItemType;
}

export function MenuItemDisplay({ item }: MenuItemDisplayProps) {
  const fallbackPhoto = bakeryMenuPhoto(item.categories?.[0]?.slug?.current, item.slug?.current);
  const imageUrl = item.image?.asset
    ? urlFor(item.image.asset)
        .format("webp")
        .quality(80)
        .width(800)
        .height(800)
        .url()
    : fallbackPhoto?.src;

  const primaryCategory = item.categories?.[0];
  const itemSlug = item.slug?.current;

  return (
    <div className="relative">
      {/* Image */}
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-primary sm:rounded-lg">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={item.image?.asset ? item.image.alt || item.name || "" : fallbackPhoto?.alt || ""}
            width={800}
            height={800}
            className="h-full w-full object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px"
            priority
            style={
              itemSlug
                ? ({ viewTransitionName: `menu-item-image-${itemSlug}` } as React.CSSProperties)
                : undefined
            }
          />
        )}
      </div>

      {/* Category Badge on Image */}
      {primaryCategory && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="backdrop-blur-sm bg-white/90 text-black">
            {primaryCategory.title}
          </Badge>
        </div>
      )}
    </div>
  );
}
