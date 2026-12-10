import { AboutApproach } from "./approach";
import { AboutHeader } from "./header";
import { AboutJourney } from "./journey";
import { AboutPersonal } from "./personal";

export const AboutContent = {
  header: AboutHeader,
  journey: AboutJourney,
  approach: AboutApproach,
  personal: AboutPersonal,
};

export type AboutContent = typeof AboutContent;
