import type { CSSProperties } from "react";
import { StackPreview } from "./stack-preview";
import { Icon } from "./ui";

const enter = (delay: number, duration = 340, opacity = 0.16, y = 7) =>
  ({
    "--enter-delay": `${delay}ms`,
    "--enter-duration": `${duration}ms`,
    "--enter-opacity": opacity,
    "--enter-y": `${y}px`,
  }) as CSSProperties;

const code = [
  ["01   // From idea to interface", "text-muted"],
  ['02   const builder = "GENEROUS";', "text-signal"],
  ['03   ship(["web", "mobile"]);', "text-paper"],
  ["04   solve(realWorldProblems);", "text-paper"],
  [">    Build ready.", "text-mint"],
];

const badges = [
  { label: "React", icon: "tech-react", w: 12.7563, h: 12.4868 },
  { label: "Git", icon: "tech-git", w: 11.6729, h: 11.6729 },
  { label: "Vercel", icon: "tech-vercel", w: 11.9167, h: 9.75 },
];

export function Workspace() {
  return (
    <div
      className="relative h-[329px] w-full shrink-0 overflow-hidden rounded-[20px] border border-[#4a3b68] tab:h-[430px] desk:h-[482px] desk:w-[526px]"
      style={{ backgroundImage: "linear-gradient(123deg, #201a3c 12.8%, #322350 59.2%, #17182c 92.8%)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-36"
        style={{
          backgroundImage: "linear-gradient(to right, #514368 1px, transparent 1px), linear-gradient(to bottom, #514368 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: "19px 17px",
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/terminal-g-large.svg"
        alt=""
        className="absolute top-[-32px] left-[186px] h-[191px] w-[195px] max-w-none tab:top-[-48px] tab:left-[492px] tab:h-[294px] tab:w-[299px] desk:top-[-53.5px] desk:left-[244.7px] desk:h-[327.8px] desk:w-[333.7px]"
      />
      <p className="code absolute top-[13px] left-[13px] text-[10px]/[14px] tracking-[0.03em] text-signal tab:top-[22px] tab:left-[22px] tab:text-[11px]/[15px]">
        [ 01 / WORKSPACE ]
      </p>

      {/* Portrait placeholder */}
      <div className="absolute top-[37px] right-[13px] h-[78px] w-[76px] rounded-[12px] border border-[#655783] bg-[#2e254b] tab:top-[44px] tab:right-[22px] tab:h-[108px] tab:w-[106px]">
        <div className="absolute top-[12px] left-[22.6px] size-[40px] origin-top-left scale-[0.72] tab:top-[22px] tab:left-[32px] tab:scale-100">
          <Icon name="profile" w={25.5} h={27.8333} className="absolute top-[6.6px] left-[7.25px]" />
        </div>
        <p className="code absolute inset-x-0 top-[56px] text-center text-[8px]/[11px] tracking-[0.03em] text-signal tab:top-[80px] tab:text-[10px]/[14px]">
          PORTRAIT
        </p>
      </div>

      {/* Editor window */}
      <div
        className="enter code absolute top-[126px] right-[19px] left-[17px] flex flex-col gap-[10px] rounded-[12px] border border-[#50436e] bg-[#13101f] px-[13px] py-[12px] text-[10px]/[14px] tracking-[0.03em] tab:top-[152px] tab:right-[59px] tab:left-[59px] tab:gap-[14px] tab:px-[19px] tab:py-[16px] tab:text-[13px]/[18px] desk:top-[153px] desk:right-auto desk:left-[40px] desk:w-[443px]"
        style={enter(350, 700, 0.06, 28)}
      >
        <div className="flex items-center justify-between">
          <span aria-hidden className="text-[8px]/[11px] text-signal tab:text-[10px]/[14px]">
            ● ● ●
          </span>
          <span className="text-muted tab:text-[12px]/[16px]">generous / build.ts</span>
        </div>
        {code.map(([line, color]) => (
          <p key={line} className={`whitespace-pre ${color}`}>
            {line}
          </p>
        ))}
      </div>

      <p className="code absolute top-[290px] left-[16px] rounded-[5px] border border-[#4e416c] bg-[#1e1a31] px-[10px] py-[5px] text-[9px]/[12px] tracking-[0.03em] whitespace-pre text-signal tab:top-[381px] tab:left-[22px] tab:text-[11px]/[15px] desk:top-[433px]">
        {"</>  WEB    ◇  UI    ▣  APP"}
      </p>

      <p
        className="enter code absolute top-[61px] left-[14px] flex items-center gap-[7px] max-[359px]:hidden rounded-[7px] border border-[#6a558d] bg-[#1b1730] px-[8px] py-[5px] text-[9px]/[13px] text-[#e1d9fa] tab:top-[83px] tab:left-[35px] tab:px-[11px] tab:py-[7px] tab:text-[11px]/[15px]"
        style={enter(0)}
      >
        <span className="text-[10px]/[14px] text-mint tab:text-[12px]/[17px]">↳</span>
        npm run build
        <span className="hidden text-mint tab:inline">✓</span>
      </p>

      <StackPreview className="absolute top-[40px] right-[93px] tab:top-[57px] tab:right-auto tab:left-[244px] desk:left-[256px]" />

      <p
        aria-hidden
        className="enter code absolute top-[89px] left-[174px] text-[16px]/[22px] text-signal opacity-63 tab:top-[359px] tab:left-[460px] tab:text-[22px]/[31px] desk:top-[411px] desk:left-[325px]"
        style={enter(190)}
      >
        <span className="max-[359px]:hidden tab:hidden">{"< />"}</span>
        <span className="hidden tab:inline">{"{ render() }"}</span>
      </p>

      <div
        className="enter absolute top-[289px] right-[15px] flex gap-[6px] tab:top-[388px] tab:right-[19px] desk:top-[440px]"
        style={enter(95)}
      >
        {badges.map((badge, index) => (
          <div
            key={badge.label}
            className={`code items-center gap-[5px] rounded-[6px] border border-[#594578] bg-[#251c3b] px-[6px] py-[5px] text-[9px]/[13px] text-[#e1d9fa] tab:flex tab:px-[7px] ${index ? "hidden" : "flex"}`}
          >
            <span className="flex size-[13px] items-center justify-center">
              <Icon name={badge.icon} w={badge.w} h={badge.h} />
            </span>
            <span className="hidden tab:inline">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
