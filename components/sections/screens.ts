/**
 * @file screens.ts
 * @description Screenshots of the app and what they show. They were taken from a test
 *   version in a browser at the size of an iPhone (393 by 852 points), with sample data.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import type { CarouselSlide } from "@/components/site/phone-carousel";
import explore from "@/assets/screens/explore.png";
import homeSinhala from "@/assets/screens/home-sinhala.png";
import homeTamil from "@/assets/screens/home-tamil.png";
import home from "@/assets/screens/home.png";
import placeDetails from "@/assets/screens/place-details.png";
import route from "@/assets/screens/route.png";
import trip from "@/assets/screens/trip.png";
import weather from "@/assets/screens/weather.png";

/** The weather sheet dims the screen behind it, the status bar too. */
const DIMMED = "#8c8c8c";

export const SCREENS = {
  home: {
    screen: home,
    alt: "Home screen of Serisara: a search field, popular places around Kandy and a menu at the bottom.",
  },
  explore: {
    screen: explore,
    alt: "Explore nearby: places around Kandy within 10 kilometres, the weather there, and the nearest places with their distance.",
  },
  route: {
    screen: route,
    alt: "A route with three stops: 20 minutes and 13 kilometres, the arrival time and the weather at each stop, and a button to open it in Google Maps.",
  },
} as const;

export const CAROUSEL: CarouselSlide[] = [
  {
    ...SCREENS.home,
    title: "Start with a place",
    text: "Search, or look at what is popular and nearby.",
  },
  {
    ...SCREENS.explore,
    title: "Explore nearby",
    text: "Places within 5 to 50 km of you or of any town, with the weather there.",
  },
  {
    screen: placeDetails,
    alt: "Details of Diyaluma Falls: a photo area, the weather there, how long to stay, the kind of place and its rating.",
    title: "Know before you go",
    text: "What a place is, how long to stay and what the weather will do.",
  },
  {
    screen: weather,
    alt: "Weather of Diyaluma Falls: partly cloudy at 20 degrees, the next 24 hours, rainfall, wind, UV index, sunrise and sunset.",
    statusBar: DIMMED,
    title: "Weather by the hour",
    text: "The next 24 hours, rain, wind, UV, sunrise and sunset.",
  },
  {
    screen: trip,
    alt: "Planning a trip with three stops in Kandy, travelling by car, starting on Wednesday at 08:00.",
    title: "Plan the day",
    text: "Put the stops in order, say how long you stay and when you leave.",
  },
  {
    ...SCREENS.route,
    title: "Arrive on time",
    text: "When you reach each stop, and the weather then. Then go with Google Maps.",
  },
  {
    screen: homeSinhala,
    alt: "The home screen in Sinhala.",
    title: "සිංහලෙන්",
    titleLang: "si",
    text: "Every screen in Sinhala.",
  },
  {
    screen: homeTamil,
    alt: "The home screen in Tamil.",
    title: "தமிழில்",
    titleLang: "ta",
    text: "Every screen in Tamil.",
  },
];
