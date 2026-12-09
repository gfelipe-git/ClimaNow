let botaoBuscarEl = document.querySelector('#btn-buscar');
let inputBuscar = document.querySelector('#buscar');
let valorDigitado;

botaoBuscarEl.addEventListener('click', () => {
    valorDigitado = inputBuscar.value.trim();

    if (valorDigitado === "") {
        window.alert('Digite Algo');
    }
    else
        pesquisarCidade();

});

inputBuscar.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        botaoBuscarEl.click();
    }
});

async function pesquisarCidade() {
    let resposta = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${valorDigitado}&count=5&language=pt&format=json`);

    let dados = await resposta.json();

    let latitude, longitude;

    if (dados.results && dados.results.length > 0) {

        latitude = dados.results[0].latitude;
        longitude = dados.results[0].longitude;

        console.log(latitude);
        console.log(longitude);

        pesquisarClima(latitude, longitude);
    }
    else
        window.alert('Cidade não encontrada');
}

async function pesquisarClima(latitude, longitude) {
    let resposta = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&timezone=auto`);

    let dados = await resposta.json();

    resultadoClimaEl.textContent = "Temperatura: " + dados.current.temperature_2m + " °C";
    sensacaoTermicaEl.textContent = "Sensação Térmica: " + dados.current.apparent_temperature + " °C";
    umidadeEl.textContent = "Umidade: " + dados.current.relative_humidity_2m + "%";
    velocidadeVentosEl.textContent = "Velocidade dos ventos: " + dados.current.wind_speed_10m + " km/h";
}

let resultadoClimaEl = document.querySelector('#texto-temperatura');
let sensacaoTermicaEl = document.querySelector('#texto-sensacao');
let umidadeEl = document.querySelector('#texto-umidade');
let velocidadeVentosEl = document.querySelector('#texto-ventos');