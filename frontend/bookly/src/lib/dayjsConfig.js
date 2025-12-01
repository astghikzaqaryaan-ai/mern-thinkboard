// src/lib/dayjsConfig.js
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import updateLocale from "dayjs/plugin/updateLocale";
import "dayjs/locale/en";
import "dayjs/locale/ru";

dayjs.extend(relativeTime);
dayjs.extend(updateLocale);

// Define a custom Armenian locale object
const hyLocale = {
  name: "hy",
  relativeTime: {
    future: "մինչև %s",
    past: "%s առաջ",
    s: "մի քանի վայրկյան",
    m: "մեկ րոպե",
    mm: "%d րոպե",
    h: "մեկ ժամ",
    hh: "%d ժամ",
    d: "մեկ օր",
    dd: "%d օր",
    M: "մեկ ամիս",
    MM: "%d ամիս",
    y: "մեկ տարի",
    yy: "%d տարի",
  },
};

// Helper to format with Armenian
export function dayjsArmenian(date) {
  return dayjs(date).locale("en").fromNow(true, hyLocale);
}

// You can still use normal dayjs for en/ru
export default dayjs;
