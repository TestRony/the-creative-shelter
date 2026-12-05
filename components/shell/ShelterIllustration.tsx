import { site } from "@/content/site";

export function ShelterIllustration() {
  const words = site.name.trim().split(/\s+/);
  const nameLine = words.slice(0, -1).join(" ").toUpperCase();
  const nameEnd = words.at(-1)?.toUpperCase() ?? "";

  return (
    <svg className="shelter-art" viewBox="0 0 620 500" role="img" aria-labelledby="shelter-art-title" fill="none">
      <title id="shelter-art-title">An orange shelter with an open door, a curious cat and a sleeping dog.</title>
      <defs>
        <pattern id="roof-hatching" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <path d="M0 0v9" stroke="#202020" strokeWidth="1" opacity=".38" />
        </pattern>
        <pattern id="shelter-dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".6" fill="#202020" opacity=".4" />
        </pattern>
        <pattern id="awning-stripes" width="29" height="45" patternUnits="userSpaceOnUse" patternTransform="skewX(-12)">
          <path d="M0 0h16v45H0z" fill="#ff7a30" />
        </pattern>
      </defs>
      <g stroke="#202020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="1.6">
          <path d="M86 160v20m-10-10h20M528 111v21m-10-10h20M552 147v12m-6-6h12M60 289v15m-7.5-7.5h15M564 310v19m-9.5-9.5h19" />
          <path d="M134 111c9-10 16-12 24-4 3-11 11-16 22-13" />
          <path d="M150 124c4-5 9-5 14-1 2-6 7-8 13-6" />
        </g>
        <circle cx="471" cy="114" r="44" fill="#ff7a30" stroke="none" opacity=".52" />
        <path d="M447 142c18 10 39 7 56-6m-50 13c12 5 25 5 36 2" strokeWidth="1.1" opacity=".45" />
        <path d="M45 441h529M77 453h485M112 465h83m229 0h65" strokeWidth="1.5" opacity=".55" />

        <path d="M150 209h335v224H150z" fill="#f98b4e" />
        <path d="M485 212l43 36v183h-43z" fill="#e65e25" />
        <path d="M485 212l43 36v183h-43z" fill="url(#shelter-dots)" stroke="none" />
        <path d="M153 215h329v13H153z" fill="#db5520" stroke="none" />
        <path d="M155 403h327v30H155z" fill="#df6229" stroke="none" />
        <path d="M142 434h353v8H142z" fill="#202020" />
        <path d="M494 434l34-9v8l-34 9z" fill="#202020" />
        <path d="M123 210l64-79 47 29 137-92 142 144z" fill="#ff7a30" strokeWidth="3.3" />
        <path d="M125 207l66-65 44 28 135-90 127 128z" fill="url(#roof-hatching)" stroke="none" />
        <path d="M123 210h390v10H123z" fill="#202020" />
        <path d="M234 158l137-90 142 144h-19L370 86l-123 82z" fill="#ffb889" />
        <path d="M123 210l64-79 47 29-12 8-35-22-54 64z" fill="#ffb889" />
        <path d="M487 191l58 46-16 11-43-35z" fill="#ff7a30" />
        <path d="M507 214l27 23" strokeWidth="1.4" />
        <path d="M358 61c5-10 18-11 24 .8 6-8 12-10 20-5-3 14-12 23-25 28-8-8-17-15-19-24z" fill="#fff5e6" transform="translate(-2 -5)" />
        <path d="M369 52c2-3 5-3 8-1" strokeWidth="1.3" />

        <path d="M265 171l106-73 84 84v21H265z" fill="#fff5e6" />
        <path d="M269 191h181v12H269z" fill="#f4dfc5" stroke="none" />
        <path d="M261 203h199" strokeWidth="1" />
        <g fill="#202020" stroke="none" textAnchor="middle" fontFamily="Space Grotesk Variable, Arial, sans-serif" fontWeight="700">
          <text x="369" y="151" fontSize={Math.min(12, 160 / Math.max(1, nameLine.length))} letterSpacing="2.4">{nameLine}</text>
          <text x="369" y="177" fontSize={Math.min(26, 161 / Math.max(1, nameEnd.length))} letterSpacing="1.15">{nameEnd}</text>
          <text x="369" y="192" fontSize="7" letterSpacing="2">A HOME FOR GOOD IDEAS</text>
        </g>
        <path d="M291 169h13m124 0h13" strokeWidth="1.25" />
        <circle cx="370" cy="119" r="4" fill="#ff7a30" strokeWidth="1.3" />

        <path d="M165 252h98v117h-98z" fill="#fff5e6" />
        <path d="M174 259h80v100h-80z" fill="#2a2927" />
        <path d="M179 283h71v35h-71z" fill="#38332d" stroke="none" />
        <path d="M178 306l71-31m-70 48l70-31" stroke="#fff5e6" strokeWidth="1.1" opacity=".27" />
        <path d="M214 260v99m-40-47h80" stroke="#fff5e6" strokeWidth="4.6" />
        <path d="M159 360h112v10H159z" fill="#fff5e6" />
        <path d="M164 251l12-23h73l17 23z" fill="#fff5e6" />
        <path d="M164 251l12-23h73l17 23z" fill="url(#awning-stripes)" />
        <path d="M164 251h102v6q-8 10-17 0-9 10-17 0-9 10-17 0-9 10-17 0-8 10-17 0-9 10-17 0z" fill="#fff5e6" />
        <path d="M180 251v6m17-6v6m17-6v6m17-6v6m17-6v6" strokeWidth="1.3" />
        <path d="M181 355c0-12 9-20 20-20 3 0 6 1 9 2 2-9 9-12 16-10l7-8 3 10 8 7c1 5-6 9-13 8-4 12-15 14-28 13z" fill="#ff7a30" />
        <path d="M225 336q2-3 4 0m11 1h6m-6 3 5 3" strokeWidth="1" />

        <path d="M291 433V293a68 68 0 0 1 136 0v140z" fill="#fff5e6" strokeWidth="3" />
        <path d="M303 433V293a56 56 0 0 1 112 0v140z" fill="#202020" />
        <path d="M310 421V296a49 49 0 0 1 98 0v125z" fill="#302823" stroke="none" />
        <path d="M311 416l95-68v78l-95 8z" fill="#40302b" stroke="none" />
        <path d="M359 246c28-4 48 24 49 47v126l-39-9V280c-1-12-5-24-10-34z" fill="#ff7a30" />
        <path d="M373 269q26 5 28 32v65l-24-6v-62q0-17-4-29z" fill="#f6a678" strokeWidth="1.7" />
        <path d="M377 376l24 5v26l-24-6z" fill="#dc622e" strokeWidth="1.6" />
        <circle cx="394" cy="373" r="2.8" fill="#202020" stroke="none" />
        <path d="M310 434h112v9H310z" fill="#fff5e6" />
        <path d="M286 443h146v8H286z" fill="#f9bd95" />
        <path d="M278 451h163v9H278z" fill="#fff5e6" />
        <path d="M321 453h76" strokeWidth="1.15" />

        <path d="M436 248h40v61h-40z" fill="#fff5e6" />
        <path d="M442 255h28v47h-28z" fill="#202020" />
        <path d="M445 280h22m-11-23v42" stroke="#fff5e6" strokeWidth="1.8" />
        <path d="M453 271l11-10m-13 16l7-6" stroke="#fff5e6" strokeWidth="1" opacity=".4" />
        <path d="M433 308h46v6h-46z" fill="#fff5e6" />
        <path d="M497 271l20 12v54l-20-6z" fill="#fff5e6" />
        <path d="M501 280l12 7v43l-12-4z" fill="#202020" />
        <path d="M507 285v42m-5-20 11 5" stroke="#fff5e6" strokeWidth="1.3" />
        <path d="M501 377l10-3m-10 15l14-5m-14 15l8-3m-337-9h22m-8 7h22m-23 7h9m245-74h18m-19 7h9" strokeWidth="1.15" opacity=".55" />

        <g>
          <path d="M99 431c-26-33-21-68-9-88 4 22 18 28 23 44-6-39 8-63 27-70-4 15-2 25 2 39 4 20-5 40-12 63 10-25 24-29 34-26-6 18-13 30-26 42z" fill="#fff5e6" />
          <path d="M133 337c-12 28-13 52-10 78m-25-48c4 15 9 27 15 38m33 6l-14 14" strokeWidth="1.5" />
          <path d="M98 417h49l-7 23h-35z" fill="#ff7a30" />
          <path d="M94 413h56v7H94z" fill="#fff5e6" />
        </g>
        <g>
          <path d="M516 424c-7-12-10-25-7-40 9 5 13 13 16 21 0-20 5-39 20-50 2 21-7 39-13 54 9-9 18-10 27-8-6 16-16 22-27 25z" fill="#fff5e6" />
          <path d="M531 419l11-48m-21 43l-7-17" strokeWidth="1.4" />
          <path d="M512 421h33l-6 20h-21z" fill="#ff7a30" />
        </g>

        <g className="hero-door-cat" fill="#ff7a30">
          <path d="M326 428c-9-6-9-15-1-20 3-2 8-2 11 0 3-4 4-9 10-10l-2-11 9 7q5-1 9 1l8-6-1 11c6 5 5 13-1 17 0 6-5 11-12 12z" />
          <path d="M326 422c-6 1-13-2-12-7 1-5 4-5 7-3" stroke="#ff7a30" strokeWidth="4" />
          <path d="M349 406q2-3 4 0m8 0q2-3 4 0m-10 5 3 1 2-1m1 15v-8" strokeWidth="1.25" />
          <path d="M348 411h-6m7 3-6 2m21-5h7m-7 3 6 2" strokeWidth="1" />
        </g>

        <g className="hero-floor-dog">
          <path d="M198 446c-12 5-20-3-16-9 3-5 11-4 15 0 6-14 20-21 38-20 13 0 20 5 25 12 8-4 18 0 21 7 3 1 9 2 9 7 0 6-13 8-28 8h-47c-8 0-13-1-17-5z" fill="#fff5e6" />
          <path d="M259 428c-10 0-15 8-10 13 4 4 12 0 15-5" fill="#ff7a30" />
          <path d="M269 440q3 3 6 0m9 2 5 1m-72 3q-5-6-2-11m26 12q-5-4-9-2" strokeWidth="1.3" />
          <path d="M221 422l9 3m-38 12l4 3" strokeWidth="1.4" />
        </g>
        <g fill="#ff7a30" stroke="none" className="hero-dog-zzz">
          <text x="278" y="422" fontSize="15" fontFamily="Caveat Variable, cursive">z z</text>
        </g>

        <g strokeWidth="1.2">
          <path d="M66 438c3-10 10-12 17-9m-10 8c-3-8-7-10-11-10m496 16c1-11 5-15 11-17m-11 15c-4-5-8-5-12-4M108 455l-10 4m408-3 10 4" />
          <path d="M77 376l-5-9m515 19 4-7m-4 20 7 1" opacity=".5" />
        </g>
      </g>
    </svg>
  );
}
