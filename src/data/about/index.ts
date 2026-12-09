import { AboutApproach } from "./approach";
import { AboutHeader } from "./header";
import { AboutJourney } from "./journey";

export const AboutContent = {
  header: AboutHeader,
  journey: AboutJourney,
  approach: AboutApproach,
};

export type AboutContent = typeof AboutContent;
