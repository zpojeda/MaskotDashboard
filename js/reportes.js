// Gráficos simulados con Chart.js
// Esta vista corresponde al módulo de Reportes del panel administrador.

// 1. Ventas por mes - gráfico de barras

const ctxVentas = document.getElementById('graficoVentas');

new Chart(ctxVentas, {
    type: 'bar',
    data: {
        labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
        datasets: [{
            label: 'Ventas en pesos',
            data: [2500000, 3100000, 2800000, 4200000, 3900000, 5100000],
            backgroundColor: '#DD403A'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            },
            title: {
                display: false
            }
        }
    }
});


// 2. Servicios más solicitados - gráfico circular

const ctxServicios = document.getElementById('graficoServicios');

new Chart(ctxServicios, {
    type: 'doughnut',
    data: {
        labels: ['Consulta', 'Vacunación', 'Baño', 'Peluquería', 'Urgencias'],
        datasets: [{
            label: 'Servicios',
            data: [35, 25, 20, 15, 5],
            backgroundColor: [
                '#DD403A',
                '#3E363F',
                '#F4A261',
                '#E9C46A',
                '#2A9D8F'
            ]
        }]
    },
    options: {
        responsive: true,
        cutout: '55%',
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});

// 3. Clientes nuevos - gráfico de línea

const ctxClientes = document.getElementById('graficoClientes');

new Chart(ctxClientes, {
    type: 'line',
    data: {
        labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
        datasets: [{
            label: 'Clientes nuevos',
            data: [12, 18, 15, 22, 28, 35],
            borderColor: '#DD403A',
            backgroundColor: 'rgba(221, 64, 58, 0.15)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        }
    }
});


// 4. Productos más vendidos - gráfico de barras horizontal

const ctxProductos = document.getElementById('graficoProductos');

new Chart(ctxProductos, {
    type: 'bar',
    data: {
        labels: ['Alimento', 'Collares', 'Camas', 'Juguetes', 'Vitaminas'],
        datasets: [{
            label: 'Cantidad vendida',
            data: [80, 45, 30, 55, 25],
            backgroundColor: '#3E363F'
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        }
    }
});