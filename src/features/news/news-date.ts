function parseLegacyNewsDate(value: string): Date | null {
  const parts = value.match(/^(\d{4})\s*-\s*(\d{1,2})\s*-\s*(\d{1,2})(?:\s+(\d{1,2}):(\d{2}))?$/);

  if (!parts) {
    return null;
  }

  const [, year, month, day, hour = "0", minute = "0"] = parts;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute)));

  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== Number(year) ||
    date.getUTCMonth() !== Number(month) - 1 ||
    date.getUTCDate() !== Number(day) ||
    date.getUTCHours() !== Number(hour) ||
    date.getUTCMinutes() !== Number(minute)
  ) {
    return null;
  }

  return date;
}

export function parseNewsDate(value: string): Date | null {
  const normalizedValue = value.trim();

  if (!normalizedValue) {
    return null;
  }

  const legacyDate = parseLegacyNewsDate(normalizedValue);

  if (legacyDate) {
    return legacyDate;
  }

  const timestamp = Date.parse(normalizedValue);

  if (!Number.isNaN(timestamp)) {
    return new Date(timestamp);
  }
  return null;
}

export function getNewsPublishedTime(value: string): string | undefined {
  return parseNewsDate(value)?.toISOString();
}

export function formatNewsDate(value: string, locale = "en"): string {
  const date = parseNewsDate(value);

  if (!date) {
    return value;
  }

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
