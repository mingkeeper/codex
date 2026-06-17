export function StoreMap() {
  const roadEdge = {
    fill: "none",
    stroke: "#d9d5ca",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  } as const;
  const road = {
    fill: "none",
    stroke: "#fffaf2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  } as const;
  const path = {
    fill: "none",
    stroke: "rgba(255,255,255,0.82)",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  } as const;

  return (
    <div
      className="relative min-h-[320px] overflow-hidden rounded-lg border border-[#b9d4ce] bg-[#fbf5ea] shadow-[0_14px_34px_rgba(61,76,72,0.08)] sm:min-h-[386px]"
      role="img"
      aria-label="毛球研究所位于上海市宜川路街道陕西北路1620号，靠近长寿健康主题公园北侧。"
    >
      <svg
        className="h-full min-h-[320px] w-full sm:min-h-[386px]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 920 440"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="920" height="440" fill="#fbf5ea" />
        <path d="M78 78 L356 204 L190 430" {...roadEdge} strokeWidth={58} />
        <path d="M78 78 L356 204 L190 430" {...road} strokeWidth={48} />
        <path
          d="M508 -26 L646 108 L898 176"
          {...roadEdge}
          strokeWidth={62}
        />
        <path d="M508 -26 L646 108 L898 176" {...road} strokeWidth={52} />
        <path
          d="M680 -18 L762 100 L890 414"
          {...roadEdge}
          strokeWidth={56}
        />
        <path d="M680 -18 L762 100 L890 414" {...road} strokeWidth={46} />
        <path d="M12 402 L390 350 L918 244" {...roadEdge} strokeWidth={72} />
        <path d="M12 402 L390 350 L918 244" {...road} strokeWidth={60} />
        <path d="M-14 304 L268 392 L558 458" {...roadEdge} strokeWidth={46} />
        <path d="M-14 304 L268 392 L558 458" {...road} strokeWidth={36} />

        <path
          d="M230 110 L628 96 L748 294 L504 382 L86 340 Z"
          fill="#bce99d"
          stroke="#a9d98d"
          strokeWidth={4}
        />
        <path
          d="M252 210 C330 132 514 128 598 206 C682 284 540 356 420 336 C300 316 188 274 252 210 Z"
          fill="none"
          stroke="#e7f7d8"
          strokeWidth={16}
        />
        <path
          d="M304 248 C374 188 500 190 548 246 C592 300 500 324 424 316 C340 308 252 292 304 248 Z"
          fill="none"
          stroke="#f8fff0"
          strokeWidth={10}
        />
        <path
          d="M402 170 L412 334 M278 282 L626 198 M356 338 L470 220 M468 122 L468 368"
          {...path}
          strokeWidth={7}
        />
        <circle
          cx="430"
          cy="252"
          r="42"
          fill="#d9f4c4"
          stroke="#f8fff0"
          strokeWidth={8}
        />
        <path
          d="M400 252 C416 232 448 232 462 252 C444 270 418 272 400 252 Z"
          fill="#8fd5ca"
          stroke="#fffaf2"
          strokeWidth={5}
        />
        <text
          x="342"
          y="268"
          className="fill-[#4d5b57] text-[17px] font-extrabold"
        >
          长寿健康主题公园
        </text>

        {[
          [408, 18, 92, 62, 8],
          [536, 34, 92, 58, 8],
          [704, 118, 118, 78, 10],
          [62, 134, 112, 70, 10],
          [118, 356, 120, 58, 10]
        ].map(([x, y, width, height, radius]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={width}
            height={height}
            rx={radius}
            fill="#eee9df"
            stroke="#d8d0c3"
            strokeWidth={2}
          />
        ))}
        <text
          x="426"
          y="54"
          className="fill-[#6f7b77] text-sm font-extrabold"
        >
          华生大厦
        </text>
        <text
          x="553"
          y="70"
          className="fill-[#6f7b77] text-sm font-extrabold"
        >
          全季酒店
        </text>
        <text
          x="724"
          y="160"
          className="fill-[#6f7b77] text-sm font-extrabold"
        >
          千路公寓
        </text>
        <text
          x="80"
          y="176"
          className="fill-[#6f7b77] text-sm font-extrabold"
        >
          光明城市
        </text>
        <text
          x="140"
          y="392"
          className="fill-[#6f7b77] text-sm font-extrabold"
        >
          普陀科技大厦
        </text>

        <text
          x="164"
          y="72"
          className="fill-[#67736f] text-[15px] font-black"
          transform="rotate(25 164 72)"
        >
          澳门路
        </text>
        <text
          x="594"
          y="128"
          className="fill-[#67736f] text-[15px] font-black"
          transform="rotate(30 594 128)"
        >
          宜昌路
        </text>
        <text
          x="774"
          y="86"
          className="fill-[#67736f] text-[15px] font-black"
          transform="rotate(66 774 86)"
        >
          陕西北路
        </text>
        <text
          x="700"
          y="286"
          className="fill-[#67736f] text-[15px] font-black"
          transform="rotate(-13 700 286)"
        >
          长寿路
        </text>
        <text
          x="258"
          y="392"
          className="fill-[#67736f] text-[15px] font-black"
          transform="rotate(12 258 392)"
        >
          西康路
        </text>

        <g transform="translate(494 78)">
          <ellipse
            cx="0"
            cy="35"
            rx="66"
            ry="16"
            fill="rgba(235,130,110,0.18)"
          />
          <path
            d="M0 0 C-28 0 -50 22 -50 50 C-50 91 0 128 0 128 C0 128 50 91 50 50 C50 22 28 0 0 0 Z"
            fill="#eb826e"
            stroke="#fff7ed"
            strokeWidth={8}
          />
          <circle cx="0" cy="50" r="29" fill="#fffaf2" />
          <circle cx="-15" cy="42" r="6" fill="#2d8c7e" />
          <circle cx="15" cy="42" r="6" fill="#2d8c7e" />
          <circle cx="0" cy="58" r="7" fill="#2d8c7e" />
          <path
            d="M-14 66 C-7 75 7 75 14 66"
            fill="none"
            stroke="#2d8c7e"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M-24 28 C-35 20 -48 24 -50 38 M24 28 C35 20 48 24 50 38"
            fill="none"
            stroke="#fff7ed"
            strokeWidth={6}
            strokeLinecap="round"
          />
        </g>

        <g transform="translate(548 45)">
          <rect
            x="0"
            y="0"
            width="228"
            height="76"
            rx="8"
            fill="#ffffff"
            stroke="#e7d9ca"
            strokeWidth={3}
          />
          <path
            d="M18 62 C0 76 -20 78 -44 64"
            fill="none"
            stroke="#e7d9ca"
            strokeWidth={3}
          />
          <text
            x="18"
            y="31"
            className="fill-[#26302f] text-xl font-black"
          >
            毛球研究所
          </text>
          <text
            x="18"
            y="56"
            className="fill-[#2d8c7e] text-[15px] font-black"
          >
            陕西北路 1620 号
          </text>
        </g>

        <circle cx="720" cy="326" r="10" fill="#e9b45e" opacity="0.8" />
        <circle cx="62" cy="286" r="8" fill="#8fd5ca" opacity="0.85" />
        <path
          d="M822 56 h20 M832 46 v20"
          stroke="#eb826e"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d="M52 58 c9-15 31-15 40 0 c-14 8-26 8-40 0Z"
          fill="#f0c6b6"
        />
      </svg>
    </div>
  );
}
