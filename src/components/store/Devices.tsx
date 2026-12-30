import Image from "next/image";
import { cn } from "@/lib/utils";
import { MiniScreen, PhoneScreen } from "./MiniScreen";
import { LaptopBrowser, PhoneBrowser, TabletBrowser } from "./ShopScreens";

/** What the address bar of a drawn screen says. */
const ADDRESSES: Record<string, string> = { "shop:gadget": "gadgethouse.example", "shop:fashion": "rongin.example", "shop:perfume": "shiuli.example" };
const addressOf = (preview: string) => ADDRESSES[preview] ?? "yourbusiness.example";

interface DeviceProps {
  preview?: string;
  /** A real screenshot to show instead of a drawn screen. */
  image?: string;
  address?: string;
  className?: string;
}

function Page({ preview = "", image, side = "top" }: { preview?: string; image?: string; side?: "top" | "left" }) {
  if (!image) return <MiniScreen preview={preview} className="h-full" />;
  return (
    <div className="relative h-full">
      <Image src={image} alt="" fill sizes="900px" loading="eager" className={cn("object-cover", side === "top" ? "object-top" : "object-left-top")} />
    </div>
  );
}

/** A laptop whose lid opens when it appears. Shows a drawn screen or a real screenshot. */
export function Laptop({ preview = "", image, address, className }: DeviceProps) {
  return (
    <div aria-hidden="true" className={cn("[perspective:1600px]", className)}>
      <div className="origin-bottom in in-lid rounded-t-[1.2rem] bg-[#07090f] p-[7px] pb-[11px] shadow-[inset_0_0_0_1.5px_#5d6473,inset_0_0_0_3px_#1a1e29]">
        <div className="relative aspect-[16/9.4] overflow-hidden rounded-t-[0.75rem] bg-white">
          <LaptopBrowser address={address ?? addressOf(preview)}>
            <Page preview={preview} image={image} />
          </LaptopBrowser>
          <span className="absolute left-1/2 top-0 h-[2.2%] w-[10%] -translate-x-1/2 rounded-b-md bg-[#07090f]" />
          <span className="in in-switch absolute inset-0 bg-[#10131c]" />
        </div>
      </div>
      <div className="relative -mx-[6%] h-3.5 rounded-b-[14px] rounded-t-[2px] bg-[linear-gradient(#e4e7ed,#aab0bd_35%,#6b7180)] shadow-[0_18px_30px_-8px_rgb(0_0_0/0.55)]">
        <span className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-lg bg-[linear-gradient(90deg,#7d8391,#b9bec9_20%,#b9bec9_80%,#7d8391)]" />
      </div>
    </div>
  );
}

const shell = "bg-[#07090f] shadow-[inset_0_0_0_1.5px_#7b8292,inset_0_0_0_3px_#1a1e29,0_18px_36px_-10px_rgb(0_0_0/0.6)]";

export function Phone({ preview = "", image, address, className }: DeviceProps) {
  return (
    <div aria-hidden="true" className={cn(shell, "aspect-[1/2.05] rounded-[1.9rem] p-[6px]", className)}>
      <div className="h-full overflow-hidden rounded-[1.55rem] bg-white">
        {image || preview.startsWith("shop:") ? (
          <PhoneBrowser address={address ?? addressOf(preview)}><Page preview={preview} image={image} side="left" /></PhoneBrowser>
        ) : (
          <PhoneScreen preview={preview} />
        )}
      </div>
    </div>
  );
}

export function Tablet({ preview = "", image, address, className }: DeviceProps) {
  return (
    <div aria-hidden="true" className={cn(shell, "rounded-[1.3rem] p-[8px]", className)}>
      <div className="h-full overflow-hidden rounded-[0.85rem] bg-white">
        <TabletBrowser address={address ?? addressOf(preview)}><Page preview={preview} image={image} side="left" /></TabletBrowser>
      </div>
    </div>
  );
}
