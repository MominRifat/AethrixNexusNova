import Image from "next/image";
import { BatteryFull, ChevronDown, ChevronLeft, ChevronRight, Heart, Lock, Menu, Plus, RotateCw, Search, Share, ShoppingBag, SignalHigh, Star, UserRound, Wifi } from "lucide-react";
import { taka } from "@/lib/store-types";
import { cn } from "@/lib/utils";

/** Example shops with pictures we rendered ourselves. Sizes are in cqw, so a screen works as a tile or a whole laptop. */
const icon = "h-[1em] w-[1em] shrink-0";
const box = "relative h-full overflow-hidden leading-tight text-ink";

function Photo({ name, className, sizes }: { name: string; className?: string; sizes: string }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={`/showcase/${name}.webp`} alt="" fill sizes={sizes} loading="eager" className="object-cover" />
    </div>
  );
}

const GADGETS = [
  { name: "p-phone", label: "Nova 12 phone", price: 42900 },
  { name: "p-watch", label: "Fit watch S2", price: 5490 },
  { name: "p-headphones", label: "Studio headphones", price: 6200 },
  { name: "p-laptop", label: "Slim laptop 14", price: 78500 },
  { name: "p-speaker", label: "Room speaker", price: 3850 },
];

export function GadgetShop() {
  return (
    <div className={cn(box, "bg-white text-[1.35cqw]")}>
      <div className="flex items-center gap-[2cqw] px-[3cqw] py-[1.3cqw]">
        <span className="text-[2.2cqw] font-bold tracking-tight">
          Gadget<span className="text-brand">House</span>
        </span>
        <span className="mx-auto flex w-[42%] items-center rounded-full border border-line py-[0.3cqw] pl-[1.4cqw] pr-[0.3cqw] text-ink-3">
          Search products
          <span className="ml-auto grid h-[2.3cqw] w-[2.3cqw] place-items-center rounded-full bg-brand text-white"><Search className={icon} /></span>
        </span>
        <span className="flex items-center gap-[1.8cqw] font-medium">
          <span className="flex items-center gap-[0.5cqw]"><UserRound className={icon} /> Account</span>
          <span className="flex items-center gap-[0.5cqw]"><Heart className={icon} /> Wishlist</span>
          <span className="flex items-center gap-[0.5cqw]"><ShoppingBag className={icon} /> Cart</span>
        </span>
      </div>
      <div className="flex justify-between border-y border-line px-[3cqw] py-[1cqw] font-medium">
        {["Phones", "Laptops", "Tablets", "Watches", "Audio", "Home", "Gaming", "Offers"].map((m) => (
          <span key={m} className="flex items-center gap-[0.4cqw]">{m} <ChevronDown className="h-[1.1cqw] w-[1.1cqw] text-ink-3" /></span>
        ))}
      </div>
      <div className="relative">
        <Photo name="gadget-hero" sizes="900px" className="aspect-[1600/720]" />
        <div className="absolute left-[9%] top-[19%]">
          <p className="text-[1.25cqw] font-bold uppercase tracking-wide text-brand">Watches and audio</p>
          <p className="mt-[0.7cqw] text-[4.7cqw] font-bold leading-[1.04] tracking-[-0.03em]">Wear it.<br />Hear it.</p>
          <p className="mt-[1.1cqw] w-[24cqw] text-[1.4cqw] leading-snug">Watches, earbuds and headphones with official warranty.</p>
          <span className="mt-[1.6cqw] inline-block rounded-[0.6cqw] bg-brand px-[2.2cqw] py-[1cqw] font-semibold text-white">Shop now</span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-[1.3cqw] px-[3cqw] pt-[1.8cqw]">
        {GADGETS.map((g) => (
          <div key={g.name}>
            <Photo name={g.name} sizes="170px" className="aspect-square rounded-[1cqw]" />
            <p className="mt-[0.8cqw] font-medium">{g.label}</p>
            <p className="mt-[0.3cqw] font-bold">{taka(g.price)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FashionShop() {
  return (
    <div className={cn(box, "bg-[#1d4236] text-[1.7cqw] text-white")}>
      <Photo name="fashion-hero" sizes="700px" className="absolute! inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(8_30_23/0.62),transparent_62%)]" />
      <div className="relative flex items-center justify-between px-[4cqw] py-[3cqw] text-[2.2cqw]">
        <span className="flex gap-[2cqw]"><Menu className={icon} /><Search className={icon} /></span>
        <span className="text-[3.6cqw] font-medium tracking-[0.16em]">RONGIN</span>
        <span className="flex gap-[2cqw]"><UserRound className={icon} /><Heart className={icon} /><ShoppingBag className={icon} /></span>
      </div>
      <div className="absolute bottom-[14%] left-[6%]">
        <p className="text-[6.8cqw] font-medium leading-[1.02] tracking-[-0.03em]">Find your<br />own style</p>
        <p className="mt-[1.6cqw] w-[36cqw] text-[2cqw] leading-snug text-white/85">Bags, sarees and shoes picked for the new season.</p>
        <span className="mt-[2.6cqw] inline-block bg-white px-[4cqw] py-[1.7cqw] font-semibold text-ink">Shop now</span>
      </div>
      <span className="absolute left-[1.5%] top-1/2 grid h-[4cqw] w-[4cqw] place-items-center rounded-full border border-white/50"><ChevronLeft className={icon} /></span>
      <span className="absolute right-[1.5%] top-1/2 grid h-[4cqw] w-[4cqw] place-items-center rounded-full border border-white/50"><ChevronRight className={icon} /></span>
    </div>
  );
}

export function PerfumeShop() {
  return (
    <div className={cn(box, "bg-[#fffaf6] text-[4.4cqw]")}>
      <div className="flex items-center justify-between px-[5cqw] py-[3.4cqw] text-[5.4cqw]">
        <span className="flex gap-[3cqw]"><Menu className={icon} /><Search className={icon} /></span>
        <span className="font-medium tracking-[0.12em]">SHIULI</span>
        <span className="flex gap-[3cqw]"><UserRound className={icon} /><ShoppingBag className={icon} /></span>
      </div>
      <Photo name="perfume" sizes="300px" className="aspect-square" />
      <div className="grid grid-cols-3 gap-[2.4cqw] px-[5cqw] pt-[3cqw]">
        {["perfume", "perfume-2", "perfume-3"].map((n, i) => (
          <Photo key={n} name={n} sizes="90px" className={cn("aspect-square rounded-[2cqw]", i === 0 && "outline-[0.7cqw] outline-[#8a4a2b]")} />
        ))}
      </div>
      <div className="px-[5cqw] pt-[4.4cqw]">
        <p className="text-[3.5cqw] font-semibold uppercase tracking-[0.12em] text-[#9a5a36]">Eau de parfum</p>
        <p className="mt-[1.4cqw] text-[8cqw] font-medium tracking-tight">Shiuli, 50 ml</p>
        <p className="mt-[1.6cqw] flex gap-[0.8cqw] text-[#c9812f]">{[0, 1, 2, 3, 4].map((n) => <Star key={n} className={cn(icon, "fill-current")} />)}</p>
        <p className="mt-[2cqw] text-[7.4cqw] font-bold">{taka(3200)}</p>
        <p className="mt-[3cqw] rounded-[2cqw] bg-[#5b2d18] py-[3.4cqw] text-center font-semibold text-white">Add to cart</p>
      </div>
    </div>
  );
}

function Status({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-between font-semibold", className)}>
      9:41
      <span className="flex items-center gap-[0.4em]"><SignalHigh className={icon} /><Wifi className={icon} /><BatteryFull className="h-[1.3em] w-[1.3em]" /></span>
    </div>
  );
}

const frame = "relative flex h-full flex-col bg-[#f4f5f8] text-ink [container-type:inline-size]";

/** A computer screen: menu bar, browser bar, then the page. */
export function LaptopBrowser({ address, children }: { address: string; children: React.ReactNode }) {
  return (
    <div className={frame}>
      <div className="flex items-center gap-[1.4cqw] bg-white px-[1.4cqw] py-[0.45cqw] text-[1.05cqw]">
        {["Browser", "File", "Edit", "View", "History", "Window", "Help"].map((m, i) => <span key={m} className={i === 0 ? "font-bold" : undefined}>{m}</span>)}
        <span className="ml-auto flex items-center gap-[1cqw]"><BatteryFull className={icon} /><Wifi className={icon} /><Search className={icon} />9:41</span>
      </div>
      <div className="flex items-center gap-[1.2cqw] border-b border-line px-[1.4cqw] py-[0.7cqw] text-[1.25cqw] text-ink-3">
        <span className="flex gap-[0.6cqw]">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-[0.95cqw] w-[0.95cqw] rounded-full" style={{ background: c }} />)}</span>
        <ChevronLeft className={icon} /><ChevronRight className={icon} />
        <span className="mx-auto flex w-[38%] items-center justify-center gap-[0.6cqw] rounded-[0.6cqw] bg-[#e6e8ee] py-[0.4cqw] text-ink"><Lock className="h-[0.95cqw] w-[0.95cqw]" />{address}</span>
        <Share className={icon} /><Plus className={icon} />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

export function TabletBrowser({ address, children }: { address: string; children: React.ReactNode }) {
  return (
    <div className={frame}>
      <Status className="px-[2.4cqw] pb-[0.5cqw] pt-[1cqw] text-[1.7cqw]" />
      <div className="flex items-center gap-[1.8cqw] px-[2.4cqw] pb-[1.1cqw] text-[2cqw] text-ink-3">
        <ChevronLeft className={icon} /><ChevronRight className={icon} />
        <span className="mx-auto flex w-[46%] items-center justify-center gap-[0.8cqw] rounded-[1.2cqw] bg-[#e2e5ec] py-[0.7cqw] text-[1.7cqw] text-ink"><Lock className="h-[1.4cqw] w-[1.4cqw]" />{address}</span>
        <Share className={icon} /><Plus className={icon} />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

export function PhoneBrowser({ address, children }: { address: string; children: React.ReactNode }) {
  return (
    <div className={cn(frame, "bg-white")}>
      <Status className="px-[8cqw] pb-[1.5cqw] pt-[3.6cqw] text-[4.6cqw]" />
      <span className="absolute left-1/2 top-[2.6cqw] h-[6.4cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-black" />
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
      <div className="absolute inset-x-[5cqw] bottom-[3.4cqw] flex items-center gap-[2.4cqw] rounded-full border border-white bg-white/90 px-[4cqw] py-[2.7cqw] text-[4.4cqw] shadow-[0_2px_10px_rgb(11_29_75/0.22)]">
        <ChevronLeft className={icon} />
        <span className="mx-auto flex items-center gap-[1.4cqw]"><Lock className="h-[3.4cqw] w-[3.4cqw]" />{address}</span>
        <RotateCw className={icon} />
      </div>
    </div>
  );
}
