import { LightningElement, track } from 'lwc';
import getCryptoData from '@salesforce/apex/liveCrypto.getCryptoData';
import { loadScript } from 'lightning/platformResourceLoader';
import chartjs from '@salesforce/resourceUrl/chartjs';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class Ass5 extends LightningElement {

@track coins = [];
isLoading = true;

chartLoaded = false;
chartsRendered = false;
lastData;

lineChart;
barChart;

// 🔹 Lifecycle
connectedCallback() {
    this.initialize();
}

// 🔹 Load Chart.js
async initialize() {
    try {
        await loadScript(this, chartjs);
        this.chartLoaded = true;
        this.loadData();
    } catch (error) {
        this.showToast('Error', 'Chart.js failed to load', 'error');
    }
}

// 🔹 Fetch Data
async loadData() {
    this.isLoading = true;

    try {
        const data = await getCryptoData();

        // Store for rendering later
        this.lastData = data;
        this.chartsRendered = false;

        // Map coins
        this.coins = data.topCoins.map(c => ({
            name: c.name,
            symbol: c.symbol,
            price: c.price,
            marketCap: c.marketCap,
            change24h: c.change24h.toFixed(2),
            changeClass: c.change24h >= 0 ? 'green' : 'red'
        }));

    } catch (error) {
        this.showToast('Error', 'Failed to fetch crypto data', 'error');
    }

    this.isLoading = false;
}

// 🔹 Render charts AFTER DOM ready
renderedCallback() {
    if (this.chartLoaded && this.coins.length && !this.chartsRendered) {
        this.renderCharts(this.lastData);
        this.chartsRendered = true;
    }
}

// 🔹 Chart Rendering
renderCharts(data) {

    // Destroy old charts
    if (this.lineChart) this.lineChart.destroy();
    if (this.barChart) this.barChart.destroy();

    const lineCanvas = this.template.querySelector('.lineChart');
    const barCanvas = this.template.querySelector('.barChart');

    if (!lineCanvas || !barCanvas) return;

    const lineCtx = lineCanvas.getContext('2d');
    const barCtx = barCanvas.getContext('2d');

    // 📈 LINE CHART (Dual Axis Fix)
    this.lineChart = new window.Chart(lineCtx, {
        type: 'line',
        data: {
            labels: data.bitcoinPrices.map(p =>
                new Date(p.timestamp).toLocaleDateString()
            ),
            datasets: [
                {
                    label: 'Bitcoin',
                    data: data.bitcoinPrices.map(p => p.price),
                    borderColor: 'orange',
                    //tension: 0.3,
                    //yAxisID: 'y1'
                },
                {
                    label: 'Ethereum',
                    data: data.ethereumPrices.map(p => p.price),
                    borderColor: 'gray',
                    // tension: 0.3,
                    // yAxisID: 'y2'
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                // y1: {
                //     type: 'linear',
                //     position: 'left'
                // },
                // y2: {
                //     type: 'linear',
                //     position: 'right',
                //     grid: {
                //         drawOnChartArea: false
                //     }
                // }
            }
        }
    });

    // 📊 BAR CHART
    this.barChart = new window.Chart(barCtx, {
        type: 'bar',
        data: {
            labels: this.coins.map(c => c.name),
            datasets: [
                {
                    label: 'Market Cap',
                    data: this.coins.map(c => c.marketCap),
                    backgroundColor: [
                        '#4e73df',
                        '#1cc88a',
                        '#36b9cc',
                        '#f6c23e',
                        '#e74a3b'
                    ]
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    tick: {
                        callback: function(value) {
                            return '$' + value / 1e9 + 'B';
                        }
                    }
                }
            }
        }
    });
}

// 🔹 Toast helper
showToast(title, message, variant) {
    this.dispatchEvent(
        new ShowToastEvent({ title, message, variant })
    );
}

}
