// ============================================
// D3.js vs Chart.js vs Recharts - Interactive Demo
// ============================================

// Sample Data
let sampleData = [
    { name: 'Jan', value: 65 },
    { name: 'Feb', value: 78 },
    { name: 'Mar', value: 90 },
    { name: 'Apr', value: 81 },
    { name: 'May', value: 95 },
    { name: 'Jun', value: 72 }
];

// Chart.js instance
let chartJsInstance = null;
let currentChartType = 'bar';

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initComparisonTable();
    initLiveDemo();
    initScenarios();
    initDecisionTree();
    initCodeExamples();
    initSummary();
    initEventListeners();
});

// Comparison Table Data
const comparisonData = [
    { feature: '📚 Learning Curve', d3: { rating: 90, label: 'Steep', class: 'rating-hard' }, chartjs: { rating: 30, label: 'Easy', class: 'rating-excellent' }, recharts: { rating: 50, label: 'Moderate', class: 'rating-good' } },
    { feature: '🎨 Customization', d3: { rating: 100, label: 'Unlimited', class: 'rating-excellent' }, chartjs: { rating: 60, label: 'Good', class: 'rating-good' }, recharts: { rating: 70, label: 'Very Good', class: 'rating-good' } },
    { feature: '⚡ Setup Speed', d3: { rating: 30, label: 'Slow', class: 'rating-hard' }, chartjs: { rating: 95, label: 'Very Fast', class: 'rating-excellent' }, recharts: { rating: 85, label: 'Fast', class: 'rating-excellent' } },
    { feature: '✨ Animations', d3: { rating: 100, label: 'Full Control', class: 'rating-excellent' }, chartjs: { rating: 70, label: 'Built-in', class: 'rating-good' }, recharts: { rating: 65, label: 'Built-in', class: 'rating-good' } },
    { feature: '🚀 Performance', d3: { rating: 90, label: 'Excellent', class: 'rating-excellent' }, chartjs: { rating: 95, label: 'Best (Canvas)', class: 'rating-excellent' }, recharts: { rating: 75, label: 'Good', class: 'rating-good' } },
    { feature: '⚛️ React Integration', d3: { rating: 50, label: 'Manual', class: 'rating-medium' }, chartjs: { rating: 60, label: 'Via Wrapper', class: 'rating-good' }, recharts: { rating: 100, label: 'Native', class: 'rating-excellent' } },
    { feature: '📈 Chart Types', d3: { rating: 100, label: 'Unlimited', class: 'rating-excellent' }, chartjs: { rating: 65, label: '8 Built-in', class: 'rating-good' }, recharts: { rating: 70, label: '11 Built-in', class: 'rating-good' } },
    { feature: '📊 Large Datasets', d3: { rating: 85, label: 'Excellent', class: 'rating-excellent' }, chartjs: { rating: 95, label: 'Best', class: 'rating-excellent' }, recharts: { rating: 55, label: 'Moderate', class: 'rating-medium' } }
];

function initComparisonTable() {
    const tbody = document.getElementById('comparison-body');
    if (!tbody) return;
    
    tbody.innerHTML = comparisonData.map(row => `
        <tr>
            <td>${row.feature}</td>
            <td class="${row.d3.class}">
                <div class="rating-bar"><div class="rating-fill" style="width: ${row.d3.rating}%"></div></div>
                <span>${row.d3.label}</span>
            </td>
            <td class="${row.chartjs.class}">
                <div class="rating-bar"><div class="rating-fill" style="width: ${row.chartjs.rating}%"></div></div>
                <span>${row.chartjs.label}</span>
            </td>
            <td class="${row.recharts.class}">
                <div class="rating-bar"><div class="rating-fill" style="width: ${row.recharts.rating}%"></div></div>
                <span>${row.recharts.label}</span>
            </td>
        </tr>
    `).join('');
}

// Live Demo Functions
function initLiveDemo() {
    renderAllCharts();
}

function renderAllCharts() {
    renderD3Chart();
    renderChartJsChart();
    renderRechartsSimulation();
}

function renderD3Chart() {
    const container = document.getElementById('d3-chart');
    if (!container) return;
    
    const startTime = performance.now();
    container.innerHTML = '';
    
    const margin = { top: 20, right: 20, bottom: 40, left: 40 };
    const width = container.clientWidth - margin.left - margin.right;
    const height = 240 - margin.top - margin.bottom;
    
    const svg = d3.select(container)
        .append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    if (currentChartType === 'bar') {
        const x = d3.scaleBand().range([0, width]).padding(0.3).domain(sampleData.map(d => d.name));
        const y = d3.scaleLinear().range([height, 0]).domain([0, d3.max(sampleData, d => d.value)]);
        
        svg.selectAll('.bar')
            .data(sampleData)
            .enter().append('rect')
            .attr('class', 'bar')
            .attr('x', d => x(d.name))
            .attr('width', x.bandwidth())
            .attr('y', height)
            .attr('height', 0)
            .attr('fill', '#f59e0b')
            .attr('rx', 4)
            .transition().duration(800).ease(d3.easeElastic)
            .attr('y', d => y(d.value))
            .attr('height', d => height - y(d.value));
        
        svg.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(x)).selectAll('text').style('fill', '#94a3b8');
        svg.append('g').call(d3.axisLeft(y).ticks(5)).selectAll('text').style('fill', '#94a3b8');
        svg.selectAll('.domain, .tick line').style('stroke', '#334155');
    } else if (currentChartType === 'line') {
        const x = d3.scalePoint().range([0, width]).domain(sampleData.map(d => d.name));
        const y = d3.scaleLinear().range([height, 0]).domain([0, d3.max(sampleData, d => d.value)]);
        
        const line = d3.line().x(d => x(d.name)).y(d => y(d.value)).curve(d3.curveMonotoneX);
        
        svg.append('path').datum(sampleData).attr('fill', 'none').attr('stroke', '#f59e0b').attr('stroke-width', 3).attr('d', line);
        svg.selectAll('.dot').data(sampleData).enter().append('circle').attr('cx', d => x(d.name)).attr('cy', d => y(d.value)).attr('r', 6).attr('fill', '#f59e0b');
        
        svg.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(x)).selectAll('text').style('fill', '#94a3b8');
        svg.append('g').call(d3.axisLeft(y).ticks(5)).selectAll('text').style('fill', '#94a3b8');
        svg.selectAll('.domain, .tick line').style('stroke', '#334155');
    } else if (currentChartType === 'pie') {
        const radius = Math.min(width, height) / 2;
        const g = svg.append('g').attr('transform', `translate(${width / 2},${height / 2})`);
        
        const pie = d3.pie().value(d => d.value);
        const arc = d3.arc().innerRadius(radius * 0.4).outerRadius(radius);
        const colors = ['#f59e0b', '#fbbf24', '#fcd34d', '#fde68a', '#fef3c7', '#fef9c3'];
        
        g.selectAll('.arc').data(pie(sampleData)).enter().append('path').attr('d', arc).attr('fill', (d, i) => colors[i % colors.length]).attr('stroke', '#0a0a0f').attr('stroke-width', 2);
    }
    
    const endTime = performance.now();
    document.getElementById('d3-time').textContent = `${(endTime - startTime).toFixed(1)}ms`;
}

function renderChartJsChart() {
    const canvas = document.getElementById('chartjs-chart');
    if (!canvas) return;
    
    const startTime = performance.now();
    
    if (chartJsInstance) {
        chartJsInstance.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const chartConfig = {
        type: currentChartType === 'pie' ? 'doughnut' : currentChartType,
        data: {
            labels: sampleData.map(d => d.name),
            datasets: [{
                label: 'Value',
                data: sampleData.map(d => d.value),
                backgroundColor: currentChartType === 'pie' ? ['#ec4899', '#f472b6', '#f9a8d4', '#fbcfe8', '#fce7f3', '#fdf2f8'] : 'rgba(236, 72, 153, 0.8)',
                borderColor: currentChartType === 'line' ? '#ec4899' : 'transparent',
                borderWidth: currentChartType === 'line' ? 3 : 0,
                borderRadius: 6,
                tension: 0.4,
                fill: currentChartType === 'line' ? false : true,
                pointRadius: currentChartType === 'line' ? 6 : 0,
                pointBackgroundColor: '#ec4899'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: currentChartType !== 'pie' ? {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' }, beginAtZero: true }
            } : {}
        }
    };
    
    chartJsInstance = new Chart(ctx, chartConfig);
    
    const endTime = performance.now();
    document.getElementById('chartjs-time').textContent = `${(endTime - startTime).toFixed(1)}ms`;
}

function renderRechartsSimulation() {
    const container = document.getElementById('recharts-chart');
    if (!container) return;
    
    const codeExamples = {
        bar: `<BarChart data={data}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Bar dataKey="value" 
       fill="#06b6d4" />
</BarChart>`,
        line: `<LineChart data={data}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" 
        dataKey="value" 
        stroke="#06b6d4" />
</LineChart>`,
        pie: `<PieChart>
  <Pie data={data} 
       dataKey="value"
       nameKey="name"
       innerRadius={40}
       fill="#06b6d4" />
  <Tooltip />
</PieChart>`
    };
    
    container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <p style="color: #64748b; margin-bottom: 16px;">📝 Recharts requires React</p>
            <pre style="background: rgba(6,182,212,0.1); padding: 16px; border-radius: 12px; text-align: left; font-family: 'Fira Code', monospace; font-size: 0.8rem; color: #22d3ee; overflow-x: auto;">${codeExamples[currentChartType]}</pre>
        </div>
    `;
}

// Scenarios
const scenarios = [
    { icon: '🏢', title: 'Dashboard with Standard Charts', desc: 'Building an admin dashboard with bar, line, and pie charts', lib: 'Chart.js', libClass: 'chartjs-text', reason: 'Quick setup, built-in responsiveness' },
    { icon: '⚛️', title: 'React Application', desc: 'Adding charts to an existing React/Next.js project', lib: 'Recharts', libClass: 'recharts-text', reason: 'Native React components, declarative API' },
    { icon: '🗺️', title: 'Interactive Data Visualization', desc: 'Creating custom geographic maps or network graphs', lib: 'D3.js', libClass: 'd3-text', reason: 'Full control over rendering' },
    { icon: '🎬', title: 'Animated Storytelling', desc: 'Building scrollytelling or animated data stories', lib: 'D3.js', libClass: 'd3-text', reason: 'Complete animation control' },
    { icon: '⏰', title: 'Quick Prototype', desc: 'Need to show data visualization in hours, not days', lib: 'Chart.js', libClass: 'chartjs-text', reason: 'Minimal setup, quick results' },
    { icon: '🔬', title: 'Scientific Visualization', desc: 'Complex multi-dimensional data visualization', lib: 'D3.js', libClass: 'd3-text', reason: 'Custom scales, complex layouts' }
];

function initScenarios() {
    const grid = document.getElementById('scenarios-grid');
    if (!grid) return;
    
    grid.innerHTML = scenarios.map(s => `
        <div class="scenario-card">
            <div class="scenario-icon">${s.icon}</div>
            <h4>${s.title}</h4>
            <p>${s.desc}</p>
            <div class="recommendation">
                <span class="rec-label">Best Choice:</span>
                <span class="rec-lib ${s.libClass}">${s.lib}</span>
            </div>
            <div class="scenario-reason">${s.reason}</div>
        </div>
    `).join('');
}

// Decision Tree
function initDecisionTree() {
    const tree = document.getElementById('decision-tree');
    if (!tree) return;
    
    tree.innerHTML = `
        <div class="question-card active" id="q1">
            <div class="question-number">1</div>
            <h4>Are you using React?</h4>
            <div class="question-buttons">
                <button class="q-btn" data-next="q2">Yes</button>
                <button class="q-btn" data-next="q3">No</button>
            </div>
        </div>
        <div class="question-card" id="q2">
            <div class="question-number">2</div>
            <h4>Do you need highly custom visualizations?</h4>
            <p class="question-hint">(Maps, networks, custom shapes)</p>
            <div class="question-buttons">
                <button class="q-btn" data-result="d3">Yes, very custom</button>
                <button class="q-btn" data-result="recharts">No, standard charts</button>
            </div>
        </div>
        <div class="question-card" id="q3">
            <div class="question-number">2</div>
            <h4>What's your priority?</h4>
            <div class="question-buttons">
                <button class="q-btn" data-result="chartjs">Speed & Simplicity</button>
                <button class="q-btn" data-result="d3">Full Control & Customization</button>
            </div>
        </div>
        <div class="result-card" id="result-d3">
            <div class="result-icon d3-bg">🎨</div>
            <h3>D3.js is Your Best Choice!</h3>
            <p>You need the power and flexibility that only D3 can provide.</p>
            <div class="result-tips"><h5>Getting Started:</h5><ul><li>Start with Observable tutorials</li><li>Learn SVG basics first</li><li>Practice with simple bar charts</li></ul></div>
            <button class="restart-btn" onclick="restartDecision()">Start Over</button>
        </div>
        <div class="result-card" id="result-chartjs">
            <div class="result-icon chartjs-bg">⚡</div>
            <h3>Chart.js is Your Best Choice!</h3>
            <p>Beautiful, responsive charts with minimal code. Perfect for dashboards.</p>
            <div class="result-tips"><h5>Getting Started:</h5><ul><li>npm install chart.js</li><li>Check the extensive documentation</li><li>Use plugins for extra features</li></ul></div>
            <button class="restart-btn" onclick="restartDecision()">Start Over</button>
        </div>
        <div class="result-card" id="result-recharts">
            <div class="result-icon recharts-bg">⚛️</div>
            <h3>Recharts is Your Best Choice!</h3>
            <p>Built specifically for React with declarative component API.</p>
            <div class="result-tips"><h5>Getting Started:</h5><ul><li>npm install recharts</li><li>Import components you need</li><li>Pass data as props</li></ul></div>
            <button class="restart-btn" onclick="restartDecision()">Start Over</button>
        </div>
    `;
    
    // Add event listeners for decision tree
    tree.querySelectorAll('.q-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const next = this.dataset.next;
            const result = this.dataset.result;
            
            tree.querySelectorAll('.question-card, .result-card').forEach(c => c.classList.remove('active'));
            
            if (result) {
                document.getElementById(`result-${result}`).classList.add('active');
            } else if (next) {
                document.getElementById(next).classList.add('active');
            }
        });
    });
}

function restartDecision() {
    const tree = document.getElementById('decision-tree');
    tree.querySelectorAll('.question-card, .result-card').forEach(c => c.classList.remove('active'));
    document.getElementById('q1').classList.add('active');
}

// Code Examples
function initCodeExamples() {
    const container = document.getElementById('code-comparison');
    if (!container) return;
    
    const d3Code = `// D3.js Bar Chart
const svg = d3.select('#chart')
  .append('svg')
  .attr('width', 400)
  .attr('height', 300);

const x = d3.scaleBand()
  .domain(data.map(d => d.name))
  .range([0, 360])
  .padding(0.2);

const y = d3.scaleLinear()
  .domain([0, d3.max(data, d => d.value)])
  .range([260, 0]);

svg.selectAll('rect')
  .data(data)
  .enter()
  .append('rect')
  .attr('x', d => x(d.name))
  .attr('y', d => y(d.value))
  .attr('width', x.bandwidth())
  .attr('height', d => 260 - y(d.value))
  .attr('fill', '#f59e0b');`;

    const chartjsCode = `// Chart.js Bar Chart
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: data.map(d => d.name),
    datasets: [{
      data: data.map(d => d.value),
      backgroundColor: '#ec4899'
    }]
  },
  options: {
    responsive: true
  }
});`;

    const rechartsCode = `// Recharts Bar Chart (JSX)
import { BarChart, Bar, XAxis, YAxis } 
  from 'recharts';

function MyChart({ data }) {
  return (
    <BarChart data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Bar dataKey="value" 
           fill="#06b6d4" />
    </BarChart>
  );
}`;

    container.innerHTML = `
        <div class="code-block">
            <div class="code-header"><span class="lib-badge d3-badge">D3.js</span><span class="code-lines-count">~25 lines</span></div>
            <pre class="code-content">${d3Code}</pre>
        </div>
        <div class="code-block">
            <div class="code-header"><span class="lib-badge chartjs-badge">Chart.js</span><span class="code-lines-count">~15 lines</span></div>
            <pre class="code-content">${chartjsCode}</pre>
        </div>
        <div class="code-block">
            <div class="code-header"><span class="lib-badge recharts-badge">Recharts</span><span class="code-lines-count">~12 lines</span></div>
            <pre class="code-content">${rechartsCode}</pre>
        </div>
    `;
}

// Summary
function initSummary() {
    const grid = document.getElementById('summary-grid');
    if (!grid) return;
    
    grid.innerHTML = `
        <div class="summary-card d3-summary">
            <h4>Use D3.js When...</h4>
            <ul>
                <li>✓ You need unique, custom visualizations</li>
                <li>✓ Building interactive data stories</li>
                <li>✓ Working with maps or network graphs</li>
                <li>✓ You need fine-grained animation control</li>
                <li>✓ Performance with complex SVG is critical</li>
            </ul>
        </div>
        <div class="summary-card chartjs-summary">
            <h4>Use Chart.js When...</h4>
            <ul>
                <li>✓ You need charts quickly</li>
                <li>✓ Standard chart types are sufficient</li>
                <li>✓ Building dashboards</li>
                <li>✓ Working outside React ecosystem</li>
                <li>✓ Large datasets (Canvas performance)</li>
            </ul>
        </div>
        <div class="summary-card recharts-summary">
            <h4>Use Recharts When...</h4>
            <ul>
                <li>✓ You're in a React application</li>
                <li>✓ Want declarative chart components</li>
                <li>✓ Need good TypeScript support</li>
                <li>✓ State-driven chart updates</li>
                <li>✓ Prefer React-style composition</li>
            </ul>
        </div>
    `;
}

// Event Listeners
function initEventListeners() {
    // Chart type buttons
    document.querySelectorAll('.demo-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.demo-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentChartType = this.dataset.chart;
            renderAllCharts();
        });
    });
    
    // Randomize data button
    document.getElementById('randomize-data')?.addEventListener('click', () => {
        sampleData = sampleData.map(d => ({
            ...d,
            value: Math.floor(Math.random() * 80) + 20
        }));
        renderAllCharts();
    });
}

// Window resize handler
window.addEventListener('resize', () => {
    if (document.getElementById('d3-chart')) {
        renderD3Chart();
    }
});
