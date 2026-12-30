import Image from "next/image";
import { cn } from "@/lib/utils";
import { MiniScreen, PhoneScreen } from "./MiniScreen";

/** A laptop whose lid opens when it appears. Shows a drawn screen or a real screenshot. */
export function Laptop({ preview, image, className }: { preview?: string; image?: string; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("[perspective:1600px]", className)}>
      <div className="origin-bottom in in-lid rounded-t-[1.1rem] border-[8px] border-b-[12px] border-[#10131c] bg-[#10131c] sm:border-[10px]">
        <div className="relative aspect-[16/9.4] overflow-hidden rounded-t-md bg-white">
          {image ? (
            <Image src={image} alt="" fill sizes="760px" loading="eager" className="object-cover object-top" />
          ) : (
            <MiniScreen preview={preview ?? ""} className="h-full" />
          )}
          <span className="in in-switch absolute inset-0 bg-[#10131c]" />
        </div>
      </div>
      <div className="relative -mx-[5%] h-3.5 rounded-b-2xl bg-[#8d93a1]">
        <span className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-lg bg-[#5c6270]" />
      </div>
    </div>
  );
}

export function Phone({ preview, className }: { preview: string; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("aspect-[1/2.05] overflow-hidden rounded-[1.7rem] border-[6px] border-[#10131c] bg-white", className)}>
      <PhoneScreen preview={preview} />
    </div>
  );
}

export function Tablet({ preview, className }: { preview: string; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("overflow-hidden rounded-[0.9rem] border-[6px] border-[#10131c] bg-white", className)}>
      <MiniScreen preview={preview} className="h-full" />
    </div>
  );
}
