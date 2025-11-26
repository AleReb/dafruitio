// Adafruit IO Configuration (will be set by user login)
let ADAFRUIT_IO_USERNAME = "";
let ADAFRUIT_IO_KEY = "";

// Feed names for each finger
const FEEDS = {
    indice: 'indice',
    medio: 'medio',
    anular: 'anular',
    peque: 'peque'
};

// API Base URL
let API_BASE_URL = "";

// Global variables
let chart = null;
let allFeedsData = {};
let currentRange = '24h';

// Finger colors
const FINGER_COLORS = {
    indice: {
        base: 'rgb(102, 126, 234)',
        light: 'rgb(132, 156, 255)',
        lighter: 'rgb(162, 186, 255)',
        bg: 'rgba(102, 126, 234, 0.1)'
    },
    medio: {
        base: 'rgb(240, 147, 251)',
        light: 'rgb(250, 177, 255)',
        lighter: 'rgb(255, 207, 255)',
        bg: 'rgba(240, 147, 251, 0.1)'
    },
    anular: {
        base: 'rgb(79, 172, 254)',
        light: 'rgb(109, 202, 255)',
        lighter: 'rgb(139, 232, 255)',
        bg: 'rgba(79, 172, 254, 0.1)'
    },
    peque: {
        base: 'rgb(245, 87, 108)',
        light: 'rgb(255, 117, 138)',
        lighter: 'rgb(255, 147, 168)',
        bg: 'rgba(245, 87, 108, 0.1)'
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeLogin();
});

// Initialize login modal
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    const loginModal = document.getElementById('loginModal');

    // Check if credentials are stored in localStorage
    const storedUsername = localStorage.getItem('adafruit_username');
    const storedKey = localStorage.getItem('adafruit_key');

    if (storedUsername && storedKey) {
        // Auto-login with stored credentials
        ADAFRUIT_IO_USERNAME = storedUsername;
        ADAFRUIT_IO_KEY = storedKey;
        API_BASE_URL = `https://io.adafruit.com/api/v2/${ADAFRUIT_IO_USERNAME}/feeds`;
        loginModal.classList.add('hidden');
        initializeApp();
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const apiKey = document.getElementById('apiKey').value.trim();

        if (username && apiKey) {
            // Store credentials
            ADAFRUIT_IO_USERNAME = username;
            ADAFRUIT_IO_KEY = apiKey;
            API_BASE_URL = `https://io.adafruit.com/api/v2/${ADAFRUIT_IO_USERNAME}/feeds`;

            // Save to localStorage
            localStorage.setItem('adafruit_username', username);
            localStorage.setItem('adafruit_key', apiKey);

            // Hide modal and start app
            loginModal.classList.add('hidden');
            initializeApp();
        }
    });
}

// Initialize app after login
function initializeApp() {
    initializeEventListeners();
    fetchAllFeeds();
}

// Event Listeners
function initializeEventListeners() {
    // Range buttons
    const rangeButtons = document.querySelectorAll('[data-range]');
    rangeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            rangeButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentRange = e.target.dataset.range;
            updateChart();
        });
    });

    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', () => {
        fetchAllFeeds();
    });
}

// Fetch data from all feeds
async function fetchAllFeeds() {
    showLoading(true);
    hideError();

    try {
        // Fetch all feeds in parallel
        const feedPromises = Object.entries(FEEDS).map(async ([key, feedName]) => {
            const response = await fetch(`${API_BASE_URL}/${feedName}/data?limit=1000`, {
                headers: {
                    'X-AIO-Key': ADAFRUIT_IO_KEY
                }
            });

            if (!response.ok) {
                throw new Error(`Error fetching ${feedName}: ${response.status}`);
            }

            const data = await response.json();
            return { key, data };
        });

        const results = await Promise.all(feedPromises);

        // Process each feed's data
        allFeedsData = {};
        results.forEach(({ key, data }) => {
            if (!data || data.length === 0) {
                allFeedsData[key] = [];
                return;
            }

            // Parse phalanx data
            allFeedsData[key] = data.map(item => {
                const values = item.value.split(',').map(v => parseInt(v.trim()));
                return {
                    phalanx1: values[0] || 0,
                    phalanx2: values[1] || 0,
                    phalanx3: values[2] || 0,
                    timestamp: new Date(item.created_at),
                    id: item.id
                };
            }).reverse(); // Reverse to show oldest first
        });

        updateStats();
        updateChart();
        showLoading(false);

    } catch (error) {
        console.error('Error fetching data:', error);
        showError(`Error al cargar datos: ${error.message}`);
        showLoading(false);
    }
}

// Update statistics cards
function updateStats() {
    Object.entries(FEEDS).forEach(([key, feedName]) => {
        const data = allFeedsData[key] || [];

        if (data.length === 0) {
            document.getElementById(`${key}-p1`).textContent = '-';
            document.getElementById(`${key}-p2`).textContent = '-';
            document.getElementById(`${key}-p3`).textContent = '-';
            return;
        }

        // Get last values
        const lastData = data[data.length - 1];
        document.getElementById(`${key}-p1`).textContent = lastData.phalanx1;
        document.getElementById(`${key}-p2`).textContent = lastData.phalanx2;
        document.getElementById(`${key}-p3`).textContent = lastData.phalanx3;

        // Add active class if value is 1
        const p1El = document.getElementById(`${key}-p1`);
        const p2El = document.getElementById(`${key}-p2`);
        const p3El = document.getElementById(`${key}-p3`);

        p1El.className = `phalanx-value ${lastData.phalanx1 === 1 ? 'active' : ''}`;
        p2El.className = `phalanx-value ${lastData.phalanx2 === 1 ? 'active' : ''}`;
        p3El.className = `phalanx-value ${lastData.phalanx3 === 1 ? 'active' : ''}`;
    });
}

// Filter data based on selected range
function filterDataByRange(data, range) {
    if (range === 'all' || !data || data.length === 0) return data;

    const now = new Date();
    let cutoffDate;

    switch (range) {
        case '24h':
            cutoffDate = new Date(now - 24 * 60 * 60 * 1000);
            break;
        case '7d':
            cutoffDate = new Date(now - 7 * 24 * 60 * 60 * 1000);
            break;
        case '30d':
            cutoffDate = new Date(now - 30 * 24 * 60 * 60 * 1000);
            break;
        default:
            return data;
    }

    return data.filter(d => d.timestamp >= cutoffDate);
}

// Update or create chart
function updateChart() {
    const datasets = [];

    // Create datasets for each finger and phalanx
    Object.entries(FEEDS).forEach(([key, feedName]) => {
        const data = allFeedsData[key] || [];
        const filteredData = filterDataByRange(data, currentRange);
        const colors = FINGER_COLORS[key];

        if (filteredData.length === 0) return;

        // Phalanx 1
        datasets.push({
            label: `${feedName.charAt(0).toUpperCase() + feedName.slice(1)} - Falange 1`,
            data: filteredData.map(d => ({ x: d.timestamp, y: d.phalanx1 })),
            borderColor: colors.base,
            backgroundColor: colors.bg,
            borderWidth: 2,
            fill: false,
            tension: 0.1,
            pointRadius: 2,
            pointHoverRadius: 5,
            stepped: true
        });

        // Phalanx 2
        datasets.push({
            label: `${feedName.charAt(0).toUpperCase() + feedName.slice(1)} - Falange 2`,
            data: filteredData.map(d => ({ x: d.timestamp, y: d.phalanx2 })),
            borderColor: colors.light,
            backgroundColor: colors.bg,
            borderWidth: 2,
            fill: false,
            tension: 0.1,
            pointRadius: 2,
            pointHoverRadius: 5,
            stepped: true
        });

        // Phalanx 3
        datasets.push({
            label: `${feedName.charAt(0).toUpperCase() + feedName.slice(1)} - Falange 3`,
            data: filteredData.map(d => ({ x: d.timestamp, y: d.phalanx3 })),
            borderColor: colors.lighter,
            backgroundColor: colors.bg,
            borderWidth: 2,
            fill: false,
            tension: 0.1,
            pointRadius: 2,
            pointHoverRadius: 5,
            stepped: true
        });
    });

    const config = {
        type: 'line',
        data: { datasets },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        font: {
                            size: 11,
                            family: 'Inter'
                        },
                        padding: 10,
                        usePointStyle: true,
                        pointStyle: 'line'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 15, 35, 0.95)',
                    titleColor: '#fff',
                    bodyColor: 'rgba(255, 255, 255, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 0.5)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: getTimeUnit(currentRange),
                        displayFormats: {
                            hour: 'HH:mm',
                            day: 'dd MMM',
                            month: 'MMM yyyy'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.5)',
                        font: {
                            size: 11,
                            family: 'Inter'
                        }
                    }
                },
                y: {
                    min: -0.1,
                    max: 1.1,
                    ticks: {
                        stepSize: 1,
                        color: 'rgba(255, 255, 255, 0.5)',
                        font: {
                            size: 11,
                            family: 'Inter'
                        },
                        callback: function (value) {
                            return value === 0 ? 'OFF' : value === 1 ? 'ON' : '';
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                        drawBorder: false
                    }
                }
            }
        }
    };

    const canvas = document.getElementById('dataChart');

    if (chart) {
        chart.data = config.data;
        chart.options = config.options;
        chart.update('none');
    } else {
        chart = new Chart(canvas, config);
    }

    canvas.style.display = 'block';
}

// Get appropriate time unit for chart
function getTimeUnit(range) {
    switch (range) {
        case '24h':
            return 'hour';
        case '7d':
            return 'day';
        case '30d':
            return 'day';
        default:
            return 'day';
    }
}

// Show/hide loading state
function showLoading(show) {
    const loadingState = document.getElementById('loadingState');
    const canvas = document.getElementById('dataChart');

    if (show) {
        loadingState.style.display = 'flex';
        canvas.style.display = 'none';
    } else {
        loadingState.style.display = 'none';
    }
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Hide error message
function hideError() {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.style.display = 'none';
}
