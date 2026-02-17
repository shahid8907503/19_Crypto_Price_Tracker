const cryptoBody = document.getElementById('crypto-body');
const searchInput = document.getElementById('coin-search');
const loading = document.getElementById('loading');

let coinsData = [];

// 1. Fetch Data from CoinGecko API
async function fetchCryptoData() {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false');
        const data = await response.json();
        coinsData = data;
        displayCoins(coinsData);
        loading.style.display = 'none';
    } catch (error) {
        console.error("Error fetching data:", error);
        cryptoBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">API rate limit reached. Please wait a minute.</td></tr>`;
    }
}

// 2. Display Data in Table
function displayCoins(coins) {
    cryptoBody.innerHTML = '';
    
    coins.forEach((coin, index) => {
        const priceChange = coin.price_change_percentage_24h;
        const priceClass = priceChange >= 0 ? 'price-up' : 'price-down';
        const sign = priceChange >= 0 ? '+' : '';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>
                <div class="coin-info">
                    <img src="${coin.image}" alt="${coin.name}">
                    <span>${coin.name}</span>
                </div>
            </td>
            <td style="text-transform: uppercase; color: #848e9c;">${coin.symbol}</td>
            <td>$${coin.current_price.toLocaleString()}</td>
            <td class="${priceClass}">${sign}${priceChange.toFixed(2)}%</td>
            <td>$${coin.market_cap.toLocaleString()}</td>
        `;
        cryptoBody.appendChild(row);
    });
}

// 3. Search Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filteredCoins = coinsData.filter(coin => 
        coin.name.toLowerCase().includes(term) || 
        coin.symbol.toLowerCase().includes(term)
    );
    displayCoins(filteredCoins);
});

// 4. Initial Call and Auto-Refresh (Every 60 seconds)
fetchCryptoData();
setInterval(fetchCryptoData, 60000);