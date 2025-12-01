import { useEffect } from "react";
import { useSelector } from "react-redux";
import dayjs from "../../lib/dayjsConfig";

export default function useDayjsLocaleSync() {
  const lang = useSelector((state) => state.language.lang);

  useEffect(() => {
    dayjs.locale(lang || "hy");
  }, [lang]);
}
