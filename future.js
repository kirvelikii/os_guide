// Функциональность для страницы будущего
document.addEventListener('DOMContentLoaded', function() {
    // ИНИЦИАЛИЗАЦИЯ ОБРАТНОГО ОТСЧЕТА
    function initializeCountdown() {
        // Устанавливаем целевую дату (1 января 2030)
        const targetDate = new Date('2030-01-01T00:00:00').getTime();
        const countdownElements = document.querySelectorAll('.countdown-item');
        
        if (countdownElements.length === 0) return;
        
        function updateCountdown() {
            const now = new Date().getTime();
            const timeLeft = targetDate - now;
            
            if (timeLeft < 0) {
                // Если дата уже прошла
                countdownElements[0].textContent = '0';
                countdownElements[1].textContent = '0';
                countdownElements[2].textContent = '0';
                countdownElements[3].textContent = '0';
                return;
            }
            
            // Вычисляем годы, месяцы, дни, часы
            const years = Math.floor(timeLeft / (1000 * 60 * 60 * 24 * 365.25));
            const days = Math.floor((timeLeft % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            
            // Обновляем элементы
            countdownElements[0].textContent = years;
            countdownElements[1].textContent = Math.floor(days / 30); // Месяцы
            countdownElements[2].textContent = days % 30;
            countdownElements[3].textContent = hours;
        }
        
        // Инициализация и запуск таймера
        updateCountdown();
        setInterval(updateCountdown, 3600000); // Обновление каждый час
    }
    
    // ИНИЦИАЛИЗАЦИЯ ГЕНЕРАТОРА ОС
    function initializeOSBuilder() {
        // Получаем элементы
        const aiSlider = document.getElementById('ai-level');
        const cloudSlider = document.getElementById('cloud-level');
        const securitySlider = document.getElementById('security-level');
        const interfaceSelect = document.getElementById('interface-type');
        const generateBtn = document.getElementById('generate-os');
        
        // Проверяем существование элементов
        if (!aiSlider || !generateBtn) {
            console.warn('Не все элементы генератора ОС найдены');
            return;
        }
        
        const aiValue = document.getElementById('ai-value');
        const cloudValue = document.getElementById('cloud-value');
        const securityValue = document.getElementById('security-value');
        const performanceStat = document.getElementById('performance-stat');
        const securityStat = document.getElementById('security-stat');
        const usabilityStat = document.getElementById('usability-stat');
        const osDescription = document.getElementById('os-description');
        
        // Функция обновления конструктора
        function updateOSBuilder() {
            const ai = parseInt(aiSlider.value);
            const cloud = parseInt(cloudSlider.value);
            const security = parseInt(securitySlider.value);
            const interfaceType = interfaceSelect.value;
            
            // Обновляем значения
            if (aiValue) aiValue.textContent = ai + '%';
            if (cloudValue) cloudValue.textContent = cloud + '%';
            if (securityValue) securityValue.textContent = security + '%';
            
            // Рассчитываем характеристики
            const performance = Math.min(100, Math.floor((ai * 0.4) + (cloud * 0.3) + (security * 0.3)));
            const usability = Math.min(100, Math.floor((ai * 0.5) + (cloud * 0.4) + 10));
            const actualSecurity = Math.min(100, Math.floor((security * 0.7) + (ai * 0.2) + (cloud * 0.1)));
            
            // Обновляем статистику
            if (performanceStat) {
                performanceStat.style.width = performance + '%';
                performanceStat.textContent = performance + '%';
            }
            
            if (securityStat) {
                securityStat.style.width = actualSecurity + '%';
                securityStat.textContent = actualSecurity + '%';
            }
            
            if (usabilityStat) {
                usabilityStat.style.width = usability + '%';
                usabilityStat.textContent = usability + '%';
            }
            
            // Генерируем описание
            if (osDescription) {
                let description = 'Ваша ОС: ';
                let type = '';
                
                // Определяем тип ОС
                if (ai >= 80 && cloud >= 80) {
                    type = 'Супер-интеллектуальная облачная система';
                } else if (ai >= 70) {
                    type = 'Интеллектуальная система с ИИ';
                } else if (cloud >= 70) {
                    type = 'Облачно-ориентированная система';
                } else if (security >= 80) {
                    type = 'Высокозащищенная система';
                } else if ((ai + cloud + security) / 3 > 60) {
                    type = 'Сбалансированная продвинутая система';
                } else {
                    type = 'Сбалансированная система';
                }
                
                // Добавляем интерфейс
                const interfaces = {
                    'ar': 'с интерфейсом дополненной реальности',
                    'vr': 'с виртуальной реальностью',
                    'hologram': 'с голографическим интерфейсом',
                    'neural': 'с нейроинтерфейсом'
                };
                
                description = type + ' ' + (interfaces[interfaceType] || '');
                
                // Добавляем характеристики
                if (performance >= 80) description += ' (высокопроизводительная)';
                if (actualSecurity >= 90) description += ' (максимально защищенная)';
                if (usability >= 85) description += ' (очень удобная)';
                
                osDescription.textContent = description;
            }
        }
        
        // События для слайдеров
        [aiSlider, cloudSlider, securitySlider].forEach(slider => {
            if (slider) {
                slider.addEventListener('input', updateOSBuilder);
            }
        });
        
        if (interfaceSelect) {
            interfaceSelect.addEventListener('change', updateOSBuilder);
        }
        
        // Кнопка генерации
        if (generateBtn) {
            generateBtn.addEventListener('click', function() {
                const originalText = this.textContent;
                this.textContent = 'Генерация...';
                this.disabled = true;
                
                // Анимация загрузки
                let dots = 0;
                const loadingInterval = setInterval(() => {
                    dots = (dots + 1) % 4;
                    this.textContent = 'Генерация' + '.'.repeat(dots);
                }, 300);
                
                setTimeout(() => {
                    clearInterval(loadingInterval);
                    
                    // Генерация случайных значений
                    if (aiSlider) aiSlider.value = Math.floor(Math.random() * 101);
                    if (cloudSlider) cloudSlider.value = Math.floor(Math.random() * 101);
                    if (securitySlider) securitySlider.value = Math.floor(Math.random() * 101);
                    
                    // Случайный интерфейс
                    if (interfaceSelect) {
                        const interfaces = ['ar', 'vr', 'hologram', 'neural'];
                        interfaceSelect.value = interfaces[Math.floor(Math.random() * interfaces.length)];
                    }
                    
                    // Обновление
                    updateOSBuilder();
                    
                    // Восстановление кнопки
                    this.textContent = originalText;
                    this.disabled = false;
                    
                    // Эффект успеха
                    this.classList.add('success');
                    setTimeout(() => {
                        this.classList.remove('success');
                    }, 2000);
                    
                }, 2000);
            });
        }
        
        // Инициализация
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
    
    // КЛИКИ ПО КАРТОЧКАМ КОНЦЕПТОВ
    function initializeConceptCards() {
        const conceptCards = document.querySelectorAll('.concept-card');
        const conceptInfo = {
            'neural': 'Нейро-ОС будут напрямую взаимодействовать с мозгом пользователя через нейроинтерфейсы. Это позволит управлять компьютером силой мысли, ускорит обработку информации в 1000 раз и создаст принципиально новые способы взаимодействия с технологиями. Ожидается к 2040 году.',
            'quantum': 'Квантовые операционные системы будут работать на принципах квантовой механики, используя кубиты вместо битов. Это позволит решать задачи, непосильные для классических компьютеров, и создаст абсолютно неуязвимые системы шифрования. Первые прототипы ожидаются к 2035 году.',
            'decentralized': 'Децентрализованные ОС на блокчейне устранят единые точки отказа и централизованный контроль. Каждый пользователь будет одновременно клиентом и сервером, обеспечивая максимальную приватность, безопасность и устойчивость к цензуре. Активно разрабатывается уже сегодня.'
        };
        
        conceptCards.forEach(card => {
            card.addEventListener('click', function() {
                const concept = this.dataset.concept;
                
                // Создаем модальное окно
                const modal = document.createElement('div');
                modal.className = 'concept-modal';
                modal.innerHTML = `
                    <div class="modal-content">
                        <span class="close-modal">&times;</span>
                        <h3>${this.querySelector('h3').textContent}</h3>
                        <p>${conceptInfo[concept] || 'Информация об этой концепции скоро появится.'}</p>
                        <div class="modal-stats">
                            <div class="modal-stat">
                                <span class="stat-label">Вероятность реализации:</span>
                                <span class="stat-value">${concept === 'decentralized' ? '85%' : concept === 'quantum' ? '70%' : '60%'}</span>
                            </div>
                            <div class="modal-stat">
                                <span class="stat-label">Ожидаемый срок:</span>
                                <span class="stat-value">${concept === 'decentralized' ? '2025-2030' : concept === 'quantum' ? '2030-2035' : '2035-2040'}</span>
                            </div>
                        </div>
                    </div>
                `;
                
                document.body.appendChild(modal);
                
                // Анимация появления
                setTimeout(() => modal.classList.add('active'), 10);
                
                // Закрытие модального окна
                const closeBtn = modal.querySelector('.close-modal');
                closeBtn.addEventListener('click', () => {
                    modal.classList.remove('active');
                    setTimeout(() => modal.remove(), 300);
                });
                
                // Закрытие по клику вне окна
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.classList.remove('active');
                        setTimeout(() => modal.remove(), 300);
                    }
                });
            });
        });
    }
    
    // ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ
    initializeCountdown();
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