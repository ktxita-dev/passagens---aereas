document.getElementById('searchForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const departureDate = document.getElementById('departureDate').value;

    // Aqui você deve integrar com uma API real para buscar passagens
    // Este é um exemplo fictício de como você poderia exibir os resultados
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `<h2>Resultados para ${origin} - ${destination} em ${departureDate}</h2>`;
    resultsDiv.innerHTML += `<p>Passagem 1: R$ 500,00</p>`;
    resultsDiv.innerHTML += `<p>Passagem 2: R$ 600,00</p>`;
    resultsDiv.innerHTML += `<p>Passagem 3: R$ 700,00</p>`;
});
