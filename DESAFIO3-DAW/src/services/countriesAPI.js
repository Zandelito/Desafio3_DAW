const BASE_URL = 'https://restcountries.com/v3.1';

export async function getAllCountries() {
  const response = await fetch(`${BASE_URL}/all?fields=name,flags,cca3,capital,region,population,languages`);
  if (!response.ok) {
    throw new Error(`Error al obtener países: ${response.status}`);
  }
  const data = await response.json();
  // Sort alphabetically
  return data.sort((a, b) =>
    (a.name?.common ?? '').localeCompare(b.name?.common ?? '')
  );
}

export async function getCountryByCode(code) {
  const response = await fetch(`${BASE_URL}/alpha/${code}`);
  if (!response.ok) {
    throw new Error(`Error al obtener el país: ${response.status}`);
  }
  const data = await response.json();
  return data[0] ?? null;
}
