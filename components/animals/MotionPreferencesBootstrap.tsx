import { preferenceKey, reduceMotionBit } from "./preferences";

const script = `try{if(Number(localStorage.getItem(${JSON.stringify(preferenceKey)}))&${reduceMotionBit})document.documentElement.setAttribute("data-shelter-reduced","")}catch{}`;

export function MotionPreferencesBootstrap() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
