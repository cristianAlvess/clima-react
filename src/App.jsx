import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./styles/weather.css";

const apiKey = "980c0b08b05b4c278a3181527262701";

export default function App() {
  const [cidade, setCidade] = useState("");
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState("");

  async function buscarClima() {
    if (!cidade) {
      setErro("Digite o nome da cidade!");
      return;
    }

    try {
      setErro("");

      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(cidade)}`;

      const response = await fetch(url);
      const json = await response.json();

      if (json.error) {
        if (json.error.code === 1006) {
          setErro("Cidade não encontrada!");
        } else if (json.error.code === 1002) {
          setErro("API Key inválida ou não inserida!");
        } else {
          setErro(json.error.message);
        }
        setDados(null);
        return;
      }

      setDados(json);
    } catch (e) {
      setErro("Erro ao buscar dados.");
    }
  }


  return (
    <div className="container">
      <h1>🌤️ Clima em Tempo Real</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Digite a cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
        />
        <button onClick={buscarClima}>Buscar</button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {dados && <WeatherCard dados={dados} />}
    </div>
  );
}
