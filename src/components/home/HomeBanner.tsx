import type { Banner, Product } from "@/lib/store-types";
import { AppBanner } from "./AppBanner";
import { ChatBanner } from "./ChatBanner";
import { LayersBanner } from "./LayersBanner";
import { ShelfBanner } from "./ShelfBanner";
import { SplitBanner } from "./SplitBanner";
import { StudioBanner } from "./StudioBanner";
import { SwitchBanner } from "./SwitchBanner";
import { WallBanner } from "./WallBanner";

const LAYOUTS = { layers: LayersBanner, split: SplitBanner, wall: WallBanner, chat: ChatBanner, switch: SwitchBanner, app: AppBanner, shelf: ShelfBanner };

/** Shows every published banner saved with this layout. */
export function HomeBanner({ layout, banners, products }: { layout: keyof typeof LAYOUTS | "studio"; banners: Banner[]; products: Product[] }) {
  return banners
    .filter((b) => b.layout === layout)
    .map((banner) => {
      const product = products.find((p) => banner.link === `/products/${p.slug}`);
      const Layout = layout === "studio" ? null : LAYOUTS[layout];
      return (
        <div key={banner.id} className="site-container">
          {Layout ? <Layout banner={banner} product={product} /> : <StudioBanner banner={banner} product={product} products={products} />}
        </div>
      );
    });
}
