const ctx = document.getElementById('salesChart');

const salesChart = new Chart(ctx, {
    type: 'line',

    data: {
        labels: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec'
        ],

        datasets: [{
            label: 'Monthly Sales',
            data: [
                12000,
                15000,
                13500,
                18000,
                22000,
                19500,
                24500,
                28000,
                26000,
                30000,
                32500,
                35000
            ],
            borderWidth: 2,
            tension: 0.4
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                display: true
            }
        },

        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});
const yearSelect = document.getElementById('yearSelect');

yearSelect.addEventListener('change', function () {

    const selectedYear = this.value;

    if (selectedYear === '2026') {
        salesChart.data.datasets[0].data = [
            12000, 15000, 13500, 18000,
            22000, 19500, 24500, 28000,
            26000, 30000, 32500, 35000
        ];
    }

    else if (selectedYear === '2025') {
        salesChart.data.datasets[0].data = [
            10000, 12500, 14000, 15500,
            17000, 18500, 20000, 21500,
            23000, 24500, 26000, 27500
        ];
    }

    else if (selectedYear === '2024') {
        salesChart.data.datasets[0].data = [
            8000, 9500, 11000, 12000,
            13500, 14500, 16000, 17500,
            18500, 20000, 21500, 23000
        ];
    }

    salesChart.update();
});