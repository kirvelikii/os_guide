// Функциональность для страницы будущего
document.addEventListener('DOMContentLoaded', function() {
    // Условная учебная модель, а не результаты измерений.
    function initializeOSBuilder() {
        const sliders = ['ai', 'cloud', 'security'].map(key => document.getElementById(key + '-level'));
        const select = document.getElementById('interface-type');
        const button = document.getElementById('generate-os');
        const profiles = { ar: [5, 0, 8], vr: [15, 2, 4], hologram: [20, 4, 6], neural: [25, 12, 10] };
        const clamp = value => Math.max(0, Math.min(100, Math.round(value)));
        function updateOSBuilder() {
            const [ai, cloud, security] = sliders.map(slider => Number(slider.value));
            const [load, risk, comfort] = profiles[select.value];
            const scores = {
                performance: clamp(85 + .15 * cloud - .25 * ai - .2 * security - load),
                security: clamp(35 + .65 * security - .15 * cloud - .1 * ai - risk),
                usability: clamp(45 + .35 * ai + .2 * cloud - .15 * security + comfort)
            };
            ['ai', 'cloud', 'security'].forEach((key, index) => {
                document.getElementById(key + '-value').textContent = sliders[index].value + '%';
            });
            Object.entries(scores).forEach(([key, score]) => {
                const bar = document.getElementById(key + '-stat');
                bar.style.width = score + '%';
                bar.textContent = score + '%';
                bar.parentElement.setAttribute('aria-label', bar.parentElement.previousElementSibling.textContent + ': ' + score + ' из 100');
            });
            const type = security >= 70 ? 'Приоритет защиты' : cloud >= 70 ? 'Облачная конфигурация' : ai >= 70 ? 'Приоритет ИИ' : 'Сбалансированная конфигурация';
            document.getElementById('os-description').textContent = type + ' · ' + select.selectedOptions[0].textContent;
        }
        sliders.forEach(slider => slider.addEventListener('input', updateOSBuilder));
        select.addEventListener('change', updateOSBuilder);
        button.addEventListener('click', () => {
            sliders.forEach(slider => { slider.value = Math.floor(Math.random() * 101); });
            const keys = Object.keys(profiles);
            select.value = keys[Math.floor(Math.random() * keys.length)];
            updateOSBuilder();
        });
        updateOSBuilder();
    }

    // ИНИЦИАЛИЗАЦИЯ АНИМАЦИЙ ДЛЯ КОНЦЕПТОВ
    function initializeConceptAnimations() {
        // Нейро-ОС - создаем связи между нейронами
        const brainAnimation = document.querySelector('.brain-animation');
        if (brainAnimation) {
            // Создаем SVG для линий
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute('width', '400%');
            svg.setAttribute('height', '200%');
            svg.style.position = 'absolute';
            svg.style.top = '-20';
            svg.style.left = '-100';
            svg.style.zIndex = '1';
            brainAnimation.appendChild(svg);
            
            // Координаты нейронов
            const neurons = [
                {x: 130, y: 40},
                {x: 150, y: 70},
                {x: 130, y: 100},
                {x: 170, y: 50},
                {x: 170, y: 90}
            ];
            
            // Создаем нейроны
            neurons.forEach((neuron, i) => {
                const circle = document.createElementNS(svgNS, "circle");
                circle.setAttribute('cx', neuron.x);
                circle.setAttribute('cy', neuron.y);
                circle.setAttribute('r', '8');
                circle.setAttribute('fill', '#eb2f2fff');
                circle.setAttribute('class', 'neuron-circle');
                svg.appendChild(circle);
                
                // Анимация пульсации
                circle.style.animation = `neuronPulse 2s infinite ${i * 0.3}s`;
            });
            
            // Создаем связи между нейронами
            const connections = [
                [0, 1], [0, 3], [1, 2], [1, 4], [2, 4], [3, 4]
            ];
            
            connections.forEach(([from, to], i) => {
                const line = document.createElementNS(svgNS, "line");
                line.setAttribute('x1', neurons[from].x);
                line.setAttribute('y1', neurons[from].y);
                line.setAttribute('x2', neurons[to].x);
                line.setAttribute('y2', neurons[to].y);
                line.setAttribute('stroke', '#ff6b6b');
                line.setAttribute('stroke-width', '2');
                line.setAttribute('stroke-dasharray', '5,5');
                line.setAttribute('class', 'neuron-connection');
                
                // Анимация передачи импульса
                line.style.animation = `pulseAlongLine 3s infinite ${i * 0.5}s`;
                svg.appendChild(line);
            });
        }
        
        // Квантовая ОС - точки и пунктирная линия
        const quantumAnimation = document.querySelector('.quantum-animation');
        if (quantumAnimation) {
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute('width', '400%');
            svg.setAttribute('height', '100%');
            svg.style.position = 'absolute';
            svg.style.top = '0';
            svg.style.left = '-100';
            svg.style.zIndex = '1';
            quantumAnimation.appendChild(svg);
            
            // Создаем две точки на одной высоте
            const points = [
                {x: 110, y: 50},
                {x: 190, y: 50}
            ];
            
            // Добавляем точки
            points.forEach((point, i) => {
                const circle = document.createElementNS(svgNS, "circle");
                circle.setAttribute('cx', point.x);
                circle.setAttribute('cy', point.y);
                circle.setAttribute('r', '10');
                circle.setAttribute('fill', '#2ce2d6ff');
                circle.setAttribute('class', 'quantum-particle');
                
                // Анимация для точек
                circle.style.animation = `quantumPulse 3s infinite ${1.5}s`;
                svg.appendChild(circle);
            });
            
            // Добавляем пунктирную линию между точками
            const line = document.createElementNS(svgNS, "line");
            line.setAttribute('x1', points[0].x + 10);
            line.setAttribute('y1', points[0].y);
            line.setAttribute('x2', points[1].x - 10);
            line.setAttribute('y2', points[1].y);
            line.setAttribute('stroke', '#4ecdc4');
            line.setAttribute('stroke-width', '3');
            line.setAttribute('stroke-dasharray', '10,5');
            line.setAttribute('class', 'quantum-connection');
            
            // Анимация для линии
            line.style.animation = 'dashFlow 4s linear infinite';
            svg.appendChild(line);
        }
        
        // Блокчейн-анимация
        const blockchainAnimation = document.querySelector('.blockchain-animation');
        if (blockchainAnimation) {
            // Создаем SVG
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute('width', '100%');
            svg.setAttribute('height', '100%');
            svg.style.position = 'absolute';
            svg.style.top = '0';
            svg.style.left = '0';
            blockchainAnimation.appendChild(svg);
            
            // Создаем блоки
            const blocks = [
                {x: 110, y: 60, width: 30, height: 60},
                {x: 160, y: 60, width: 30, height: 60},
                {x: 210, y: 60, width: 30, height: 60}
            ];
            
            blocks.forEach((block, i) => {
                const rect = document.createElementNS(svgNS, "rect");
                rect.setAttribute('x', block.x);
                rect.setAttribute('y', block.y);
                rect.setAttribute('width', block.width);
                rect.setAttribute('height', block.height);
                rect.setAttribute('fill', '#45b7d1');
                rect.setAttribute('rx', '5');
                rect.setAttribute('class', 'blockchain-block');
                
                // Анимация свечения
                rect.style.animation = `blockGlow 2s infinite ${i * 0.7}s`;
                svg.appendChild(rect);
            });
            
            // Добавляем связи между блоками
            for (let i = 0; i < blocks.length - 1; i++) {
                const line = document.createElementNS(svgNS, "line");
                line.setAttribute('x1', blocks[i].x + blocks[i].width);
                line.setAttribute('y1', blocks[i].y + blocks[i].height / 2);
                line.setAttribute('x2', blocks[i + 1].x);
                line.setAttribute('y2', blocks[i + 1].y + blocks[i + 1].height / 2);
                line.setAttribute('stroke', '#45b7d1');
                line.setAttribute('stroke-width', '2');
                line.setAttribute('stroke-dasharray', '5,3');
                
                // Анимация для связей
                line.style.animation = `dashFlow 3s linear infinite ${i * 0.3}s`;
                svg.appendChild(line);
            }
        }
    }
    
    // Доступный диалог с описанием концепции.
    function initializeConceptCards() {
        const descriptions = {
            neural: 'Нейроинтерфейсы исследуются как дополнительный способ ввода. Применение в ОС зависит от точности, безопасности и защиты личных данных.',
            quantum: 'Классическое ПО управляет квантовыми устройствами и задачами. Квантовые вычисления не гарантируют ускорения всех задач или абсолютной защищённости.',
            decentralized: 'Распределённые системы могут уменьшить зависимость от отдельных узлов, но требуют согласования данных, проверки участников и контроля доступа.'
        };
        const dialog = document.createElement('dialog');
        dialog.className = 'concept-dialog';
        dialog.setAttribute('aria-labelledby', 'concept-title');
        dialog.innerHTML = '<h3 id="concept-title"></h3><p></p><form method="dialog"><button class="btn">Закрыть</button></form>';
        document.body.append(dialog);
        document.querySelectorAll('.concept-card').forEach(card => {
            card.querySelector('.concept-btn').addEventListener('click', () => {
                dialog.querySelector('h3').textContent = card.querySelector('h3').textContent;
                dialog.querySelector('p').textContent = descriptions[card.dataset.concept];
                dialog.showModal();
            });
        });
    }

    // ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ
    initializeOSBuilder();
    initializeConceptAnimations();
    initializeConceptCards();
    
    // ДОПОЛНИТЕЛЬНЫЕ АНИМАЦИИ
    // Анимация прогресс-баров
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach((bar, i) => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 500 + i * 200);
    });
    
    // Параллакс-эффект для футуристичных элементов
    const futuristicElements = document.querySelectorAll('.futuristic');
    futuristicElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = ((x - centerX) / centerX) * 5;
            const rotateX = ((centerY - y) / centerY) * 5;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
});