const entradaCidade = document.getElementById('city-input');
const botaoBuscar = document.getElementById('search-btn');
const containerClima = document.getElementById('weather-result');
const mensagemErro = document.getElementById('error-message');

const chaveApi = "cbf1d73ca332402faa2201633251308"; // Sua chave da WeatherAPI

async function buscarClima(cidade) {
    const cidadeFormatada = cidade.toLowerCase();
    try {
        const resposta = await fetch(`https://api.weatherapi.com/v1/current.json?key=${chaveApi}&q=${cidadeFormatada}&lang=pt`);

        if (!resposta.ok) {
            throw new Error(`Cidade '${cidade}' não encontrada.`);
        }

        const dados = await resposta.json();
        exibirClima(dados);

    } catch (erro) {
        exibirErro(erro.message);
    }
}

function exibirClima(dados) {
    containerClima.innerHTML = `
        <h2>${dados.location.name}, ${dados.location.region} - ${dados.location.country}</h2>
        <p class="local-time">Hora local: ${dados.location.localtime}</p>
        <div class="weather-main">
            <img src="https:${dados.current.condition.icon}" alt="${dados.current.condition.text}" />
            <p class="temperatura">${dados.current.temp_c}°C</p>
        </div>
        <p class="condicao">${dados.current.condition.text}</p>
        <div class="weather-details">
            <div class="detail-item"><span>Sensação</span><strong>${dados.current.feelslike_c}°C</strong></div>
            <div class="detail-item"><span>Umidade</span><strong>${dados.current.humidity}%</strong></div>
            <div class="detail-item"><span>Vento</span><strong>${dados.current.wind_kph} km/h</strong></div>
            <div class="detail-item"><span>Pressão</span><strong>${dados.current.pressure_mb} hPa</strong></div>
            <div class="detail-item"><span>Visibilidade</span><strong>${dados.current.vis_km} km</strong></div>
            <div class="detail-item"><span>Índice UV</span><strong>${dados.current.uv}</strong></div>
        </div>
    `;
    containerClima.classList.remove("hidden");
    mensagemErro.classList.add("hidden");
}

function exibirErro(mensagem) {
    mensagemErro.innerHTML = `<p>${mensagem}</p>`;
    mensagemErro.classList.remove("hidden");
    containerClima.classList.add("hidden");
}

botaoBuscar.addEventListener('click', () => {
    console.log("Botão clicado!");
    const nomeCidade = entradaCidade.value.trim();
    if (nomeCidade) {
        buscarClima(nomeCidade);
    } else {
        exibirErro('Por favor, digite o nome de uma cidade.');
    }
});

entradaCidade.addEventListener('keypress', (evento) => {
    if (evento.key === 'Enter') {
        botaoBuscar.click();
    }
});
