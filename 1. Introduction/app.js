/* ========================================
   D3.js Introduction Demo - Interactive Visualizations
   ======================================== */

// Track which demos have been initialized
const demoInitialized = {
    bar: false,
    bubble: false,
    force: false,
    donut: false
};

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initFloatingShapes();
    initHeroVisualization();
    initUseCasePreviews();
    initDemoTabs();
    // Only init bar chart on load (it's visible by default)
    initBarChartDemo();
    demoInitialized.bar = true;
    initScrollAnimations();
});

// ========================================
// Floating Background Shapes
// ========================================
function initFloatingShapes() {
    const container = document.getElementById('floatingShapes');
    const svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .style('position', 'absolute');

    const shapes = [];
    for (let i = 0; i < 20; i++) {
        shapes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 60 + 20,
            speed: Math.random() * 0.5 + 0.1,
            color: `hsla(${240 + Math.random() * 60}, 70%, 60%, ${Math.random() * 0.1 + 0.05})`
        });
    }

    const circles = svg.selectAll('circle')
        .data(shapes)
        .enter()
        .append('circle')
        .attr('cx', d => d.x)
        .attr('cy', d => d.y)
        .attr('r', d => d.r)
        .attr('fill', d => d.color);

    function animate() {
        circles.each(function (d) {
            d.y -= d.speed;
            if (d.y < -d.r) { d.y = window.innerHeight + d.r; d.x = Math.random() * window.innerWidth; }
        });
        circles.attr('cy', d => d.y);
        requestAnimationFrame(animate);
    }
    animate();
}

// ========================================
// Hero Visualization - Animated Data Particles
// ========================================
function initHeroVisualization() {
    const container = document.getElementById('heroViz');
    const width = 500, height = 500;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`);

    // Add gradient definition
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient')
        .attr('id', 'heroGradient')
        .attr('x1', '0%').attr('y1', '0%')
        .attr('x2', '100%').attr('y2', '100%');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#6366f1');
    gradient.append('stop').attr('offset', '50%').attr('stop-color', '#8b5cf6');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#d946ef');

    // Create central D3 text
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', height / 2 + 30)
        .attr('text-anchor', 'middle')
        .attr('fill', 'url(#heroGradient)')
        .attr('font-size', '120px')
        .attr('font-weight', '800')
        .attr('font-family', 'Inter, sans-serif')
        .text('D3');

    // Create orbiting data points
    const numPoints = 40;
    const points = d3.range(numPoints).map(i => ({
        angle: (i / numPoints) * Math.PI * 2,
        radius: 150 + Math.random() * 80,
        size: 4 + Math.random() * 8,
        speed: 0.002 + Math.random() * 0.003,
        color: `hsl(${240 + i * 3}, 80%, 65%)`
    }));

    const particles = svg.selectAll('.particle')
        .data(points)
        .enter()
        .append('circle')
        .attr('class', 'particle')
        .attr('r', d => d.size)
        .attr('fill', d => d.color)
        .attr('opacity', 0.8);

    // Create connecting lines
    const lines = svg.selectAll('.connection')
        .data(d3.range(20))
        .enter()
        .append('line')
        .attr('class', 'connection')
        .attr('stroke', 'rgba(99, 102, 241, 0.2)')
        .attr('stroke-width', 1);

    function animateHero() {
        points.forEach(p => { p.angle += p.speed; });

        particles
            .attr('cx', d => width / 2 + Math.cos(d.angle) * d.radius)
            .attr('cy', d => height / 2 + Math.sin(d.angle) * d.radius);

        lines.each(function (d, i) {
            const p1 = points[i % numPoints];
            const p2 = points[(i + 10) % numPoints];
            d3.select(this)
                .attr('x1', width / 2 + Math.cos(p1.angle) * p1.radius)
                .attr('y1', height / 2 + Math.sin(p1.angle) * p1.radius)
                .attr('x2', width / 2 + Math.cos(p2.angle) * p2.radius)
                .attr('y2', height / 2 + Math.sin(p2.angle) * p2.radius);
        });

        requestAnimationFrame(animateHero);
    }
    animateHero();
}

// ========================================
// Use Case Preview Mini Visualizations
// ========================================
function initUseCasePreviews() {
    // Bar Chart Preview
    createMiniBarChart('#barChartPreview');
    // Network Preview
    createMiniNetwork('#networkPreview');
    // Geo Preview
    createMiniGeo('#geoPreview');
    // Time Series Preview
    createMiniTimeSeries('#timeSeriesPreview');
    // Hierarchy Preview
    createMiniHierarchy('#hierarchyPreview');
    // Scientific Preview
    createMiniScatter('#scientificPreview');
}

function createMiniBarChart(selector) {
    const container = document.querySelector(selector);
    if (!container) return;
    const width = 280, height = 160;
    const svg = d3.select(selector).append('svg').attr('width', width).attr('height', height);
    const data = [40, 70, 55, 90, 65, 85, 45];
    const barWidth = 30, gap = 10;
    const x = d3.scaleBand().domain(d3.range(data.length)).range([20, width - 20]).padding(0.2);
    const y = d3.scaleLinear().domain([0, 100]).range([height - 20, 20]);

    svg.selectAll('rect')
        .data(data)
        .enter()
        .append('rect')
        .attr('x', (d, i) => x(i))
        .attr('y', d => y(d))
        .attr('width', x.bandwidth())
        .attr('height', d => height - 20 - y(d))
        .attr('fill', (d, i) => `hsl(${250 + i * 15}, 70%, 60%)`)
        .attr('rx', 4);
}

function createMiniNetwork(selector) {
    const width = 280, height = 160;
    const svg = d3.select(selector).append('svg').attr('width', width).attr('height', height);
    const nodes = [{ x: 140, y: 80 }, { x: 60, y: 40 }, { x: 220, y: 40 }, { x: 60, y: 120 }, { x: 220, y: 120 }];
    const links = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [3, 4]];

    links.forEach(([i, j]) => {
        svg.append('line')
            .attr('x1', nodes[i].x).attr('y1', nodes[i].y)
            .attr('x2', nodes[j].x).attr('y2', nodes[j].y)
            .attr('stroke', 'rgba(99, 102, 241, 0.5)').attr('stroke-width', 2);
    });

    svg.selectAll('circle')
        .data(nodes)
        .enter()
        .append('circle')
        .attr('cx', d => d.x)
        .attr('cy', d => d.y)
        .attr('r', (d, i) => i === 0 ? 15 : 10)
        .attr('fill', (d, i) => i === 0 ? '#6366f1' : '#8b5cf6');
}

function createMiniGeo(selector) {
    const width = 280, height = 160;
    const svg = d3.select(selector).append('svg').attr('width', width).attr('height', height);
    // Simple stylized map
    svg.append('ellipse').attr('cx', 140).attr('cy', 80).attr('rx', 120).attr('ry', 60)
        .attr('fill', 'none').attr('stroke', '#6366f1').attr('stroke-width', 2);
    [[50, 60], [100, 90], [180, 50], [200, 100], [140, 120]].forEach((p, i) => {
        svg.append('circle').attr('cx', p[0]).attr('cy', p[1]).attr('r', 6 + i * 2)
            .attr('fill', `hsla(${250 + i * 20}, 70%, 60%, 0.7)`);
    });
}

function createMiniTimeSeries(selector) {
    const width = 280, height = 160;
    const svg = d3.select(selector).append('svg').attr('width', width).attr('height', height);
    const data = [30, 50, 40, 70, 55, 80, 65, 90, 75, 85];
    const x = d3.scaleLinear().domain([0, data.length - 1]).range([20, width - 20]);
    const y = d3.scaleLinear().domain([0, 100]).range([height - 20, 20]);
    const line = d3.line().x((d, i) => x(i)).y(d => y(d)).curve(d3.curveCardinal);
    const area = d3.area().x((d, i) => x(i)).y0(height - 20).y1(d => y(d)).curve(d3.curveCardinal);

    svg.append('path').datum(data).attr('d', area).attr('fill', 'rgba(99, 102, 241, 0.2)');
    svg.append('path').datum(data).attr('d', line).attr('fill', 'none')
        .attr('stroke', '#6366f1').attr('stroke-width', 3);
}

function createMiniHierarchy(selector) {
    const width = 280, height = 160;
    const svg = d3.select(selector).append('svg').attr('width', width).attr('height', height);
    const circles = [{ x: 140, y: 80, r: 50 }, { x: 110, y: 70, r: 25 }, { x: 160, y: 60, r: 20 },
    { x: 140, y: 100, r: 18 }, { x: 175, y: 95, r: 15 }];
    circles.forEach((c, i) => {
        svg.append('circle').attr('cx', c.x).attr('cy', c.y).attr('r', c.r)
            .attr('fill', `hsla(${250 + i * 20}, 70%, 60%, 0.6)`)
            .attr('stroke', '#6366f1').attr('stroke-width', 1);
    });
}

function createMiniScatter(selector) {
    const width = 280, height = 160;
    const svg = d3.select(selector).append('svg').attr('width', width).attr('height', height);
    for (let i = 0; i < 25; i++) {
        svg.append('circle')
            .attr('cx', 30 + Math.random() * 220)
            .attr('cy', 20 + Math.random() * 120)
            .attr('r', 4 + Math.random() * 6)
            .attr('fill', `hsla(${240 + Math.random() * 60}, 70%, 60%, 0.7)`);
    }
}

// ========================================
// Demo Tabs
// ========================================
function initDemoTabs() {
    const tabs = document.querySelectorAll('.demo-tab');
    const panels = document.querySelectorAll('.demo-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const demo = tab.dataset.demo;
            panels.forEach(p => p.classList.add('hidden'));
            document.getElementById(`${demo}Demo`).classList.remove('hidden');

            // Lazy initialize charts when their tab is clicked
            if (!demoInitialized[demo]) {
                switch (demo) {
                    case 'bubble':
                        initBubbleChartDemo();
                        break;
                    case 'force':
                        initForceGraphDemo();
                        break;
                    case 'donut':
                        initDonutChartDemo();
                        break;
                }
                demoInitialized[demo] = true;
            }
        });
    });
}

// ========================================
// Bar Chart Demo
// ========================================
let barChartData, barChartSorted = false;

function initBarChartDemo() {
    barChartData = generateBarData();
    renderBarChart();

    document.getElementById('updateBarData').addEventListener('click', () => {
        barChartData = generateBarData();
        barChartSorted = false;
        renderBarChart();
    });

    document.getElementById('sortBars').addEventListener('click', () => {
        barChartSorted = !barChartSorted;
        barChartData = barChartSorted
            ? [...barChartData].sort((a, b) => b.value - a.value)
            : generateBarData();
        renderBarChart();
    });
}

function generateBarData() {
    const labels = ['React', 'Vue', 'Angular', 'Svelte', 'Next.js', 'Nuxt', 'Ember'];
    return labels.map((label, i) => ({
        label,
        value: 30 + Math.random() * 70,
        color: `hsl(${250 + i * 15}, 70%, 60%)`
    }));
}

function renderBarChart() {
    const container = document.getElementById('barChartDemo');
    container.innerHTML = '';

    const margin = { top: 30, right: 30, bottom: 50, left: 60 };
    const width = container.clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
        .domain(barChartData.map(d => d.label))
        .range([0, width])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, 100])
        .range([height, 0]);

    // X axis
    svg.append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .selectAll('text')
        .attr('fill', '#a1a1aa')
        .attr('font-size', '12px');

    // Y axis
    svg.append('g')
        .call(d3.axisLeft(y).ticks(5))
        .selectAll('text')
        .attr('fill', '#a1a1aa');

    // Tooltip
    const tooltip = d3.select(container)
        .append('div')
        .style('position', 'absolute')
        .style('background', 'rgba(0,0,0,0.8)')
        .style('padding', '8px 12px')
        .style('border-radius', '8px')
        .style('color', 'white')
        .style('font-size', '14px')
        .style('pointer-events', 'none')
        .style('opacity', 0);

    // Bars with animation
    svg.selectAll('rect')
        .data(barChartData)
        .enter()
        .append('rect')
        .attr('x', d => x(d.label))
        .attr('width', x.bandwidth())
        .attr('y', height)
        .attr('height', 0)
        .attr('fill', d => d.color)
        .attr('rx', 6)
        .on('mouseover', function (event, d) {
            d3.select(this).attr('opacity', 0.8);
            tooltip.style('opacity', 1)
                .html(`<strong>${d.label}</strong><br/>Value: ${d.value.toFixed(1)}`)
                .style('left', (event.offsetX + 10) + 'px')
                .style('top', (event.offsetY - 20) + 'px');
        })
        .on('mouseout', function () {
            d3.select(this).attr('opacity', 1);
            tooltip.style('opacity', 0);
        })
        .transition()
        .duration(800)
        .delay((d, i) => i * 100)
        .attr('y', d => y(d.value))
        .attr('height', d => height - y(d.value));
}

// ========================================
// Bubble Chart Demo
// ========================================
function initBubbleChartDemo() {
    renderBubbleChart();
    document.getElementById('updateBubbleData').addEventListener('click', renderBubbleChart);
}

function renderBubbleChart() {
    const container = document.getElementById('bubbleChartDemo');
    container.innerHTML = '';

    const width = container.clientWidth;
    const height = 300;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    const data = d3.range(20).map(() => ({
        x: 50 + Math.random() * (width - 100),
        y: 50 + Math.random() * (height - 100),
        r: 15 + Math.random() * 35,
        color: `hsl(${240 + Math.random() * 60}, 70%, 60%)`
    }));

    const bubbles = svg.selectAll('circle')
        .data(data)
        .enter()
        .append('circle')
        .attr('cx', d => d.x)
        .attr('cy', d => d.y)
        .attr('r', 0)
        .attr('fill', d => d.color)
        .attr('opacity', 0.7)
        .attr('stroke', 'white')
        .attr('stroke-width', 2)
        .style('cursor', 'grab');

    bubbles.transition()
        .duration(800)
        .delay((d, i) => i * 50)
        .attr('r', d => d.r);

    // Drag behavior
    const drag = d3.drag()
        .on('start', function () { d3.select(this).raise().attr('stroke-width', 3); })
        .on('drag', function (event, d) {
            d3.select(this).attr('cx', d.x = event.x).attr('cy', d.y = event.y);
        })
        .on('end', function () { d3.select(this).attr('stroke-width', 2); });

    bubbles.call(drag);
}

// ========================================
// Force Graph Demo
// ========================================
let forceSimulation, forceNodes, forceLinks;

function initForceGraphDemo() {
    resetForceGraph();
    document.getElementById('addNode').addEventListener('click', addForceNode);
    document.getElementById('resetForce').addEventListener('click', resetForceGraph);
}

function resetForceGraph() {
    const container = document.getElementById('forceGraphDemo');
    container.innerHTML = '';

    const width = container.clientWidth;
    const height = 300;

    forceNodes = d3.range(12).map((d, i) => ({ id: i }));
    forceLinks = [];
    for (let i = 1; i < forceNodes.length; i++) {
        forceLinks.push({ source: i, target: Math.floor(Math.random() * i) });
    }

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    forceSimulation = d3.forceSimulation(forceNodes)
        .force('link', d3.forceLink(forceLinks).distance(60))
        .force('charge', d3.forceManyBody().strength(-200))
        .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.selectAll('line')
        .data(forceLinks)
        .enter()
        .append('line')
        .attr('stroke', 'rgba(99, 102, 241, 0.5)')
        .attr('stroke-width', 2);

    const node = svg.selectAll('circle')
        .data(forceNodes)
        .enter()
        .append('circle')
        .attr('r', 12)
        .attr('fill', (d, i) => `hsl(${250 + i * 10}, 70%, 60%)`)
        .attr('stroke', 'white')
        .attr('stroke-width', 2)
        .style('cursor', 'grab')
        .call(d3.drag()
            .on('start', (event, d) => {
                if (!event.active) forceSimulation.alphaTarget(0.3).restart();
                d.fx = d.x; d.fy = d.y;
            })
            .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
            .on('end', (event, d) => {
                if (!event.active) forceSimulation.alphaTarget(0);
                d.fx = null; d.fy = null;
            }));

    forceSimulation.on('tick', () => {
        link.attr('x1', d => d.source.x).attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
        node.attr('cx', d => d.x).attr('cy', d => d.y);
    });
}

function addForceNode() {
    if (forceNodes.length >= 25) return;
    const newNode = { id: forceNodes.length };
    forceNodes.push(newNode);
    forceLinks.push({ source: newNode.id, target: Math.floor(Math.random() * (forceNodes.length - 1)) });
    resetForceGraph();
}

// ========================================
// Donut Chart Demo
// ========================================
function initDonutChartDemo() {
    renderDonutChart();
    document.getElementById('updateDonutData').addEventListener('click', renderDonutChart);
}

function renderDonutChart() {
    const container = document.getElementById('donutChartDemo');
    container.innerHTML = '';

    const width = container.clientWidth;
    const height = 300;
    const radius = Math.min(width, height) / 2 - 30;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width / 2},${height / 2})`);

    const data = [
        { label: 'Charts', value: 25 + Math.random() * 20 },
        { label: 'Maps', value: 15 + Math.random() * 15 },
        { label: 'Networks', value: 20 + Math.random() * 15 },
        { label: 'Hierarchies', value: 15 + Math.random() * 10 },
        { label: 'Other', value: 10 + Math.random() * 10 }
    ];

    const color = d3.scaleOrdinal()
        .domain(data.map(d => d.label))
        .range(['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899']);

    const pie = d3.pie().value(d => d.value).sort(null);
    const arc = d3.arc().innerRadius(radius * 0.5).outerRadius(radius);
    const arcHover = d3.arc().innerRadius(radius * 0.5).outerRadius(radius * 1.1);

    const arcs = svg.selectAll('path')
        .data(pie(data))
        .enter()
        .append('path')
        .attr('fill', d => color(d.data.label))
        .attr('stroke', 'rgba(0,0,0,0.3)')
        .attr('stroke-width', 2)
        .style('cursor', 'pointer')
        .each(function (d) { this._current = { startAngle: 0, endAngle: 0 }; });

    arcs.transition()
        .duration(1000)
        .attrTween('d', function (d) {
            const interpolate = d3.interpolate(this._current, d);
            this._current = interpolate(1);
            return t => arc(interpolate(t));
        });

    arcs.on('mouseover', function (event, d) {
        d3.select(this).transition().duration(200).attr('d', arcHover);
    })
        .on('mouseout', function (event, d) {
            d3.select(this).transition().duration(200).attr('d', arc);
        });

    // Center text
    svg.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '-0.2em')
        .attr('fill', 'white')
        .attr('font-size', '24px')
        .attr('font-weight', '700')
        .text('D3.js');

    svg.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '1.2em')
        .attr('fill', '#a1a1aa')
        .attr('font-size', '14px')
        .text('Use Cases');
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        observer.observe(section);
    });

    // Navbar active state on scroll
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}
