/* ========================================
   D3.js Environment Setup - Interactive Demo
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initFloatingShapes();
    initHeroVisualization();
    initVSCodePreview();
    initBrowserDemo();
    initTerminalDemo();
    initModulesInteraction();
    initCodeTabs();
    initCTAVisualization();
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
    for (let i = 0; i < 25; i++) {
        shapes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 50 + 15,
            speed: Math.random() * 0.4 + 0.1,
            color: `hsla(${240 + Math.random() * 60}, 70%, 60%, ${Math.random() * 0.08 + 0.03})`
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
// Hero Visualization - Tools Animation
// ========================================
function initHeroVisualization() {
    const container = document.getElementById('heroViz');
    const width = 450, height = 450;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`);

    // Add gradient
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient')
        .attr('id', 'heroGradient')
        .attr('x1', '0%').attr('y1', '0%')
        .attr('x2', '100%').attr('y2', '100%');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#6366f1');
    gradient.append('stop').attr('offset', '50%').attr('stop-color', '#8b5cf6');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#d946ef');

    // Central gear/cog representing development
    const centerX = width / 2, centerY = height / 2;

    // Draw orbiting tools
    const tools = [
        { name: 'VS Code', icon: '📝', angle: 0, radius: 150, color: '#007acc' },
        { name: 'Live Server', icon: '🔴', angle: 120, radius: 150, color: '#ff6b6b' },
        { name: 'NPM', icon: '📦', angle: 240, radius: 150, color: '#cb3837' }
    ];

    // Orbital paths
    svg.append('circle')
        .attr('cx', centerX)
        .attr('cy', centerY)
        .attr('r', 150)
        .attr('fill', 'none')
        .attr('stroke', 'rgba(99, 102, 241, 0.2)')
        .attr('stroke-width', 2)
        .attr('stroke-dasharray', '8,8');

    // Central D3 logo
    svg.append('text')
        .attr('x', centerX)
        .attr('y', centerY + 20)
        .attr('text-anchor', 'middle')
        .attr('fill', 'url(#heroGradient)')
        .attr('font-size', '80px')
        .attr('font-weight', '800')
        .attr('font-family', 'Inter, sans-serif')
        .text('D3');

    svg.append('text')
        .attr('x', centerX)
        .attr('y', centerY + 55)
        .attr('text-anchor', 'middle')
        .attr('fill', '#a1a1aa')
        .attr('font-size', '14px')
        .attr('font-family', 'Inter, sans-serif')
        .text('Environment Setup');

    // Tool nodes
    const toolGroups = svg.selectAll('.tool-group')
        .data(tools)
        .enter()
        .append('g')
        .attr('class', 'tool-group');

    toolGroups.append('circle')
        .attr('r', 45)
        .attr('fill', d => 'rgba(30, 30, 50, 0.9)')
        .attr('stroke', d => d.color)
        .attr('stroke-width', 3);

    toolGroups.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '5px')
        .attr('font-size', '30px')
        .text(d => d.icon);

    // Connection lines
    const lines = svg.selectAll('.connection')
        .data(tools)
        .enter()
        .append('line')
        .attr('class', 'connection')
        .attr('stroke', d => d.color)
        .attr('stroke-width', 2)
        .attr('stroke-opacity', 0.3)
        .attr('stroke-dasharray', '5,5');

    // Animate orbiting
    function animateTools() {
        tools.forEach(t => { t.angle += 0.3; });

        toolGroups.attr('transform', d => {
            const rad = (d.angle * Math.PI) / 180;
            const x = centerX + Math.cos(rad) * d.radius;
            const y = centerY + Math.sin(rad) * d.radius;
            return `translate(${x}, ${y})`;
        });

        lines
            .attr('x1', centerX)
            .attr('y1', centerY)
            .attr('x2', d => centerX + Math.cos((d.angle * Math.PI) / 180) * d.radius)
            .attr('y2', d => centerY + Math.sin((d.angle * Math.PI) / 180) * d.radius);

        requestAnimationFrame(animateTools);
    }
    animateTools();

    // Data particles flowing
    const particles = svg.selectAll('.particle')
        .data(d3.range(15))
        .enter()
        .append('circle')
        .attr('class', 'particle')
        .attr('r', d => 3 + Math.random() * 5)
        .attr('fill', d => `hsl(${250 + d * 8}, 70%, 60%)`)
        .attr('opacity', 0.6);

    const particleData = d3.range(15).map(() => ({
        angle: Math.random() * 360,
        radius: 80 + Math.random() * 100,
        speed: 0.5 + Math.random() * 1
    }));

    function animateParticles() {
        particleData.forEach(p => { p.angle += p.speed; });
        particles
            .attr('cx', (d, i) => centerX + Math.cos((particleData[i].angle * Math.PI) / 180) * particleData[i].radius)
            .attr('cy', (d, i) => centerY + Math.sin((particleData[i].angle * Math.PI) / 180) * particleData[i].radius);
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// ========================================
// VS Code Preview Animation
// ========================================
function initVSCodePreview() {
    const container = document.getElementById('vscodePreview');
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = 350;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', height);

    // VS Code window mockup
    const editorBg = svg.append('rect')
        .attr('width', '100%')
        .attr('height', height)
        .attr('fill', '#1e1e2e');

    // Sidebar
    svg.append('rect')
        .attr('x', 0).attr('y', 0)
        .attr('width', 50).attr('height', height)
        .attr('fill', '#252526');

    // Sidebar icons
    const icons = ['📁', '🔍', '🔀', '🐛', '📦'];
    icons.forEach((icon, i) => {
        svg.append('text')
            .attr('x', 25)
            .attr('y', 50 + i * 50)
            .attr('text-anchor', 'middle')
            .attr('font-size', '18px')
            .attr('opacity', i === 0 ? 1 : 0.5)
            .text(icon);
    });

    // File explorer
    svg.append('rect')
        .attr('x', 50).attr('y', 0)
        .attr('width', 150).attr('height', height)
        .attr('fill', '#252526');

    svg.append('text')
        .attr('x', 60).attr('y', 25)
        .attr('fill', '#cccccc')
        .attr('font-size', '11px')
        .attr('font-weight', '600')
        .text('EXPLORER');

    // File tree
    const files = [
        { name: '📁 my-d3-project', indent: 0, color: '#e0e0e0' },
        { name: '📄 index.html', indent: 1, color: '#e34c26' },
        { name: '📄 styles.css', indent: 1, color: '#264de4' },
        { name: '📄 app.js', indent: 1, color: '#f7df1e' }
    ];

    files.forEach((file, i) => {
        svg.append('text')
            .attr('x', 70 + file.indent * 15)
            .attr('y', 55 + i * 25)
            .attr('fill', file.color)
            .attr('font-size', '12px')
            .text(file.name);
    });

    // Editor area
    svg.append('rect')
        .attr('x', 200).attr('y', 0)
        .attr('width', width - 200).attr('height', 30)
        .attr('fill', '#2d2d2d');

    svg.append('text')
        .attr('x', 215)
        .attr('y', 20)
        .attr('fill', '#ffffff')
        .attr('font-size', '12px')
        .text('📄 app.js');

    // Code lines with animation
    const codeLines = [
        { text: 'const svg = d3.select("#chart")', color: '#9cdcfe' },
        { text: '  .append("svg")', color: '#ce9178' },
        { text: '  .attr("width", 800)', color: '#b5cea8' },
        { text: '  .attr("height", 500);', color: '#b5cea8' },
        { text: '', color: '#ffffff' },
        { text: 'svg.selectAll("rect")', color: '#9cdcfe' },
        { text: '  .data(data)', color: '#ce9178' },
        { text: '  .join("rect")', color: '#ce9178' },
        { text: '  .attr("fill", color);', color: '#b5cea8' }
    ];

    const codeGroup = svg.append('g')
        .attr('transform', 'translate(215, 55)');

    codeLines.forEach((line, i) => {
        codeGroup.append('text')
            .attr('x', 0)
            .attr('y', i * 22)
            .attr('fill', line.color)
            .attr('font-family', 'Fira Code, monospace')
            .attr('font-size', '12px')
            .attr('opacity', 0)
            .text(line.text)
            .transition()
            .delay(i * 200)
            .duration(500)
            .attr('opacity', 1);
    });

    // Cursor blinking
    const cursor = codeGroup.append('rect')
        .attr('x', 200)
        .attr('y', -15)
        .attr('width', 8)
        .attr('height', 18)
        .attr('fill', '#aeafad');

    function blinkCursor() {
        cursor.transition()
            .duration(500)
            .attr('opacity', 0)
            .transition()
            .duration(500)
            .attr('opacity', 1)
            .on('end', blinkCursor);
    }
    blinkCursor();
}

// ========================================
// Browser Live Reload Demo
// ========================================
function initBrowserDemo() {
    const container = document.getElementById('browserContent');
    if (!container) return;

    const width = container.clientWidth || 300;
    const height = 280;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', height);

    // Bar chart that "updates"
    let data = [40, 65, 55, 80, 45, 70, 35];
    const barWidth = 25;
    const gap = 10;
    const startX = 30;

    const y = d3.scaleLinear()
        .domain([0, 100])
        .range([height - 40, 30]);

    // Axes
    svg.append('line')
        .attr('x1', 20).attr('y1', height - 40)
        .attr('x2', width - 20).attr('y2', height - 40)
        .attr('stroke', '#555')
        .attr('stroke-width', 2);

    svg.append('line')
        .attr('x1', 20).attr('y1', height - 40)
        .attr('x2', 20).attr('y2', 20)
        .attr('stroke', '#555')
        .attr('stroke-width', 2);

    // Title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '14px')
        .attr('font-weight', '600')
        .text('Live Preview');

    // Bars
    const bars = svg.selectAll('.bar')
        .data(data)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', (d, i) => startX + i * (barWidth + gap))
        .attr('y', d => y(d))
        .attr('width', barWidth)
        .attr('height', d => height - 40 - y(d))
        .attr('fill', (d, i) => `hsl(${250 + i * 15}, 70%, 60%)`)
        .attr('rx', 3);

    // Update animation
    function updateBars() {
        data = data.map(() => 30 + Math.random() * 60);

        svg.selectAll('.bar')
            .data(data)
            .transition()
            .duration(800)
            .attr('y', d => y(d))
            .attr('height', d => height - 40 - y(d));
    }

    // "Save" indicator
    const saveIndicator = svg.append('g')
        .attr('transform', `translate(${width - 80}, 50)`)
        .attr('opacity', 0);

    saveIndicator.append('rect')
        .attr('width', 70)
        .attr('height', 25)
        .attr('rx', 5)
        .attr('fill', '#10b981');

    saveIndicator.append('text')
        .attr('x', 35)
        .attr('y', 17)
        .attr('text-anchor', 'middle')
        .attr('fill', 'white')
        .attr('font-size', '11px')
        .attr('font-weight', '600')
        .text('💾 Saved!');

    setInterval(() => {
        saveIndicator
            .transition().duration(200).attr('opacity', 1)
            .transition().delay(1000).duration(200).attr('opacity', 0);

        setTimeout(updateBars, 500);
    }, 4000);
}

// ========================================
// Terminal Demo
// ========================================
function initTerminalDemo() {
    const terminalBtns = document.querySelectorAll('.terminal-btn');
    const commandEl = document.getElementById('currentCommand');
    const terminalBody = document.getElementById('terminalBody');

    const commands = {
        'init': { cmd: 'npm init -y', output: '✓ Created package.json' },
        'install': { cmd: 'npm install d3', output: '+ d3@7.8.5\nadded 1 package' },
        'modules': { cmd: 'npm install d3-selection d3-scale', output: '+ d3-selection@3.0.0\n+ d3-scale@4.0.2\nadded 2 packages' }
    };

    terminalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmdKey = btn.dataset.cmd;
            const command = commands[cmdKey];

            // Clear previous output
            const existingOutput = terminalBody.querySelector('.terminal-output');
            if (existingOutput) existingOutput.remove();

            // Type command
            typeCommand(commandEl, command.cmd, () => {
                // Show output after typing
                setTimeout(() => {
                    const output = document.createElement('div');
                    output.className = 'terminal-output';
                    output.innerHTML = command.output.replace(/\n/g, '<br>');
                    output.style.opacity = '0';
                    terminalBody.appendChild(output);

                    setTimeout(() => {
                        output.style.transition = 'opacity 0.3s';
                        output.style.opacity = '1';
                    }, 50);
                }, 300);
            });
        });
    });

    function typeCommand(el, text, callback) {
        el.textContent = '';
        let i = 0;
        const interval = setInterval(() => {
            if (i < text.length) {
                el.textContent += text[i];
                i++;
            } else {
                clearInterval(interval);
                if (callback) callback();
            }
        }, 50);
    }
}

// ========================================
// Modules Interaction
// ========================================
function initModulesInteraction() {
    const moduleCards = document.querySelectorAll('.module-card');

    moduleCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.05)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ========================================
// Code Tabs
// ========================================
function initCodeTabs() {
    const tabs = document.querySelectorAll('.code-tab');
    const codeContent = document.getElementById('codeContent');

    const codeSnippets = {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My D3.js Project</title>
    <link rel="stylesheet" href="styles.css">
    <script src="https://d3js.org/d3.v7.min.js"><\/script>
</head>
<body>
    <div id="chart"></div>
    <script src="app.js"><\/script>
</body>
</html>`,
        css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: #0f0f1a;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

#chart {
    width: 800px;
    height: 500px;
}`,
        js: `// Sample D3.js Bar Chart
const data = [30, 80, 45, 60, 20, 90, 55];

const svg = d3.select("#chart")
    .append("svg")
    .attr("width", 800)
    .attr("height", 500);

svg.selectAll("rect")
    .data(data)
    .join("rect")
    .attr("x", (d, i) => i * 100 + 50)
    .attr("y", d => 500 - d * 5)
    .attr("width", 60)
    .attr("height", d => d * 5)
    .attr("fill", (d, i) => \`hsl(\${250 + i * 15}, 70%, 60%)\`)
    .attr("rx", 8);`
    };

    let currentCode = 'html';

    function updateCodeDisplay() {
        codeContent.innerHTML = `<pre class="code-display active"><code>${escapeHtml(codeSnippets[currentCode])}</code></pre>`;
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCode = tab.dataset.file;
            updateCodeDisplay();
        });
    });

    updateCodeDisplay();

    // Copy button
    const copyBtn = document.getElementById('copyCode');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(codeSnippets[currentCode]).then(() => {
                copyBtn.textContent = '✅ Copied!';
                setTimeout(() => {
                    copyBtn.textContent = '📋 Copy';
                }, 2000);
            });
        });
    }
}

function escapeHtml(text) {
    return text.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ========================================
// CTA Visualization
// ========================================
function initCTAVisualization() {
    const container = document.getElementById('ctaVisual');
    if (!container) return;

    const width = 600, height = 200;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`);

    // Animated line chart
    const data = d3.range(30).map((d, i) => ({
        x: i,
        y: 50 + Math.sin(i * 0.3) * 30 + Math.random() * 20
    }));

    const xScale = d3.scaleLinear().domain([0, 29]).range([50, width - 50]);
    const yScale = d3.scaleLinear().domain([0, 100]).range([height - 30, 30]);

    const line = d3.line()
        .x(d => xScale(d.x))
        .y(d => yScale(d.y))
        .curve(d3.curveCatmullRom);

    const area = d3.area()
        .x(d => xScale(d.x))
        .y0(height - 30)
        .y1(d => yScale(d.y))
        .curve(d3.curveCatmullRom);

    // Gradient for area
    const defs = svg.append('defs');
    const areaGradient = defs.append('linearGradient')
        .attr('id', 'areaGradient')
        .attr('x1', '0%').attr('y1', '0%')
        .attr('x2', '0%').attr('y2', '100%');
    areaGradient.append('stop').attr('offset', '0%').attr('stop-color', 'rgba(99, 102, 241, 0.5)');
    areaGradient.append('stop').attr('offset', '100%').attr('stop-color', 'rgba(99, 102, 241, 0)');

    svg.append('path')
        .datum(data)
        .attr('d', area)
        .attr('fill', 'url(#areaGradient)');

    const path = svg.append('path')
        .datum(data)
        .attr('d', line)
        .attr('fill', 'none')
        .attr('stroke', 'url(#heroGradient)')
        .attr('stroke-width', 3);

    // Add line gradient
    const lineGradient = defs.append('linearGradient')
        .attr('id', 'lineGradient')
        .attr('x1', '0%').attr('y1', '0%')
        .attr('x2', '100%').attr('y2', '0%');
    lineGradient.append('stop').attr('offset', '0%').attr('stop-color', '#6366f1');
    lineGradient.append('stop').attr('offset', '50%').attr('stop-color', '#8b5cf6');
    lineGradient.append('stop').attr('offset', '100%').attr('stop-color', '#d946ef');

    path.attr('stroke', 'url(#lineGradient)');

    // Animate line drawing
    const totalLength = path.node().getTotalLength();
    path
        .attr('stroke-dasharray', totalLength)
        .attr('stroke-dashoffset', totalLength)
        .transition()
        .duration(2000)
        .ease(d3.easeLinear)
        .attr('stroke-dashoffset', 0);

    // Add dots
    svg.selectAll('.dot')
        .data(data.filter((d, i) => i % 5 === 0))
        .enter()
        .append('circle')
        .attr('class', 'dot')
        .attr('cx', d => xScale(d.x))
        .attr('cy', d => yScale(d.y))
        .attr('r', 0)
        .attr('fill', '#d946ef')
        .transition()
        .delay((d, i) => 2000 + i * 200)
        .duration(300)
        .attr('r', 6);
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

    // Navbar active state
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
