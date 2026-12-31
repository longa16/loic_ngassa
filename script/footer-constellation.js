document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('footer-constellation');
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const footer = canvas.closest('.site-footer');
    const links = Array.from(footer.querySelectorAll('.footer-link'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const TAU = Math.PI * 2;

    let width = 0;
    let height = 0;
    let nodes = [];
    let edges = [];
    let pulses = [];
    let activeLink = -1;
    let animationFrame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let footerVisible = false;

    function seededRandom(seed) {
        return () => {
            seed |= 0;
            seed = seed + 0x6D2B79F5 | 0;
            let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
            value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
            return ((value ^ value >>> 14) >>> 0) / 4294967296;
        };
    }

    function buildNetwork() {
        const random = seededRandom(16);
        const count = width < 600 ? 18 : width < 1000 ? 24 : 32;
        const threshold = width < 600 ? 85 : width < 1000 ? 110 : 145;

        nodes = Array.from({ length: count }, (_, index) => ({
            x: random() * width,
            y: random() * height,
            radius: 1.2 + random() * 1.4,
            phase: random() * TAU,
            speed: 0.18 + random() * 0.28,
            drift: 4 + random() * 7,
            linkIndex: -1,
            index
        }));

        // Four stable anchor nodes are associated with the footer links.
        nodes.slice(0, links.length).forEach((node, index) => {
            node.x = width * (0.16 + index * 0.225);
            node.y = height * (index % 2 === 0 ? 0.34 : 0.66);
            node.radius = 2.5;
            node.linkIndex = index;
        });

        edges = [];
        for (let first = 0; first < nodes.length; first += 1) {
            for (let second = first + 1; second < nodes.length; second += 1) {
                const distance = Math.hypot(nodes[first].x - nodes[second].x, nodes[first].y - nodes[second].y);
                if (distance < threshold) {
                    edges.push({ a: first, b: second });
                }
            }
        }

        // Guarantee two connections for each social anchor.
        nodes.slice(0, links.length).forEach((node, index) => {
            const nearest = nodes
                .map((candidate, candidateIndex) => ({
                    index: candidateIndex,
                    distance: Math.hypot(node.x - candidate.x, node.y - candidate.y)
                }))
                .filter(candidate => candidate.index !== index)
                .sort((first, second) => first.distance - second.distance)
                .slice(0, 2);

            nearest.forEach(candidate => {
                const exists = edges.some(edge =>
                    (edge.a === index && edge.b === candidate.index) ||
                    (edge.a === candidate.index && edge.b === index)
                );
                if (!exists) edges.push({ a: index, b: candidate.index });
            });
        });

        pulses = edges
            .map((edge, index) => ({ edge, offset: random(), speed: 0.08 + random() * 0.12 }))
            .filter((_, index) => index % 3 === 0)
            .slice(0, 18);
    }

    function position(node, time) {
        return {
            x: node.x + Math.sin(time * node.speed + node.phase) * node.drift,
            y: node.y + Math.cos(time * node.speed * 0.82 + node.phase) * node.drift * 0.65
        };
    }

    function getThemeColors() {
        const isDark = document.documentElement.dataset.theme === 'dark';
        return {
            edge: isDark ? 'rgba(245, 245, 247, 0.16)' : 'rgba(29, 29, 31, 0.11)',
            anchor: isDark ? '#a1a1a6' : '#8e8e93',
            node: isDark ? '#48484a' : '#c7c7cc'
        };
    }

    function draw(time) {
        if (!width || !height) return;

        const colors = getThemeColors();
        const positions = nodes.map(node => position(node, time));
        const activeNodes = new Set();
        if (activeLink >= 0) {
            activeNodes.add(activeLink);
            edges.forEach(edge => {
                if (edge.a === activeLink) activeNodes.add(edge.b);
                if (edge.b === activeLink) activeNodes.add(edge.a);
            });
        }

        context.clearRect(0, 0, width, height);

        edges.forEach(edge => {
            const isActive = activeLink >= 0 && (edge.a === activeLink || edge.b === activeLink);
            const start = positions[edge.a];
            const end = positions[edge.b];
            context.beginPath();
            context.moveTo(start.x, start.y);
            context.lineTo(end.x, end.y);
            context.strokeStyle = isActive ? 'rgba(232, 111, 60, 0.68)' : colors.edge;
            context.lineWidth = isActive ? 1.5 : 0.75;
            context.stroke();
        });

        if (!reducedMotion.matches) {
            pulses.forEach(pulse => {
                const progress = (pulse.offset + time * pulse.speed) % 1;
                const start = positions[pulse.edge.a];
                const end = positions[pulse.edge.b];
                const x = start.x + (end.x - start.x) * progress;
                const y = start.y + (end.y - start.y) * progress;
                context.beginPath();
                context.arc(x, y, 1.65, 0, TAU);
                context.fillStyle = 'rgba(232, 111, 60, 0.72)';
                context.fill();
            });
        }

        positions.forEach((point, index) => {
            const node = nodes[index];
            const isAnchor = index === activeLink;
            const isConnected = activeNodes.has(index);
            const radius = node.radius + (isAnchor ? 2 : isConnected ? 0.8 : 0);

            context.save();
            if (isAnchor) {
                context.shadowColor = 'rgba(232, 111, 60, 0.55)';
                context.shadowBlur = 14;
            }
            context.beginPath();
            context.arc(point.x, point.y, radius, 0, TAU);
            context.fillStyle = isAnchor
                ? '#e86f3c'
                : isConnected
                    ? 'rgba(232, 111, 60, 0.72)'
                    : node.linkIndex >= 0 ? colors.anchor : colors.node;
            context.fill();
            context.restore();
        });
    }

    function frame(now) {
        animationFrame = 0;
        if (!footerVisible || document.hidden || reducedMotion.matches) return;

        if (now - lastFrame < 1000 / 30) {
            animationFrame = requestAnimationFrame(frame);
            return;
        }

        const delta = Math.min((now - lastFrame) / 1000, 0.1);
        lastFrame = now;
        elapsed += delta;
        draw(elapsed);
        animationFrame = requestAnimationFrame(frame);
    }

    function start() {
        if (animationFrame || !footerVisible || document.hidden || reducedMotion.matches) return;
        lastFrame = performance.now();
        animationFrame = requestAnimationFrame(frame);
    }

    function stop() {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = 0;
    }

    function resize() {
        const bounds = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.round(bounds.width);
        height = Math.round(bounds.height);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        buildNetwork();
        draw(elapsed);
    }

    function setActiveLink(index) {
        activeLink = index;
        draw(elapsed);
    }

    links.forEach((link, index) => {
        link.addEventListener('pointerenter', () => setActiveLink(index));
        link.addEventListener('pointerleave', () => setActiveLink(-1));
        link.addEventListener('focus', () => setActiveLink(index));
        link.addEventListener('blur', () => setActiveLink(-1));
    });

    const intersectionObserver = new IntersectionObserver(entries => {
        footerVisible = entries[0].isIntersecting;
        if (footerVisible) start();
        else stop();
    }, { threshold: 0.15 });
    intersectionObserver.observe(footer);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else start();
    });

    window.addEventListener('themechange', () => draw(elapsed));

    const handleMotionPreference = () => {
        stop();
        draw(elapsed);
        start();
    };
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', handleMotionPreference);
    else reducedMotion.addListener(handleMotionPreference);

    resize();
});
