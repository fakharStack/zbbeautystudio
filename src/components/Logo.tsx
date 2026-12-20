import { cn } from "@/lib/utils";

// Letter outlines for "Z" and "B" (Fraunces), so the monogram looks the same everywhere,
// including the favicon. This is the one and only logo for the site.
const Z_PATH =
  "M1063 1392 265 6 259 16H702Q758 16 800 28Q841 40 876 73Q911 106 947 170Q984 233 1031 336L1048 374Q1050 378 1052 380Q1055 382 1058 381Q1062 380 1063 377Q1064 374 1063 369L1003 -5Q1002 -13 1000 -17Q998 -21 994 -21Q990 -21 981 -16Q973 -10 961 -5Q949 0 934 0H49Q46 0 44 2Q43 3 43 5Q43 7 44 9Q45 11 46 12L846 1393L849 1384H429Q361 1384 313 1362Q264 1340 223 1286Q182 1232 137 1135L110 1072Q106 1065 103 1063Q99 1061 95 1062Q92 1063 91 1067Q91 1070 92 1076L151 1406Q153 1413 155 1416Q157 1419 161 1419Q167 1419 174 1414Q182 1410 193 1405Q204 1400 217 1400H1061Q1063 1400 1064 1400Q1065 1399 1065 1397Q1065 1396 1065 1395Q1065 1394 1063 1392Z";
const B_PATH =
  "M1168 339Q1168 188 1045 94Q922 0 689 0H80Q76 0 74 2Q72 4 72 6Q72 11 82 12L175 26Q193 29 202 36Q210 44 210 61V1348Q210 1360 203 1366Q195 1372 175 1374L82 1388Q72 1389 72 1394Q72 1397 74 1398Q76 1400 80 1400H534Q714 1400 837 1350Q960 1301 1024 1213Q1088 1125 1088 1010Q1088 915 1037 838Q986 762 891 717Q795 672 660 672L691 676Q832 676 940 632Q1047 588 1107 512Q1168 435 1168 339ZM608 664H386V680H627Q716 680 778 720Q839 759 871 831Q903 903 903 1002Q903 1116 856 1201Q809 1287 725 1335Q641 1383 531 1383H412V56Q412 35 426 26Q439 17 465 17H644Q745 17 816 58Q888 100 926 173Q964 246 964 341Q964 486 872 575Q779 664 608 664Z";

type Tone = "dark" | "light";

export function Monogram({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="47" fill="none" stroke="var(--gold)" strokeWidth="1.25" />
      <path
        d={Z_PATH}
        transform="translate(20.5 66) scale(0.0285 -0.0285)"
        fill={tone === "light" ? "var(--ivory)" : "var(--espresso)"}
      />
      <path
        d={B_PATH}
        transform="translate(46.5 74) scale(0.0285 -0.0285)"
        fill="var(--clay)"
      />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Monogram tone={tone} className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.3rem] tracking-tight",
            tone === "light" ? "text-ivory" : "text-espresso",
          )}
        >
          ZB Beauty
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium uppercase tracking-[0.34em]",
            tone === "light" ? "text-gold" : "text-clay-deep",
          )}
        >
          Studio
        </span>
      </span>
    </span>
  );
}
