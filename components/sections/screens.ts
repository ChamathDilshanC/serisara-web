/**
 * @file screens.ts
 * @description Screenshots of the app and what they show. They were taken from a test
 *   version in a browser at the size of an iPhone (393 by 852 points), with sample data.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import home from "@/assets/screens/home.png";
import route from "@/assets/screens/route.png";
import weather from "@/assets/screens/weather.png";
import type { PhoneProps } from "@/components/site/phone";

type Screen = Pick<PhoneProps, "screen" | "alt" | "statusBar" | "isStatusBarLight">;

/** The screenshots of the hero, with the colour at the top of each. */
export const SCREENS = {
  home: {
    screen: home,
    alt: "Home screen of Serisara in Kandy: a search field, the weather now, popular places and a menu at the bottom.",
    statusBar: "#E6F0FA",
  },
  weather: {
    screen: weather,
    alt: "The weather at Diyaluma Falls on a blue sky: 20 degrees and partly cloudy, the next 24 hours, then wind, humidity, rain and the UV index.",
    statusBar: "#1257B4",
    isStatusBarLight: true,
  },
  route: {
    screen: route,
    alt: "A route with three stops: 20 minutes and 13 kilometres, then the arrival time and the weather at each stop.",
    statusBar: "#E6F0FA",
  },
} as const satisfies Record<string, Screen>;
