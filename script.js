async function getCityCoordinates(cityName, locale) {
    const response = await axios.get(
        'https://geocoding-api.open-meteo.com/v1/search',
        {
        params: {
            name: cityName,
            count: 1,
            language: locale,
            format: 'json'
            }
        }
    );
    if (!response.data.results) {
        throw new Error('City not found');
    }
    return response.data.results[0];
}
async function getWeatherForecast(latitude, longitude, numberOfDays) {
    const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast',
        {
        params: {
            latitude,
            longitude,
            daily: 'temperature_2m_max,temperature_2m_min,weathercode',
            forecast_days: numberOfDays,
            timezone: 'auto'
            }
        }
    );
    return response.data;
}
    getCityCoordinates('Kyiv', 'en').then(city => {
    console.log('City:', city);
    return getWeatherForecast(city.latitude, city.longitude, 3);
        }).then(weather => {
    console.log('Weather:', weather);
});