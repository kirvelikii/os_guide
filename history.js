document.addEventListener('DOMContentLoaded', function() {
            // Инициализация диалога
            const detailDialog = document.getElementById('timelineDialog');
            const dialogTitle = document.getElementById('dialogTitle');
            const dialogContent = document.getElementById('dialogContent');

            // Данные для детальной информации по годам
            const timelineData = {
                '1940': {
                    title: 'Эра мейнфреймов (1940-1950)',
                    content: `
                        <h3>Первые шаги в компьютерных технологиях</h3>
                        <p>В 1940-х и 1950-х годах компьютеры были огромными машинами, занимавшими целые комнаты. Они использовались в основном для военных и научных расчетов.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Первый электронный компьютер ENIAC весил 27 тонн и занимал 167 квадратных метров</li>
                                <li>Программы вводились через перфокарты - бумажные карточки с отверстиями</li>
                                <li>Операторы вручную переключали тысячи переключателей для настройки вычислений</li>
                                <li>Не было жестких дисков - данные хранились на магнитных лентах и барабанах</li>
                            </ul>
                        </div>
                        
                        <h3>Ключевые системы</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">ENIAC</span>
                                <span class="spec-label">Первый электронный компьютер (1946)</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">0</span>
                                <span class="spec-label">Операционных систем</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">5000</span>
                                <span class="spec-label">Операций в секунду</span>
                            </div>
                        </div>
                    `
                },
                '1956': {
                    title: 'GM-NAA I/O - первая операционная система',
                    content: `
                        <h3>Начало эры операционных систем</h3>
                        <p>GM-NAA I/O (General Motors / North American Aviation Input/Output System) была создана в 1956 году для компьютера IBM 704. Это была первая система, которая могла автоматически выполнять пакеты заданий.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Система занимала всего 2 КБ памяти</li>
                                <li>Могла автоматически загружать и выполнять программы с перфокарт</li>
                                <li>Разработана Робертом Патриком из General Motors и Оуэном Моком из North American Aviation</li>
                                <li>Стоимость аренды IBM 704 составляла $200,000 в месяц (в сегодняшних деньгах)</li>
                            </ul>
                        </div>
                        
                        <h3>Технические характеристики</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">2 КБ</span>
                                <span class="spec-label">Объем памяти</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">IBM 704</span>
                                <span class="spec-label">Целевой компьютер</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">1956</span>
                                <span class="spec-label">Год создания</span>
                            </div>
                        </div>
                    `
                },
                '1964': {
                    title: 'IBM OS/360 - революция в мейнфреймах',
                    content: `
                        <h3>Первая кроссплатформенная ОС</h3>
                        <p>OS/360 от IBM была первой операционной системой, разработанной для работы на разных моделях компьютеров семейства System/360. Это был масштабный проект стоимостью $5 миллиардов (в сегодняшних деньгах).</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Проект OS/360 был описан в знаменитой книге "Мифический человеко-месяц" Фредерика Брукса</li>
                                <li>Система ввела понятие виртуальной памяти - программы могли быть больше физической памяти</li>
                                <li>В разработке участвовало более 1000 программистов</li>
                                <li>Первые версии содержали тысячи ошибок, но система стала коммерчески успешной</li>
                            </ul>
                        </div>
                        
                        <h3>Влияние на индустрию</h3>
                        <p>OS/360 установила стандарты для последующих операционных систем, включая концепции файловой системы, многозадачности и управления памятью.</p>
                    `
                },
                '1969': {
                    title: 'UNIX - операционная система, изменившая мир',
                    content: `
                        <h3>Рождение легенды</h3>
                        <p>UNIX была создана Кеном Томпсоном и Деннисом Ритчи в Bell Labs. Первоначально написана на ассемблере, а затем переписана на языке C, что сделало ее переносимой на разные платформы.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Название "UNIX" - каламбур от "MULTICS" (предыдущий проект Bell Labs)</li>
                                <li>Первая версия занимала всего 9 КБ на диске</li>
                                <li>Исходный код распространялся за символическую плату университетам</li>
                                <li>Философия UNIX: "Делай одну вещь и делай ее хорошо"</li>
                            </ul>
                        </div>
                        
                        <h3>Наследие UNIX</h3>
                        <p>UNIX стала основой для macOS, Linux, Android и многих других систем. Ее принципы и инструменты (shell, pipes, файловая система) используются до сих пор.</p>
                        
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">C</span>
                                <span class="spec-label">Язык программирования</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">9 КБ</span>
                                <span class="spec-label">Размер первой версии</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">Bell Labs</span>
                                <span class="spec-label">Место создания</span>
                            </div>
                        </div>
                    `
                },
                '1973': {
                    title: 'Xerox Alto - революция интерфейсов',
                    content: `
                        <h3>Первый компьютер с графическим интерфейсом</h3>
                        <p>Xerox Alto, разработанный в исследовательском центре Xerox PARC, представил концепции, которые позже стали стандартом: графический интерфейс, мышь, ethernet и объектно-ориентированное программирование.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Стив Джобс посетил Xerox PARC в 1979 году и был настолько впечатлен, что "позаимствовал" идеи для Macintosh</li>
                                <li>Мышь Alto имела три кнопки - больше, чем современные мыши</li>
                                <li>Компьютер стоил $32,000 (около $150,000 сегодня)</li>
                                <li>Alto никогда не продавался коммерчески - только для исследовательских учреждений</li>
                            </ul>
                        </div>
                        
                        <h3>Технические инновации</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">GUI</span>
                                <span class="spec-label">Графический интерфейс</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">Мышь</span>
                                <span class="spec-label">Устройство ввода</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">Ethernet</span>
                                <span class="spec-label">Сетевая технология</span>
                            </div>
                        </div>
                    `
                },
                '1981': {
                    title: 'MS-DOS - стандарт для IBM PC',
                    content: `
                        <h3>Начало эры персональных компьютеров</h3>
                        <p>Microsoft Disk Operating System была создана для IBM PC и стала стандартом для персональных компьютеров на многие годы. Система использовала командную строку и была построена на основе QDOS, купленной Microsoft.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Билл Гейтс лично участвовал в разработке и отладке MS-DOS</li>
                                <li>Первая версия занимала всего 8 КБ оперативной памяти</li>
                                <li>Microsoft продала лицензию IBM за $50,000, но сохранила права на продажу другим производителям</li>
                                <li>Команды MS-DOS до сих пор работают в Windows (командная строка)</li>
                            </ul>
                        </div>
                        
                        <h3>Ключевые команды MS-DOS</h3>
                        <p>DIR - список файлов, CD - смена директории, COPY - копирование, FORMAT - форматирование диска, EDIT - текстовый редактор.</p>
                    `
                },
                '1984': {
                    title: 'Macintosh System 1 - революция доступности',
                    content: `
                        <h3>Компьютер для всех</h3>
                        <p>Macintosh с System 1 стал первым массовым компьютером с графическим интерфейсом. Его девиз "Компьютер для остальных из нас" отражал философию доступности и простоты использования.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Знаменитая реклама Macintosh "1984" была показана только один раз во время Супербоула</li>
                                <li>Система 1 имела всего 216 КБ на дискете и 128 КБ оперативной памяти</li>
                                <li>Впервые использована концепция "рабочего стола" с иконками и мусорной корзиной</li>
                                <li>Цена Macintosh была $2,495 (около $6,000 сегодня)</li>
                            </ul>
                        </div>
                        
                        <h3>Инновации Macintosh</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">GUI</span>
                                <span class="spec-label">Графический интерфейс</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">Мышь</span>
                                <span class="spec-label">В комплекте</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">$2,495</span>
                                <span class="spec-label">Цена в 1984</span>
                            </div>
                        </div>
                    `
                },
                '1985': {
                    title: 'Windows 1.0 - ответ Microsoft',
                    content: `
                        <h3>Первые шаги Windows</h3>
                        <p>Windows 1.0 была графической оболочкой для MS-DOS, а не полноценной операционной системой. Она представила такие концепции, как перекрывающиеся окна, управление мышью и многозадачность.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Разработка заняла 2 года и стоила Microsoft $24 миллиона</li>
                                <li>Билл Гейтс называл Windows "уникальным программным обеспечением для серьезного персонального компьютера"</li>
                                <li>Включала такие приложения, как калькулятор, календарь и игру Reversi</li>
                                <li>Требовала 256 КБ оперативной памяти и два дисковода</li>
                            </ul>
                        </div>
                        
                        <h3>Системные требования</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">256 КБ</span>
                                <span class="spec-label">Оперативная память</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">MS-DOS 2.0</span>
                                <span class="spec-label">Базовая система</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">$99</span>
                                <span class="spec-label">Цена в 1985</span>
                            </div>
                        </div>
                    `
                },
                '1991': {
                    title: 'Linux - рождение open-source',
                    content: `
                        <h3>Революция открытого кода</h3>
                        <p>Линус Торвальдс, студент из Финляндии, создал ядро Linux как хобби-проект. Разместив его в интернете, он привлек сообщество разработчиков, которое превратило Linux в самую популярную серверную ОС.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Первый релиз Linux 0.01 содержал всего 10,000 строк кода</li>
                                <li>Торвальдс хотел назвать систему "Freax" (free + freak + Unix)</li>
                                <li>Сегодня Linux работает на 100% суперкомпьютеров из топ-500</li>
                                <li>Android использует ядро Linux - это самая распространенная ОС в мире</li>
                            </ul>
                        </div>
                        
                        <h3>Влияние на индустрию</h3>
                        <p>Linux доказал, что open-source модели могут создавать качественное программное обеспечение. Сегодня он питает интернет, облачные сервисы, смартфоны и встраиваемые системы.</p>
                    `
                },
                '1995': {
                    title: 'Windows 95 - начало современной эры',
                    content: `
                        <h3>Операционная система для масс</h3>
                        <p>Windows 95 стала прорывом в удобстве использования. Кнопка "Пуск", панель задач, поддержка длинных имен файлов и Plug and Play сделали компьютеры доступными для обычных пользователей.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Рекламная кампания стоила $300 миллионов и включала песню Rolling Stones "Start Me Up"</li>
                                <li>В первые 5 недель было продано 7 миллионов копий</li>
                                <li>Впервые появился Internet Explorer как часть ОС</li>
                                <li>Требовала 4 МБ оперативной памяти и 50 МБ на диске</li>
                            </ul>
                        </div>
                        
                        <h3>Ключевые инновации</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">Plug and Play</span>
                                <span class="spec-label">Автоматическая настройка</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">32-bit</span>
                                <span class="spec-label">Архитектура</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">$209</span>
                                <span class="spec-label">Цена обновления</span>
                            </div>
                        </div>
                    `
                },
                '2001': {
                    title: 'macOS X - слияние красоты и мощи',
                    content: `
                        <h3>UNIX для всех</h3>
                        <p>Mac OS X (теперь macOS) объединила стабильность и безопасность UNIX с элегантным интерфейсом Mac. Основанная на NeXTSTEP и BSD, она принесла современные технологии в продукты Apple.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Первая версия называлась Cheetah (гепард), начиная традицию названий в честь кошачьих</li>
                                <li>Основана на OPENSTEP, который Стив Джобс разработал в NeXT</li>
                                <li>Включала революционную графическую систему Quartz</li>
                                <li>Стоимость обновления с Mac OS 9 была $129</li>
                            </ul>
                        </div>
                        
                        <h3>Технологические преимущества</h3>
                        <p>Protected memory, preemptive multitasking, symmetric multiprocessing, и Darwin - open-source основа системы.</p>
                    `
                },
                '2007': {
                    title: 'iOS и Android - мобильная революция',
                    content: `
                        <h3>Смартфоны меняют мир</h3>
                        <p>В 2007 году Apple представила iPhone с iOS, а Google анонсировала Android. Эти системы перенесли мощь компьютеров в карман, создав новую эру мобильных вычислений.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Стив Джобс называл iPhone "революционным продуктом, который изменит все"</li>
                                <li>Android изначально разрабатывался для цифровых камер</li>
                                <li>Первая версия iOS называлась iPhone OS и не поддерживала сторонние приложения</li>
                                <li>Android основан на ядре Linux и является open-source</li>
                            </ul>
                        </div>
                        
                        <h3>Современные показатели</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">72.8%</span>
                                <span class="spec-label">Доля Android</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">26.3%</span>
                                <span class="spec-label">Доля iOS</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">3.5B+</span>
                                <span class="spec-label">Активных устройств</span>
                            </div>
                        </div>
                    `
                },
                '2015': {
                    title: 'Windows 10 - последняя Windows',
                    content: `
                        <h3>Универсальная платформа</h3>
                        <p>Windows 10 представила концепцию "Windows как услуга" - постоянные обновления вместо новых версий. Система объединила ПК, планшеты, Xbox и HoloLens в единую экосистему.</p>
                        
                        <div class="interesting-facts">
                            <h4><i class="fas fa-lightbulb"></i> Интересные факты:</h4>
                            <ul class="facts-list">
                                <li>Microsoft предлагала бесплатное обновление с Windows 7 и 8 в течение первого года</li>
                                <li>Включает голосового помощника Cortana и браузер Edge</li>
                                <li>Поддерживает Windows Subsystem for Linux (WSL)</li>
                                <li>Используется на более чем 1.3 миллиарда устройств</li>
                            </ul>
                        </div>
                        
                        <h3>Ключевые функции</h3>
                        <div class="tech-specs">
                            <div class="spec-item">
                                <span class="spec-value">DirectX 12</span>
                                <span class="spec-label">Графическая технология</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">WSL</span>
                                <span class="spec-label">Linux в Windows</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-value">1.3B+</span>
                                <span class="spec-label">Активных устройств</span>
                            </div>
                        </div>
                    `
                }
            };

            // Обработчики для кнопок "Подробнее"
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('learn-more-btn')) {
                    const year = e.target.dataset.year;
                    const data = timelineData[year];
                    if (data) {
                        dialogTitle.textContent = data.title;
                        dialogContent.innerHTML = data.content;
                        detailDialog.showModal();
                    }
                }
            });

            // Анимация появления элементов таймлайна при прокрутке
            const timelineItems = document.querySelectorAll('.timeline-item');
            
            function revealItems() {
                const triggerBottom = window.innerHeight * 0.85;
                
                timelineItems.forEach(item => {
                    const itemTop = item.getBoundingClientRect().top;
                    
                    if (itemTop < triggerBottom) {
                        item.classList.add('visible');
                    }
                });
            }

            window.addEventListener('load', revealItems);
            window.addEventListener('scroll', revealItems);

            // Добавляем обработку ошибок для изображений, если onerror не сработал
            setTimeout(function() {
                document.querySelectorAll('.developer-photo img').forEach(function(img) {
                    if (!img.complete || img.naturalHeight === 0) {
                        const container = img.parentElement;
                        container.classList.add('fallback');
                        img.style.display = 'none';
                        console.log('Изображение не загружено, показываем fallback для:', img.alt);
                    }
                });
            }, 1000);

            // Закрытие диалога при клике на фон
            detailDialog.addEventListener('click', function(event) {
                const rect = detailDialog.getBoundingClientRect();
                const isInDialog = (rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
                                    rect.left <= event.clientX && event.clientX <= rect.left + rect.width);
                if (!isInDialog) {
                    detailDialog.close();
                }
            });

            // Интерактивность для карточек интерфейсов
            document.querySelectorAll('.interface-card').forEach(card => {
                card.addEventListener('keydown', function(event) {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        this.click();
                    }
                });
                card.addEventListener('click', function() {
                    const interfaceType = this.getAttribute('data-interface');
                    let message = '';
                    
                    switch(interfaceType) {
                        case 'cli':
                            message = 'Командная строка (CLI) до сих пор используется системными администраторами и разработчиками для автоматизации задач и быстрого доступа к функциям системы.';
                            break;
                        case 'gui':
                            message = 'Графический интерфейс (GUI) сделал компьютеры доступными для обычных пользователей, заменив сложные команды визуальными элементами.';
                            break;
                        case 'touch':
                            message = 'Сенсорные интерфейсы перенесли мощь компьютеров в карман, изменив способ взаимодействия с технологиями.';
                            break;
                    }
                    
                    dialogTitle.textContent = this.querySelector("h3").textContent;
                    dialogContent.textContent = message;
                    if (!detailDialog.open) detailDialog.showModal();
                });
            });
        });