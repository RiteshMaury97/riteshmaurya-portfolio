import { motionTokens } from "@/lib/animation/constants";

export const revealHidden = { opacity: 0, y: 22 };
export const revealVisible = { opacity: 1, y: 0 };
export const revealTransition = {
  duration: motionTokens.enter,
  ease: motionTokens.ease,
};
