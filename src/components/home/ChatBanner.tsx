import { MessageCircle, Mic, MousePointer2, Paperclip, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { BannerActions, BannerTitle, PhoneFrame, bannerBox, type BannerProps } from "./BannerParts";

const TALKS = [
  ["R", "Rafi", "এই পাঞ্জাবিটা কি নীল রঙে আছে?", "With AI"],
  ["N", "Nadia", "Where is my order?", "With AI"],
  ["T", "Tanvir", "ধন্যবাদ!", "With your team"],
  ["S", "Sadia", "Is cash on delivery available?", "With AI"],
  ["I", "Imran", "Can I pay with bKash?", "Closed"],
];

const REPLY = "জি, আমি আছি। কীভাবে সাহায্য করি?";

const CHAT: { isCustomer?: boolean; isTeam?: boolean; isNote?: boolean; text: string }[] = [
  { isCustomer: true, text: "এই পাঞ্জাবিটা কি নীল রঙে আছে?" },
  { isCustomer: false, text: "জি, নীল রঙে M, L আর XL সাইজ আছে।" },
  { isCustomer: true, text: "ঢাকায় ডেলিভারি কত দিনে?" },
  { isCustomer: false, text: "সাধারণত ১ থেকে ২ দিন। অর্ডার করে দেব?" },
  { isCustomer: true, text: "একজনের সাথে কথা বলা যাবে?" },
  { isNote: true, text: "Your team joined the chat" },
  { isCustomer: false, isTeam: true, text: REPLY },
  { isCustomer: true, text: "ধন্যবাদ!" },
];

/** Who is answering changes from the assistant, to waiting, to your team. */
function State() {
  return (
    <span className="mt-1 grid justify-items-start text-[13px] font-medium [&>span]:rounded-full [&>span]:px-2.5 [&>span]:py-0.5 [&>span]:[grid-area:1/1]">
      <span className="chat-ai loop bg-[#e6e1fb] text-[#4b2ca0]">With AI</span>
      <span className="chat-waits loop bg-[#ffe9c7] text-[#7a4100]">Waiting for you</span>
      <span className="chat-team loop bg-[#d6f5e5] text-ok">With your team</span>
    </span>
  );
}

function Bubbles({ isPhone = false }: { isPhone?: boolean }) {
  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3.5 text-sm leading-snug">
      {CHAT.map((m, i) => (
        <p
          key={m.text}
          style={{ animationName: `chat-${i + 1}` }}
          className={cn(
            "chat-bubble loop max-w-[80%] rounded-xl px-3.5 py-2 text-ink",
            m.isNote ? "self-center text-[13px] text-ink-3" : Boolean(m.isCustomer) === isPhone ? "self-end" : "self-start",
            m.isCustomer ? (isPhone ? "bg-ink text-white" : "bg-mist") : m.isTeam ? "bg-[#d6f5e5]" : !m.isNote && "bg-[#e6e1fb]"
          )}
        >
          {m.text}
        </p>
      ))}
    </div>
  );
}

/** A customer's phone beside the inbox the owner sees. The names and messages are examples. */
export function ChatBanner({ banner, product }: BannerProps) {
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "flex h-[790px] flex-col bg-[radial-gradient(circle_at_30%_0%,#ffa58c,#fb7862_60%)] text-ink lg:h-[717px]")}>
      <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-7 lg:h-[149px] lg:px-[46px] lg:py-0">
        <BannerTitle banner={banner} />
        <BannerActions banner={banner} product={product} />
      </div>
      <div aria-hidden="true" className="flex min-h-0 flex-1 justify-center gap-9 px-5 lg:px-[46px]">
        <PhoneFrame className="in in-rise flex h-[620px] w-[290px] shrink-0 flex-col">
          <div className="flex items-center gap-2.5 bg-ink px-4 pb-3.5 pt-9 text-[15px] font-semibold text-white">
            <MessageCircle size={18} /> Chat with us
          </div>
          <Bubbles isPhone />
        </PhoneFrame>
        <div className="in in-rise relative hidden min-w-0 flex-1 overflow-hidden rounded-t-2xl bg-white [--late:160ms] lg:grid lg:grid-cols-[262px_1fr]">
          <div className="border-r border-line p-4">
            <p className="px-1 font-semibold">Conversations</p>
            <ul className="mt-2">
              {TALKS.map(([letter, name, text, state], i) => (
                <li key={name} className={cn("flex gap-3 rounded-xl p-3", i === 0 && "bg-mist")}>
                  <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold", i === 0 ? "bg-ink text-white" : "bg-line")}>{letter}</span>
                  <span className="min-w-0 text-sm">
                    <b className="block font-semibold">{name}</b>
                    <span className="block truncate text-ink-3">{text}</span>
                    {i === 0 ? <State /> : <span className={cn("mt-1 inline-block rounded-full px-2.5 py-0.5 text-[13px] font-medium", state === "With AI" ? "bg-[#e6e1fb] text-[#4b2ca0]" : state === "Closed" ? "bg-line" : "bg-[#d6f5e5] text-ok")}>{state}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <div className="flex h-[62px] items-center justify-between border-b border-line px-4">
              <b className="font-semibold">Rafi</b>
              <span className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white">Take over</span>
            </div>
            <Bubbles />
            <div className="m-3 flex h-11 items-center gap-3 rounded-full border border-[#c9d1e0] pl-4 pr-1.5 text-sm text-ink-3">
              <Paperclip size={16} /> <span className="grid flex-1 [&>span]:[grid-area:1/1]">
                <span className="chat-blank loop">Type your reply</span>
                <span className="chat-type loop text-ink">{REPLY}</span>
              </span> <Mic size={16} />
              <span className="chat-send loop grid h-8 w-8 place-items-center rounded-full bg-brand text-white"><Send size={15} /></span>
            </div>
          </div>
          <MousePointer2 size={26} className="chat-hand loop absolute right-6 top-8 fill-ink text-white" />
        </div>
      </div>
    </section>
  );
}
