const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

export async function getWeatherByCity(cityName) {
  if (!cityName) throw new Error('Nombre de ciudad requerido');
  if (!API_KEY || API_KEY === 'TU_API_KEY_AQUI') {
    throw new Error('API Key de OpenWeatherMap no configurada. Agrega tu clave en el archivo .env');
  }

  const url = `${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric&lang=es`;
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 401) throw new Error('API Key inválida. Verifica tu clave de OpenWeatherMap.');
    if (response.status === 404) throw new Error(`Ciudad "${cityName}" no encontrada en OpenWeatherMap.`);
    throw new Error(`Error del clima: ${response.status}`);
  }

  const data = await response.json();

  return {
    temperature: Math.round(data.main?.temp ?? 0),
    feelsLike:   Math.round(data.main?.feels_like ?? 0),
    humidity:    data.main?.humidity ?? 0,
    windSpeed:   data.wind?.speed ?? 0,
    description: data.weather?.[0]?.description ?? 'Sin descripción',
    icon:        data.weather?.[0]?.icon ?? '01d',
    cityName:    data.name ?? cityName,
  };
}
