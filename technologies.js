document.addEventListener('DOMContentLoaded', function() {
            // Анимация прогресс-баров
            function animateProgressBars() {
                const progressBars = document.querySelectorAll('.progress-fill');
                progressBars.forEach(bar => {
                    const value = bar.getAttribute('data-value');
                    setTimeout(() => {
                        bar.style.width = `${value}%`;
                    }, 300);
                });
            }
            
            // Создание диаграммы для ИИ
            function createAIDiagram() {
                const diagram = document.getElementById('ai-diagram');
                if (!diagram) return;
                
                const data = [
                    { os: 'Windows', value: 90, color: '#0078d7' },
                    { os: 'macOS', value: 88, color: '#a2aaad' },
                    { os: 'Linux', value: 75, color: '#fcd404' }
                ];
                
                const width = diagram.offsetWidth;
                const barWidth = Math.min(60, (width - 100) / data.length);
                
                diagram.innerHTML = '';
                
                data.forEach((item, index) => {
                    const left = 50 + index * (barWidth + 30);
                    const height = (item.value / 100) * 120;
                    
                    const bar = document.createElement('div');
                    bar.className = 'diagram-bar';
                    bar.style.cssText = `
                        left: ${left}px;
                        height: ${height}px;
                        background: ${item.color};
                        border-radius: 5px 5px 0 0;
                    `;
                    
                    const label = document.createElement('div');
                    label.className = 'diagram-label';
                    label.textContent = item.os;
                    label.style.left = `${left}px`;
                    label.style.width = `${barWidth}px`;
                    
                    diagram.appendChild(bar);
                    diagram.appendChild(label);
                    
                    // Анимация появления
                    setTimeout(() => {
                        bar.style.height = `${height}px`;
                    }, index * 200);
                });
            }
            
            // Управление отображением детальных секций
            const techSections = {
                'containers': document.getElementById('containers-detail'),
                'security': document.getElementById('security-detail'),
                'cloud': document.getElementById('cloud-detail'),
                'ai': document.getElementById('ai-detail')
            };
            
            // Интерактивные кнопки "Подробнее"
            const techDetailBtns = document.querySelectorAll('.tech-detail-btn');
            
            function showTechSection(tech) {
                // Убираем активный класс со всех кнопок
                techDetailBtns.forEach(b => b.classList.remove('active'));
                // Добавляем активный класс на нажатую кнопку
                document.querySelector(`.tech-detail-btn[data-tech="${tech}"]`).classList.add('active');
                
                // Скрываем все секции
                Object.values(techSections).forEach(section => {
                    if (section) {
                        section.classList.remove('active');
                    }
                });
                
                // Показываем выбранную секцию
                if (techSections[tech]) {
                    setTimeout(() => {
                        techSections[tech].classList.add('active');
                        techSections[tech].scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // Если показываем ИИ, создаем диаграмму
                        if (tech === 'ai') {
                            setTimeout(createAIDiagram, 300);
                        }
                    }, 50);
                }
            }
            
            techDetailBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const tech = this.getAttribute('data-tech');
                    showTechSection(tech);
                });
            });
            
            // Интерактивная демонстрация
            const demoBtns = document.querySelectorAll('.demo-btn');
            const demoVisual = document.getElementById('demo-visual');
            const demoExplanation = document.getElementById('demo-explanation');
            
            const demoData = {
                containers: {
                    icon: 'fab fa-docker',
                    title: 'Контейнеризация в операционных системах',
                    description: 'Контейнеризация позволяет запускать приложения в изолированных средах со всеми необходимыми зависимостями. Это обеспечивает переносимость и надежность приложений.',
                    details: `
                        <strong>Реализация по ОС:</strong><br>
                        <strong>Windows:</strong> Docker Desktop (с WSL 2 интеграцией), Windows Containers<br>
                        <strong>macOS:</strong> Docker Desktop (с гипервизором), Colima (альтернатива)<br>
                        <strong>Linux:</strong> Нативные Docker, Podman, LXC/LXD
                    `,
                    badges: [
                        { icon: 'fab fa-windows', text: 'WSL 2', color: '#0078d7' },
                        { icon: 'fab fa-apple', text: 'Colima', color: '#a2aaad' },
                        { icon: 'fab fa-linux', text: 'Podman', color: '#fcd404' },
                        { icon: 'fas fa-ship', text: 'Kubernetes', color: '#06f6b2' }
                    ],
                    color: '#06f6b2'
                },
                security: {
                    icon: 'fas fa-shield-alt',
                    title: 'Технологии безопасности в ОС',
                    description: 'Современные ОС используют многоуровневый подход к безопасности, защищая данные на аппаратном и программном уровнях.',
                    details: `
                        <strong>Ключевые технологии:</strong><br>
                        <strong>TPM 2.0:</strong> Криптографический процессор для хранения ключей<br>
                        <strong>Secure Boot:</strong> Проверка цифровых подписей при загрузке<br>
                        <strong>BitLocker/FileVault:</strong> Полное шифрование диска<br>
                        <strong>Изоляция процессов:</strong> Запуск приложений в песочницах
                    `,
                    badges: [
                        { icon: 'fas fa-microchip', text: 'TPM 2.0', color: '#0078d7' },
                        { icon: 'fas fa-boot', text: 'Secure Boot', color: '#a2aaad' },
                        { icon: 'fas fa-lock', text: 'BitLocker', color: '#fcd404' },
                        { icon: 'fas fa-user-shield', text: 'Изоляция', color: '#06f6b2' }
                    ],
                    color: '#0078d7'
                },
                ai: {
                    icon: 'fas fa-robot',
                    title: 'Искусственный интеллект в ОС',
                    description: 'ИИ интегрируется в пользовательские интерфейсы, оптимизирует производительность и обеспечивает новые возможности взаимодействия.',
                    details: `
                        <strong>Применение ИИ:</strong><br>
                        <strong>Голосовые помощники:</strong> Cortana, Siri, Google Assistant<br>
                        <strong>Умный поиск:</strong> Контекстный поиск по системе<br>
                        <strong>Оптимизация:</strong> Автоматическая настройка производительности<br>
                        <strong>Безопасность:</strong> Обнаружение угроз с помощью машинного обучения
                    `,
                    badges: [
                        { icon: 'fas fa-microphone', text: 'Cortana', color: '#0078d7' },
                        { icon: 'fab fa-apple', text: 'Siri', color: '#a2aaad' },
                        { icon: 'fas fa-brain', text: 'Core ML', color: '#fcd404' },
                        { icon: 'fas fa-search', text: 'Умный поиск', color: '#06f6b2' }
                    ],
                    color: '#ff6b6b'
                },
                cloud: {
                    icon: 'fas fa-cloud',
                    title: 'Облачные технологии и интеграция',
                    description: 'Облачные сервисы обеспечивают синхронизацию данных между устройствами, расширяют возможности локальных систем.',
                    details: `
                        <strong>Облачные возможности:</strong><br>
                        <strong>Windows:</strong> OneDrive, Azure AD, Windows 365<br>
                        <strong>macOS:</strong> iCloud, iCloud Drive, CloudKit<br>
                        <strong>Linux:</strong> Nextcloud, AWS/GCP/Azure CLI<br>
                        <strong>Общее:</strong> Бесшовная синхронизация, удаленный доступ
                    `,
                    badges: [
                        { icon: 'fab fa-windows', text: 'OneDrive', color: '#0078d7' },
                        { icon: 'fab fa-apple', text: 'iCloud', color: '#a2aaad' },
                        { icon: 'fab fa-linux', text: 'Nextcloud', color: '#fcd404' },
                        { icon: 'fas fa-sync-alt', text: 'Синхронизация', color: '#06f6b2' }
                    ],
                    color: '#4ecdc4'
                }
            };
            
            // Устанавливаем контейнеризацию по умолчанию
            setDemo('containers');
            
            demoBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const demoType = this.getAttribute('data-demo');
                    setDemo(demoType);
                    // Подсвечиваем активную кнопку
                    demoBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });
            
            function setDemo(demoType) {
                const data = demoData[demoType];
                
                if (data) {
                    // Обновляем визуализацию
                    const visualIcon = demoVisual.querySelector('.tech-visual-icon');
                    visualIcon.innerHTML = `<i class="${data.icon}" style="color: ${data.color};"></i>`;
                    demoVisual.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        demoVisual.style.transform = 'scale(1)';
                    }, 300);
                    
                    // Обновляем объяснение
                    const badgesHtml = data.badges.map(badge => 
                        `<span style="background: ${badge.color}20; padding: 5px 10px; border-radius: 5px; border: 1px solid ${badge.color};">
                            <i class="${badge.icon}"></i> ${badge.text}
                        </span>`
                    ).join(' ');
                    
                    demoExplanation.innerHTML = `
                        <h3><i class="${data.icon}" style="color: ${data.color};"></i> ${data.title}</h3>
                        <p>${data.description}</p>
                        
                        <div style="margin-top: 15px; padding: 10px; background: rgba(6, 246, 178, 0.1); border-radius: 8px;">
                            ${data.details}
                        </div>
                        
                        <div style="margin-top: 15px; display: flex; gap: 10px; flex-wrap: wrap;">
                            ${badgesHtml}
                        </div>
                    `;
                }
            }
            
            // Анимация появления элементов при скролле
            function animateOnScroll() {
                const elements = document.querySelectorAll('.tech-detail-card, .timeline-tech, .os-tech-card');
                
                elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    
                    if (elementTop < windowHeight - 100) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }
                });
            }
            
            // Инициализация
            setTimeout(() => {
                animateProgressBars();
                animateOnScroll();
                createAIDiagram();
                
                // Анимация иконок в tech-visual
                const techVisualIcons = document.querySelectorAll('.tech-visual-icon i');
                techVisualIcons.forEach(icon => {
                    setInterval(() => {
                        icon.style.transform = 'rotate(360deg)';
                        icon.style.transition = 'transform 2s ease';
                        
                        setTimeout(() => {
                            icon.style.transform = 'rotate(0deg)';
                        }, 2000);
                    }, 5000);
                });
            }, 500);
            
            window.addEventListener('scroll', animateOnScroll);
            window.addEventListener('resize', createAIDiagram);
        });