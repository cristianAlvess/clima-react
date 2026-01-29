export default function WeatherCard({ dados }) {
  const info = dados.current;
  const local = dados.location;

  return (
    <div className="card">
      <h2><i>{local.name}, {local.country}</i></h2>
      <p>Atualizado em: {info.last_updated}</p>

      <p><strong>Temperatura:</strong> {info.temp_c} °C</p>
      <p><strong>Sensação térmica:</strong> {info.feelslike_c} °C</p>
      <p><strong>Condição:</strong> {info.condition.text}</p>
      <p><strong>Umidade:</strong> {info.humidity}%</p>
      <p><strong>Vento:</strong> {info.wind_kph} km/h</p>
      <p><strong>Pressão:</strong> {info.pressure_mb} mb</p>
    </div>
  );
}
