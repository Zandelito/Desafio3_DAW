export function formatPopulation(num) {
  if (!num && num !== 0) return 'N/A';
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`;
  if (num >= 1_000_000)     return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000)         return `${(num / 1_000).toFixed(0)}K`;
  return num.toString();
}

export function getCapital(country) {
  return country?.capital?.[0] ?? null;
}

export function getLanguages(country) {
  const langs = country?.languages;
  if (!langs) return 'N/A';
  return Object.values(langs).join(', ');
}

export function getWeatherIconUrl(icon) {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}
