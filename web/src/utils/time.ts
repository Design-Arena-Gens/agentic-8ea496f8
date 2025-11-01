type LocalizedTime = {
  short: string;
  long: string;
};

export const formatInTimeZone = (date: Date, locale = "ru-RU", timeZone = "Europe/Moscow"): LocalizedTime => {
  const short = new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);

  const long = new Intl.DateTimeFormat(locale, {
    timeZone,
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "long"
  }).format(date);

  return { short, long };
};
