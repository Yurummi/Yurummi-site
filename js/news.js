const MONTHLY_ISSUES = [
    {
        id: 'dec-2026',
        issueNumber: 1,
        archiveRef: '№8',
        monthLabel: 'Декабрь 2026',
        title: 'Выпуск №1 · Декабрь 2026',
        pages: [
            {
                metaLeft: 'ЕЖЕМЕСЯЧНИК КАРТОННОГО МИРА',
                metaRight: '• Декабрь 2026 • Выпуск №1 (арх. №8)',
                mastheadTitle: 'Yurummi Times',
                mastheadSub: 'Ежемесячный вестник · Хроники прошлого и заметки о поездке',
                bgImage: 'img/arts/Тутр др 0.1.webp',
                bgPosition: '50% top',
                footerNote: 'Стр. 1 из 2 · Прошедшие недели и фотоархив',
                html: `
                    <div class="monthly-grid">
                        <div class="monthly-panel-left">
                            <article>
                                <span class="monthly-kicker">Прошлое · За кулисами</span>
                                <h4 class="monthly-headline">«Куда пропадал лис? Telegram превратился в салон открыток»</h4>
                                <p class="monthly-article-p"><span class="monthly-dropcap">П</span>оследние недели в эфирах стояла непривычная тишина, пока стример разбирался с личными делами и закулисными проектами. Но основной Telegram-канал не пустовал: он незаметно сменил амплуа и превратился в настоящую мастерскую праздничных открыток.</p>
                                <p class="monthly-article-p">Вместо привычных анонсов лента наполнилась поздравлениями с днём рождения и свежими артами для друзей — от уютного зимнего подарка для Тутр с фонарём в метели до иллюстраций для Хики и Холу. Даже без микрофона кисть и планшет явно не пылились без дела.</p>
                            </article>

                            <hr class="monthly-rule">

                            <article>
                                <span class="monthly-kicker">Прошлое · Секретный архив</span>
                                <h4 class="monthly-headline monthly-headline--sm">«Осенний вояж в Польшу: лесные прогулки и кадры в сливах»</h4>
                                <p class="monthly-article-p">Пока основной канал раздавал поздравления, в недрах <strong>«Юрумми сливы»</strong> вышла атмосферная фотоподборка из поездки в Польшу. По словам самого стримера, ему удалось хоть немного отвлечься лесными и городскими прогулками и дать телу отдохнуть.</p>
                                <a class="monthly-tg-link" href="https://t.me/yurummiplums/35" target="_blank" rel="noopener">Смотреть весь фотопост в @yurummiplums ↗</a>
                            </article>
                        </div>

                        <div class="monthly-col-right">
                            <div class="monthly-open-face-zone" onclick="openLightbox(this)" role="button" tabindex="0" data-src="img/arts/Тутр др 0.1.webp" title="Открыть арт целиком">
                                <h3 style="display:none;">Подарок на ДР для Тутр</h3>
                                <p style="display:none;">Фоновый арт 1-й страницы декабрьского ежемесячника</p>
                                <span class="monthly-art-zoom-pill">🔍 Арт целиком</span>
                            </div>

                            <div class="monthly-panel-right-bottom">
                                <div class="monthly-subcols monthly-subcols--photo">
                                    <div class="monthly-photo-card" onclick="openLightbox(this)" role="button" tabindex="0" data-src="img/news/poland_krakow.webp">
                                        <img src="img/news/poland_krakow.webp" alt="Краков, Польша — фото из поездки">
                                        <h3 style="display:none;">Поездка в Польшу</h3>
                                        <p style="display:none;">Обработанный снимок Вавеля из поста t.me/yurummiplums/35</p>
                                        <div class="monthly-photo-caption">Краков, Вавель · фото из поездки</div>
                                    </div>

                                    <div>
                                        <h4 class="monthly-headline monthly-headline--sm">«Кирпич, часы и кадры на память»</h4>
                                        <p class="monthly-article-p">Путешествие выдалось по-настоящему приятным: смена обстановки сработала отлично, а получившиеся обработанные снимки понравились самому стримеру.</p>
                                        <p class="monthly-article-p">Карточка слева — лишь один фрагмент прогулки. Полная подборка фото ждёт подписчиков в секретном канале по ссылке.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                metaLeft: 'ЕЖЕМЕСЯЧНИК КАРТОННОГО МИРА',
                metaRight: '• Декабрь 2026 • Страница 2 из 2',
                mastheadTitle: 'Новая Эра & Планы',
                mastheadSub: 'Единая система сайта, обновление вкладок и загадки зимы',
                bgImage: 'img/arts/Холууу снег 3.0.webp',
                bgPosition: '0% 10%',
                footerNote: 'Стр. 2 из 2 · Обновления экосистемы и планы до конца года',
                html: `
                    <div class="monthly-grid">
                        <div class="monthly-panel-left">
                            <article>
                                <span class="monthly-kicker">Новое · Живая связь</span>
                                <h4 class="monthly-headline">«Единый пульс эфира: алёрты и система сайта»</h4>
                                <p class="monthly-article-p"><span class="monthly-dropcap">С</span>айт и трансляции окончательно сплелись в <strong>единую систему</strong>. К зиме обновились алёрты на стриме, а верхняя плашка сайта теперь в реальном времени ловит старт эфира, показывает текущую игру и ведёт обратный отсчёт под ваш часовой пояс.</p>
                            </article>

                            <hr class="monthly-rule">

                            <article>
                                <span class="monthly-kicker">Новое · Редизайн разделов</span>
                                <h4 class="monthly-headline monthly-headline--sm">«Метро-лор, галерея и Ежемесячник»</h4>
                                <p class="monthly-article-p">Во вкладке «Лор» появилась схема метро с капсулой трилогии, FNAF и озвучкой Sonic Boom, в галерее — навигация по сериям, в досье — свежие данные, а газета перешла в формат двухстраничного Ежемесячника с архивом.</p>
                            </article>

                            <hr class="monthly-rule">

                            <article>
                                <span class="monthly-kicker">Будущее · IRL-планы</span>
                                <h4 class="monthly-headline monthly-headline--sm">«DJI Osmo Pocket и курс на прогулочные стримы»</h4>
                                <p class="monthly-article-p">В арсенале уже появилась камера <strong>DJI Osmo Pocket</strong> — стример хочет запускать уличные прогулочные трансляции. Пока прошлые тесты упирались в слабый мобильный интернет: осталось решить вопрос со связью (редакция тонко намекает, что поддержка на стабильный интернет ускорит дело), и нас ждут настоящие IRL-прогулки!</p>
                            </article>
                        </div>

                        <div class="monthly-col-right">
                            <div class="monthly-open-face-zone" onclick="openLightbox(this)" role="button" tabindex="0" data-src="img/arts/Холууу снег 3.0.webp" title="Открыть арт целиком">
                                <h3 style="display:none;">Зимний арт для Холу</h3>
                                <p style="display:none;">Фоновый арт 2-й страницы декабрьского ежемесячника</p>
                                <span class="monthly-art-zoom-pill">🔍 Арт целиком</span>
                            </div>

                            <div class="monthly-panel-right-bottom">
                                <div class="monthly-subcols">
                                    <div>
                                        <span class="monthly-kicker">Будущее · Дедлайн</span>
                                        <h4 class="monthly-headline monthly-headline--sm">«Закрыть долги до курантов»</h4>
                                        <p class="monthly-article-p">Цель до конца года — раздать все накопившиеся долги по рисункам и наконец выпустить обещанные видео на YouTube.</p>
                                    </div>

                                    <div>
                                        <span class="monthly-kicker">Будущее · 2027</span>
                                        <h4 class="monthly-headline monthly-headline--sm">«Марафон Соника»</h4>
                                        <p class="monthly-article-p">Глобальный марафон не забыт: к скоростным забегам по синему ежу планируем вернуться уже в новом году.</p>
                                    </div>
                                </div>

                                <div class="monthly-mystery-box">
                                    <span class="monthly-kicker">Будущее · Секретная полоса</span>
                                    <h4 class="monthly-headline monthly-headline--sm">«❄️ Шёпот в метели: что ждёт в конце декабря?»</h4>
                                    <p class="monthly-article-p">По картонным коридорам ходят странные слухи... Говорят, под самый занавес года может случиться <strong>особенный предновогодний стрим</strong>. Что именно готовят за закрытой дверью студии — пока тайна за семью печатями, но пропускать финал декабря точно не стоит...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            }
        ]
    }
];

const NEWS_ISSUES = [
    {
        issueNumber: 7,
        date: "05 Октября 2026",
        tgPostId: "",
        html: `

            <div style="color: #ccc; text-align: justify; padding-bottom: 20px;">
                
                <!-- ROW 1: Concert (Left video, Right text + tickets) -->
                <div style="display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 30px; align-items: stretch;">
                    <div style="flex: 1; min-width: 250px; display: flex; align-items: stretch; justify-content: center;">
                        <video src="img/news/good_kid_video.mp4" controls style="width: 100%; height: auto; background: transparent; border-radius: 8px; border: 1px solid #444; outline: none; box-shadow: 0 10px 20px rgba(0,0,0,0.3);"></video>
                    </div>
                    
                    <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; justify-content: center; gap: 15px;">
                        <div>
                            <h3 class="news-article-title" style="margin-top: 0; text-transform: uppercase;">Концерт Good Kid!</h3>
                            <p class="np-text"><span class="dropcap">Н</span>едавно Юрумми побывал на долгожданном концерте группы Good Kid! По его словам, эмоции просто зашкаливали. Нашей редакции даже удалось раздобыть эксклюзивный кусочек видео с его любимой песней — можете заценить атмосферу в плеере слева!</p>
                        </div>
                        <div style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px; margin-top: 20px;">
                            <!-- Tickets -->
                            <img src="img/news/good_kid_tickets.jpg" alt="Билеты Good Kid" style="width: 48%; max-width: 240px; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; border: 3px solid #eee; box-shadow: 0 5px 15px rgba(0,0,0,0.5); transform: rotate(-5deg); cursor: pointer; transition: transform 0.2s; z-index: 4;" onclick="openLightbox(this)" data-src="img/news/good_kid_tickets.jpg" onmouseover="this.style.zIndex=10; this.style.transform='scale(1.1) rotate(0deg)'" onmouseout="this.style.zIndex=4; this.style.transform='rotate(-5deg)'">
                            
                            <!-- Photo 1 -->
                            <img src="img/news/good_kid_photo1.jpg" alt="Концерт 1" style="width: 48%; max-width: 240px; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; border: 3px solid #eee; box-shadow: 0 5px 15px rgba(0,0,0,0.5); transform: rotate(6deg) translateY(-5px); cursor: pointer; transition: transform 0.2s; z-index: 3;" onclick="openLightbox(this)" data-src="img/news/good_kid_photo1.jpg" onmouseover="this.style.zIndex=10; this.style.transform='scale(1.1) rotate(0deg)'" onmouseout="this.style.zIndex=3; this.style.transform='rotate(6deg) translateY(-5px)'">

                            <!-- Photo 2 -->
                            <img src="img/news/good_kid_photo2.png" alt="Концерт 2" style="width: 48%; max-width: 240px; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; border: 3px solid #eee; box-shadow: 0 5px 15px rgba(0,0,0,0.5); transform: rotate(-7deg) translateY(-10px); cursor: pointer; transition: transform 0.2s; z-index: 2;" onclick="openLightbox(this)" data-src="img/news/good_kid_photo2.png" onmouseover="this.style.zIndex=10; this.style.transform='scale(1.1) rotate(0deg)'" onmouseout="this.style.zIndex=2; this.style.transform='rotate(-7deg) translateY(-10px)'">

                            <!-- Photo 3 -->
                            <img src="img/news/good_kid_photo3.png" alt="Концерт 3" style="width: 48%; max-width: 240px; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; border: 3px solid #eee; box-shadow: 0 5px 15px rgba(0,0,0,0.5); transform: rotate(4deg) translateY(-5px); cursor: pointer; transition: transform 0.2s; z-index: 1;" onclick="openLightbox(this)" data-src="img/news/good_kid_photo3.png" onmouseover="this.style.zIndex=10; this.style.transform='scale(1.1) rotate(0deg)'" onmouseout="this.style.zIndex=1; this.style.transform='rotate(4deg) translateY(-5px)'">
                        </div>
                    </div>
                </div>

                <!-- ROW 2: Anime Quiz -->
                <div style="display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 30px; align-items: stretch;">
                    <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; justify-content: center;">
                        <h3 class="news-article-title" style="margin-top: 0; text-transform: uppercase;">СВОЯ ИГРА: АНИМЕ КВИЗ</h3>
                        <p class="np-text">Готовьтесь к СУПЕР МЕГА СИГМА АНИМЕ ДРУЖЕСТВЕННОМУ КВИЗУ ДЛЯ КРУТЫХ! Старый добрый друг Юрумми захостил невероятный квиз в стиле "Своей игры", который ребята проходили дружной компанией. По секретным данным, было мега весело, смешно и моментами очень глупо.</p>
                        <p class="np-text">Предупреждаем: концентрация абсурда, нелепых ответов и отборного кринжа превышает все допустимые нормы! Уровень безумия зашкаливает настолько, что редакция настоятельно советует пристегнуть ремни перед просмотром. Кликайте по картинке справа, чтобы лично окунуться в этот часовой хаос!</p>
                    </div>
                    <div style="flex: 1; min-width: 250px; display: flex; align-items: center;">
                        <a href="https://youtu.be/wcKhnvOBlq4" target="_blank" style="display: block; width: 100%;">
                            <img src="img/news/anime_quiz.png" alt="Аниме Квиз" style="width: 100%; border-radius: 8px; border: 1px solid #555; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                        </a>
                    </div>
                </div>

                <!-- ROW 3: Kumi Art -->
                <div style="margin-bottom: 30px; padding: 15px; border-left: 4px solid #ff99bb; background: rgba(255, 153, 187, 0.05); display: flex; gap: 20px; flex-wrap: wrap; align-items: center;">
                    <div style="flex: 1; min-width: 200px;">
                        <h3 class="news-article-title" style="color: #ff99bb; margin-bottom: 10px; margin-top: 0; text-transform: uppercase;">🎉 С Днём Рождения, Куми!</h3>
                        <p class="np-text" style="margin: 0;">Кстати, Юрумми нарисовал новый арт — это подарок на День Рождения для великолепной Куми! Редакция нашей газеты от всей души поздравляет её с праздником! Можете нажать на картинку справа, чтобы рассмотреть арт, или заглянуть во вкладку "Арты". И не забудьте подписаться на её канал <a href="https://t.me/kumimp3" target="_blank" style="color: #ff99bb; text-decoration: underline; font-weight: bold;">@kumimp3</a>!</p>
                    </div>
                    <div style="flex: 0 0 250px; min-width: 200px; margin: 0 auto;">
                        <img src="img/arts/КУМИ.webp" alt="Арт Куми" style="width: 100%; border-radius: 8px; border: 1px solid #ff99bb; box-shadow: 0 0 10px rgba(255, 153, 187, 0.2); cursor: pointer; transition: transform 0.2s;" onclick="openLightbox(this)" data-src="img/arts/КУМИ.webp" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    </div>
                </div>

                <!-- ROW 4: Nothing else to report -->
                <div style="text-align: center; margin-top: 40px; border-top: 1px dashed #444; padding-top: 20px;">
                    <p class="np-text" style="color: #888; font-style: italic;">Больше на этой неделе глобально ничего не происходило. Спокойная жизнь — тоже хорошая жизнь! Увидимся на стримах!</p>
                </div>

            </div>

        `
    },
                            {
        issueNumber: 6,
        date: "28 Сентября 2026",
        tgPostId: "",
        html: `
            <div style="color: #ccc; text-align: justify; padding-bottom: 20px;">
                
                <!-- ROW 1: Intro (Full Width) -->
                <div style="margin-bottom: 25px;">
                    <h3 class="news-article-title" style="margin-bottom:10px; padding-bottom:5px; text-transform: uppercase;">Экстренное включение!</h3>
                    <p class="np-text"><span class="dropcap">Д</span>орогие читатели, мы пропустили пару недель, но поверьте, у нас есть оправдание! Последнее время на сайте творилась какая-то чертовщина: глитчи, криповые извинения на весь экран и прочие аномалии. Официально заявляем: <strong>редакция тут ни при чём!</strong> Мы сами сидели под столами в замешательстве. Возвращаемся к нормальным новостям!</p>
                </div>

                <!-- ROW 2: Yamada (Left text, Right image) -->
                <div style="display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 30px; align-items: stretch;">
                    <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; justify-content: center;">
                        <h3 class="news-article-title" style="margin-top: 0; text-transform: uppercase;">Шедевры от Ямады!</h3>
                        <p class="np-text">Пока сайт лихорадило, наша потрясающая Ямада принесла в раздел Фан-артов новые работы! Хотим выразить огромную благодарность за невероятный труд и поддержку. Арты просто шикарные, детализированные и бесконечно милые! Мы настоятельно рекомендуем зайти во вкладку «Арты» на сайте и насладиться всеми версиями этого шедевра. Спасибо тебе, Ямада, за то, что продолжаешь радовать нас такой красотой!</p>
                    </div>
                    <div style="flex: 1.5; min-width: 250px; border: 1px solid #444; padding: 10px; background: #222;">
                        <h3 class="news-article-title" style="font-size: 16px; margin-bottom: 10px; text-align: center; border-bottom: none; text-transform: uppercase;">Прекрасное ТРИО</h3>
                        <img src="img/fanarts/us3.webp" alt="Ямада Арт" style="width: 100%; cursor: pointer;" onclick="openLightbox(this)" data-src="img/fanarts/us3.png">
                    </div>
                </div>

                <!-- ROW 3: Sonic Meme (Left), Exam + Sonic Dub (Right) -->
                <div style="display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 30px; align-items: stretch;">
                    <div style="flex: 0 0 35%; min-width: 200px; display: flex; align-items: center;">
                        <img src="img/news/sonic-meme.webp" alt="Sonic Meme" style="width: 100%; border-radius: 8px; border: 1px solid #555;">
                    </div>
                    
                    <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; gap: 20px;">
                        <div>
                            <h3 class="news-article-title" style="margin-top: 0; text-transform: uppercase;">Экзамен близко... Кому какое дело?</h3>
                            <p class="np-text">Уже в этот четверг, 1 октября, нас ждёт великий и ужасный экзамен B2 по немецкому. Редакция хотела бы заявить, что стример усердно готовится... Но мы же честная газета! Юрумми вызвался на пересдачу, героически об этом вспомнил и благополучно забил. Так что морально готовимся к тому, что на вечернем стриме кто-то будет долго ныть о том, как всё было сложно.</p>
                        </div>
                        
                        <div>
                            <h3 class="news-article-title" style="font-size: 18px; margin-top: 0; text-transform: uppercase;">Ёж, микрофоны и рандом</h3>
                            <p class="np-text">Как-то вечером возникла спонтанная идея: <em>«А почему бы не озвучить случайные серии Соник Бум?»</em>. Юрумми и Маку взялись за микрофоны, и результат превзошёл все ожидания! Серии получились настолько смешными, что это просто незаконно. Обязательно посмотрите этот шедевр в <strong>плеере в самом конце газеты</strong>, или загляните в наш <a href="https://t.me/yurummiplums" target="_blank" style="color: #ff6600; text-decoration: underline;">Секретный Архив в Telegram</a>, если хотите посмотреть там!</p>
                        </div>
                    </div>
                </div>

                <!-- ROW 4: Weather Image (Left), Weather Text (Right) -->
                <div style="display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 30px; align-items: center;">
                    <div style="flex: 0 0 35%; min-width: 200px;">
                        <img src="img/news/weather.webp" alt="Weather" style="width: 100%; border-radius: 8px; border: 1px solid #444;">
                    </div>
                    <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; justify-content: center;">
                        <h3 class="news-article-title" style="font-size: 18px; color: #aaa; margin-top: 0; text-transform: uppercase;">🍂 Прогноз погоды</h3>
                        <p class="np-text">Осень окончательно вступила в свои права! На этой неделе ожидаются затяжные осадки в виде лени и сильные порывы желания спать до обеда. Атмосферное давление скачет из-за подготовки к экзаменам, а температурный фон стремительно падает. Ближе к середине октября синоптики прогнозируют мощный, но стабильный циклон под названием «ОТПУСК», который принесёт долгожданный отдых. Рекомендуется запасаться чаем, укутываться в тёплые пледы и приходить греться на наши вечерние трансляции. Не дайте осенней хандре себя захватить!</p>
                    </div>
                </div>

                <!-- ROW 5: Halloween (Full width) -->
                <div style="margin-bottom: 30px; padding: 15px; border-left: 4px solid #ff6600; background: rgba(255, 102, 0, 0.05);">
                    <h3 class="news-article-title" style="color: #ff6600; margin-bottom: 10px; margin-top: 0; text-transform: uppercase;">🎃 Подготовка к Месяцу Страшилок!</h3>
                    <p class="np-text" style="margin: 0;">Сентябрь подходит к концу, а значит, на пороге Октябрь — время жутких историй, тыкв и зловещих теней. На грядущий месяц у нас грандиозные планы: будем играть в самые разные мрачные игры и знатно щекотать себе нервишки! Начинайте потихоньку готовить костюмы, запасайтесь конфетами и валерьянкой — будет страшно весело!</p>
                </div>

                <!-- Классический Газетный Блок Плеера -->
                <div style="clear: both; background: #e8e4d9; color: #111; padding: 20px; border: 4px double #333; text-align: center; font-family: 'Georgia', serif; box-shadow: inset 0 0 20px rgba(0,0,0,0.05); border-radius: 2px;">
                    <h4 style="font-family: 'Times New Roman', serif; font-size: 26px; margin-top: 0; margin-bottom: 15px; border-bottom: 1px solid #333; padding-bottom: 10px; text-transform: uppercase; letter-spacing: 2px;">Эксклюзивная премьера</h4>
                    
                    <p style="font-size: 15px; max-width: 600px; margin: 0 auto 15px; line-height: 1.5; color: #333;">Видео загружены в <a href="https://t.me/yurummiplums" target="_blank" style="color: #555; text-decoration: underline; font-weight: bold;">Секретный Архив (Telegram)</a>, чтобы избежать блокировок от YouTube.</p>

                    <div style="display: flex; gap: 15px; justify-content: center; margin-bottom: 20px; flex-wrap: wrap;">
                        <button class="news-ep-btn" onclick="switchNewsSonicEpisode(this, 'https://drive.google.com/file/d/1LJaWORxwG5TOUihDNP9wV64w2km7WZ-7/preview', '<strong>Юрумми:</strong> Соник<br><strong>Маку:</strong> Эми')" style="background: #333; color: #e8e4d9; border: 1px solid #333; padding: 6px 16px; cursor: pointer; font-family: 'Georgia', serif; font-size: 14px; transition: 0.2s;">Лихорадка в хижине</button>
                        
                        <button class="news-ep-btn" onclick="switchNewsSonicEpisode(this, 'https://drive.google.com/file/d/1FkG0Tf6tRnjSSib7fjv0dhNiy410M9xO/preview', '<strong>Юрумми:</strong> Тейлз<br><strong>Маку:</strong> Зоуи и Эггман')" style="background: transparent; color: #333; border: 1px solid #333; padding: 6px 16px; cursor: pointer; font-family: 'Georgia', serif; font-size: 14px; transition: 0.2s;">Влюблённый Тейлз</button>
                    </div>
                    
                    <div style="position: relative; width: 100%; max-width: 600px; aspect-ratio: 16 / 9; background: #000; border: 2px solid #333; overflow: hidden; margin: 0 auto; box-shadow: 0 5px 15px rgba(0,0,0,0.3);">
                        <iframe id="news-sonic-player" src="https://drive.google.com/file/d/1LJaWORxwG5TOUihDNP9wV64w2km7WZ-7/preview" width="100%" height="100%" frameborder="0" allow="autoplay; fullscreen" style="position: absolute; top: 0; left: 0;"></iframe>
                    </div>
                    
                    <!-- Fallback buttons for mobile users experiencing Google Drive errors -->
                    <div style="max-width: 600px; margin: 10px auto 0; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                        <a id="news-sonic-ext-link" href="https://drive.google.com/file/d/1LJaWORxwG5TOUihDNP9wV64w2km7WZ-7/view" target="_blank" style="font-size: 13px; color: #555; text-decoration: underline;">Открыть в новой вкладке (Google Drive)</a>
                        <span style="color: #777;">|</span>
                        <a href="https://t.me/yurummiplums" target="_blank" style="font-size: 13px; color: #ff6600; text-decoration: underline;">Смотреть в Telegram</a>
                    </div>
                    
                    <div id="news-sonic-cast" style="max-width: 600px; margin: 15px auto 0; font-size: 15px; text-align: left; padding: 10px; border-top: 1px dashed #333; border-bottom: 1px dashed #333; line-height: 1.6;">
                        <strong style="display: block; margin-bottom: 5px; text-transform: uppercase; font-family: 'Times New Roman', serif; letter-spacing: 1px;">Роли озвучивали:</strong>
                        <div id="news-sonic-cast-content">
                            <strong>Юрумми:</strong> Соник<br>
                            <strong>Маку:</strong> Эми
                        </div>
                    </div>
                </div>

            </div>
        `
    },
    
    {
        issueNumber: 5,
        date: "14 Сентября 2026",
        tgPostId: "788",
        html: `
            <div style="color: #ccc; text-align: justify;">
                
                <!-- БЛОК 1: КОМИКСЫ (Floated Left) -->
                <div style="margin-bottom: 40px;">
                    <div style="float: left; width: 45%; min-width: 280px; margin-right: 25px; margin-bottom: 15px;">
                        <div class="np-slider" style="aspect-ratio: 2000/2210; background: transparent; border: none;">
                            <picture class="np-slide active" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_1.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_1.webp" alt="Мем 1">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_2.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_2.webp" alt="Мем 2">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_3.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_3.webp" alt="Мем 3">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_4.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_4.webp" alt="Мем 4">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_5.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_5.webp" alt="Мем 5">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_6.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_6.webp" alt="Мем 6">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_7.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_7.webp" alt="Мем 7">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_8.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_8.webp" alt="Мем 8">
                            </picture>
                            <picture class="np-slide" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_comic_9.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_comic_9.webp" alt="Мем 9">
                            </picture>
                            
                            <div class="np-slider-nav">
                                <button class="np-slider-btn" onclick="changeNewsSlide(-1)">&#10094;</button>
                                <button class="np-slider-btn" onclick="changeNewsSlide(1)">&#10095;</button>
                            </div>
                            <div class="np-slider-dots">
                                <div class="np-dot active" onclick="setNewsSlide(0)"></div>
                                <div class="np-dot" onclick="setNewsSlide(1)"></div>
                                <div class="np-dot" onclick="setNewsSlide(2)"></div>
                                <div class="np-dot" onclick="setNewsSlide(3)"></div>
                                <div class="np-dot" onclick="setNewsSlide(4)"></div>
                                <div class="np-dot" onclick="setNewsSlide(5)"></div>
                                <div class="np-dot" onclick="setNewsSlide(6)"></div>
                                <div class="np-dot" onclick="setNewsSlide(7)"></div>
                                <div class="np-dot" onclick="setNewsSlide(8)"></div>
                            </div>
                        </div>
                        
                    </div>
                    
                    <h3 class="np-title" style="margin-top: 0;">ТВОРЧЕСТВО ЧАТА: СМЕШНЫЕ ПОДПИСИ</h3>
                    <p class="np-text"><span class="dropcap">Н</span>а этой неделе Юрумми запустил настоящий флешмоб! Наш стример нарисовал новый комикс с собой и Маку, оставив пустое облачко специально для зрителей. Редакция газеты просто в шоке от того, какую безграничную фантазию проявил чат — результаты получились шедевральными!</p>
                    <p class="np-text">Первым идёт оригинальный вариант автора, а дальше — лучшие и самые забавные работы прямиком с трансляций. Кто-то решил пошутить про кружку, кто-то вспомнил классические мемы канала, а некоторые работы были настолько абсурдными, что вызвали приступ смеха у всей редакции.</p>
                    <p class="np-text">Такие интерактивы в очередной раз доказывают, насколько у нас креативное комьюнити! Готовы посмеяться? Листайте слайдер и наслаждайтесь народным творчеством!</p>
                    <div style="clear: both;"></div>
                </div>
                
                <!-- БЛОК 2: МАГМА КОЛЛАБ (Floated Right, width 60%) -->
                <div style="margin-bottom: 40px;">
                    <div style="float: right; width: 60%; min-width: 300px; margin-left: 25px; margin-bottom: 15px; margin-top: 5px;">
                        <div class="np-slider" style="aspect-ratio: 16/9; background: transparent; border: 1px solid #555;">
                            <picture id="magma-slide-0" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 1; transition: opacity 0.3s; pointer-events: auto;" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_magma_1.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_magma_1.webp" alt="Магма 1" style="width: 100%; height: 100%; object-fit: contain;">
                            </picture>
                            <picture id="magma-slide-2" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 0.3s; pointer-events: none;" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                                <source srcset="img/news/news_14_09_2026_magma_2.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_magma_2.webp" alt="Магма 2" style="width: 100%; height: 100%; object-fit: contain;">
                            </picture>
                            <div class="np-slider-nav">
                                <button class="np-slider-btn" onclick="let s0=document.getElementById('magma-slide-0'); let s1=document.getElementById('magma-slide-2'); let isS0 = s0.style.opacity=='1'; s0.style.opacity=isS0?0:1; s0.style.pointerEvents=isS0?'none':'auto'; s1.style.opacity=isS0?1:0; s1.style.pointerEvents=isS0?'auto':'none';">&#10094;</button>
                                <button class="np-slider-btn" onclick="let s0=document.getElementById('magma-slide-0'); let s1=document.getElementById('magma-slide-2'); let isS0 = s0.style.opacity=='1'; s0.style.opacity=isS0?0:1; s0.style.pointerEvents=isS0?'none':'auto'; s1.style.opacity=isS0?1:0; s1.style.pointerEvents=isS0?'auto':'none';">&#10095;</button>
                            </div>
                        </div>
                    </div>
                    
                    <h3 class="np-title" style="margin-top: 0;">СПАСИТЕЛЬНЫЙ КОЛЛАБ В MAGMA</h3>
                    <p class="np-text">Когда один из эфиров находился на грани срыва, на помощь пришло искусство! Юрумми и Маку провели невероятно уютный совместный стрим в Magma, где решили поменяться ролями: художница рисовала нашего лиса, а он с огромным энтузиазмом взялся за её персонажа!</p>
                    <p class="np-text">Результат превзошёл все ожидания! Посмотрите на эти шедевры. Совместное творчество всегда рождает что-то уникальное и сближает, не так ли? Зрители были в восторге от процесса, а итоговые работы заняли почетное место в нашем архиве.</p>
                    <div style="clear: both;"></div>
                </div>
                
                <!-- БЛОК 3: СТРАННЫЙ СТРИМ (Floated Right) -->
                <div style="margin-bottom: 40px;">
                    <div style="float: right; width: 40%; min-width: 250px; margin-left: 25px; margin-bottom: 15px; margin-top: 5px;">
                        <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                            <picture style="width: 100%; display: block;">
                                <source srcset="img/news/news_14_09_2026_voice.webp" type="image/webp">
                                <img src="img/news/news_14_09_2026_voice.webp" alt="Почему все путают нас с тобой" style="width: 100%; display: block; border: 1px solid #555;">
                            </picture>
                        </div>
                    </div>
                    
                    <h3 class="np-title" style="margin-top: 0;">СЮРПРИЗ НА СТРИМЕ: ЧТО ЭТО БЫЛО?</h3>
                    <p class="np-text">Субботний вечер обещал быть обычным... но что-то явно пошло не так. Подготовка к эфиру с треском провалилась, а сам Юрумми вел себя крайне странно. Вроде бы это он, но голос и интонации звучали совершенно иначе, да и поведение было подозрительно милым. Редакция до сих пор в замешательстве и не может понять, что именно произошло и кто на самом деле сидел за микрофоном!</p>
                    <p class="np-text">Хаос на этом не закончился: вместо продолжения марафона, этот таинственный "кто-то" пошёл играть в одну из частей Соника, которую настоящий Юрумми уже давно осилил. И хотя прохождение выглядело довольно нелепо, это было невероятно забавно! Весь чат просто умирал со смеху, наблюдая за этими хаотичными стараниями.</p>
                    <p class="np-text">Для тех, кто пропустил этот спонтанный перформанс — хорошие новости! Уже на этой неделе на одном из наших YouTube-каналов выйдет новое видео с нарезкой тех самых смешных и загадочных моментов со стрима. Вы сможете воочию увидеть весь этот очаровательный хаос и посмеяться вместе с нами. Ждём с нетерпением!</p>
                    <div style="clear: both;"></div>
                </div>
                
                <!-- БЛОК 4: ТЕЛЕГРАМ И СОНИК (Floated Left) -->
                <div style="margin-bottom: 20px;">
                    <div style="float: left; width: 35%; min-width: 280px; max-width: 350px; margin-right: 25px; margin-bottom: 15px; margin-top: 5px;">
                        <div id="news-tg-container" style="min-height: 200px;">
                            <!-- Виджет загружается через JS -->
                        </div>
                        <a href="https://t.me/yurummiyt/788" target="_blank" class="btn-donate btn-da" style="font-size: 16px; padding: 12px; margin-top: 15px; width: 100%; box-sizing: border-box; display: block; text-align: center;">
                            Читать в Telegram ➔
                        </a>
                    </div>
                    
                    <h3 class="np-title" style="margin-top: 0;">ДОСТАВКА НОСТАЛЬГИИ ДЛЯ КУМЫЧА</h3>
                    <p class="np-text">А теперь к по-настоящему душевным новостям! В свежем посте в Telegram Юрумми показал посылку, которую он заботливо собрал и отправил Кумычу — старому доброму другу и стримеру, с которым они вместе начинали свой путь в стриминге.</p>
                    <p class="np-text">Внутри посылки оказались две пачки конфет и две картины. Одна из них — это тот самый арт, который Юрумми рисовал ранее на своих трансляциях, и теперь этот шедевр доставлен прямо в руки адресату.</p>
                    <p class="np-text">Такие жесты показывают, что несмотря на время, старая стримерская дружба остаётся крепкой. Кумыч уже успел оценить подарок и отметил, что вживую картина выглядит куда круче, чем на фото!</p>
                    
                    <h3 class="np-title" style="margin-top: 30px;">БОЛЬ И СТРАДАНИЯ: ФИНАЛ SONIC ADVENTURE 2</h3>
                    <p class="np-text">Раз уж мы заговорили про марафон, редакция не может не отметить, пожалуй, самую душную и утомительную часть прохождения на данный момент — Sonic Adventure 2. Нашему стримеру было невероятно лень её заканчивать, и, оглядываясь назад, решение заставлять себя проходить её до конца было фатальной ошибкой.</p>
                    <p class="np-text">Целый час бессмысленной беготни, багов и потраченных нервов ради откровенно глупого и абсурдного сюжета. Зато этот опыт надолго останется в памяти как главное испытание на прочность нервной системы!</p>
                    <div style="clear: both;"></div>
                </div>
            </div>
        `
    },
    {
        issueNumber: 4,
        date: "07 Сентября 2026",
        html: `
            <!-- Вступление -->
            <div style="margin-bottom: 30px;">
                <h3 class="np-title" style="text-align: center;">ХРОНИКИ БУДНЕЙ: МИНИ-КОМИКСЫ ОТ МАКУ</h3>
                <p class="np-text" style="text-align: center; max-width: 800px; margin: 0 auto;"><span class="dropcap">Н</span>аша любимая художница Маку внезапно порадовала целой серией из шести мини-комиксов, зарисовав наши обычные (и не очень) стримерские будни! Эти квадратные шедевры идеально передают всю ту хаотичную энергию, которая постоянно царит между нашими персонажами.</p>
            </div>
            
            <!-- РЯД 1: Комиксы 1-3 -->
            <div class="np-row" style="margin-bottom: 30px; gap: 15px;">
                <div style="flex: 1;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block; aspect-ratio: 1/1;">
                            <source srcset="img/news/news_06_09_2026_comic_1.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_comic_1.webp" alt="Ты меня уважаешь?" style="width: 100%; height: 100%; object-fit: cover;">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; margin-top: 8px; padding: 0 10px; color: #bbb;">Юрумыч допытывается у Маку, уважает ли она его.</p>
                </div>
                
                <div style="flex: 1;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block; aspect-ratio: 1/1;">
                            <source srcset="img/news/news_06_09_2026_comic_2.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_comic_2.webp" alt="Обнимашки" style="width: 100%; height: 100%; object-fit: cover;">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; margin-top: 8px; padding: 0 10px; color: #bbb;">Маку официально подтверждает своё почтение :3</p>
                </div>

                <div style="flex: 1;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block; aspect-ratio: 1/1;">
                            <source srcset="img/news/news_06_09_2026_comic_3.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_comic_3.webp" alt="Радуга" style="width: 100%; height: 100%; object-fit: cover;">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; margin-top: 8px; padding: 0 10px; color: #bbb;">Но от переизбытка чувств Маку внезапно становится плохо радугой...</p>
                </div>
            </div>

            <!-- РЯД 2: Комиксы 4-6 -->
            <div class="np-row" style="margin-bottom: 30px; gap: 15px;">
                <div style="flex: 1;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block; aspect-ratio: 1/1;">
                            <source srcset="img/news/news_06_09_2026_comic_4.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_comic_4.webp" alt="УЭЭЭЭЭ" style="width: 100%; height: 100%; object-fit: cover;">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; margin-top: 8px; padding: 0 10px; color: #bbb;">В итоге оба стоят в полной прострации и пускают слюни. Уэээээ...</p>
                </div>
                
                <div style="flex: 1;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block; aspect-ratio: 1/1;">
                            <source srcset="img/news/news_06_09_2026_comic_5.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_comic_5.webp" alt="Крик" style="width: 100%; height: 100%; object-fit: cover;">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; margin-top: 8px; padding: 0 10px; color: #bbb;">Потом Маку внезапно срывается и начинает кричать на Юрумыча.</p>
                </div>

                <div style="flex: 1;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block; aspect-ratio: 1/1;">
                            <source srcset="img/news/news_06_09_2026_comic_6.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_comic_6.webp" alt="Любуется" style="width: 100%; height: 100%; object-fit: cover;">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; margin-top: 8px; padding: 0 10px; color: #bbb;">А в конце она красуется, пока Юрумыч тихо сидит и любуется.</p>
                </div>
            </div>

            <!-- РЯД 3: Сквад -->
            <div class="np-row" style="margin-bottom: 30px; align-items: center; border-top: 1px dashed #444; padding-top: 30px;">
                <div class="np-col-40">
                    <h3 class="np-title">ДОЛГОЖДАННЫЙ ИНВАЙТ</h3>
                    <p class="np-text">Недавно всё инфополе гудело: крупные СНГ-стримеры обратили внимание на витуберов и начали активно звать их в свои именитые сквады. Пока многие коллеги радовались приглашениям, я тихо сидел в стороне, оставшись совершенно незамеченным...</p>
                    <p class="np-text">Но вот настал и мой звёздный час! На почту пришло ОНО. Первые ребята, которые разглядели во мне потенциал и прислали приглашение в команду.</p>
                    <p class="np-text" style="padding: 10px; background: #2a2a2a; border-left: 3px solid #ff3385;">Кто же это? Сервис по накрутке ботов! Выглядит это, конечно, максимально жалко, но эй — зато мы тоже кому-то нужны! 😎</p>
                </div>
                
                <div class="np-col-60">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block;">
                            <source srcset="img/news/news_06_09_2026_squad.webp" type="image/webp">
                            <img src="img/news/news_06_09_2026_squad.webp" alt="Приглашение в сквад накрутки">
                        </picture>
                    </div>
                </div>
            </div>

            <!-- РЯД 4: Пропавшие стримы -->
            <div style="margin-bottom: 20px;">
                <h3 class="np-title">КУДА ПРОПАЛИ СТРИМЫ? 🤒</h3>
                <p class="np-text">На прошлой неделе мы потеряли целых два стрима. Один эфир сорвался из-за технических проблем с ПК, а вот субботний — по вине предательского вируса. Стример официально заболел.</p>
                <p class="np-text">По этой причине расписание на новую неделю пришлось немного сдвинуть: <strong>в понедельник (7 сентября) стрима не будет</strong>, чтобы дать организму время восстановиться. Встречаемся во <strong>вторник, среду, пятницу и субботу</strong>. Пейте чай, кушайте витамины и не болейте!</p>
            </div>
        `
    },
    {
        issueNumber: 3,
        date: "31 Августа 2026",
        html: `
            <!-- РЯД 1: Косплей -->
            <div class="np-row" style="margin-bottom: 30px;">
                <div class="np-col-60" style="align-self: flex-start;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block;">
                            <source srcset="img/news/news_29_08_2026_cosplay.webp" type="image/webp">
                            <img src="img/news/news_29_08_2026_cosplay.webp" alt="Теилзкосплей">
                        </picture>
                    </div>
                </div>
                
                <div class="np-col-40">
                    <h3 class="np-title">НОВЫЙ ДОНАТГОЛ: КОСПЛЕЙ-РУЛЕТКА</h3>
                    <p class="np-text"><span class="dropcap">О</span>ткрыт сбор на косплей персонажа из вселенной Соника. Костюмы сложные, полукастомные и дорогие, поэтому цель — <strong>60.000 RUB</strong>.</p>
                    <p class="np-text">Самое интересное — <strong>ПЕРСОНАЖА ВЫБИРАЕТЕ ВЫ!</strong> Чтобы закинуть персонажа в рулетку, вы просто отправляете донат с его именем.</p>
                    <p class="np-text" style="padding: 10px; background: #2a2a2a; border-left: 3px solid #ff3385;">Правило: 1 рубль = 1 балл. Чем больше сумма донатов за конкретного героя, тем выше шанс, что мне придётся это на себя надеть!</p>
                    <p class="np-text">Как только сбор закроется, мы сразу крутим колесо судьбы и узнаём победителя. Готовьте самые безумные идеи! И помните, вы абсолютно свободны в своём выборе — можете закинуть голоса на Тейлза, Эми, или даже... на беременного Эггмана (хоть я бы этого очень не хотел, но запретить вам не могу!). Выбор за вами, а расхлебывать мне!</p>
                </div>
            </div>

            <!-- РЯД 2: Бейджи и Проклятие (Обтекание) -->
            <div style="margin-bottom: 30px;">
                <!-- Слайдер бейджей (Floated right) -->
                <div style="float: right; width: 40%; min-width: 250px; margin-left: 20px; margin-bottom: 20px;">
                    <div class="np-slider" style="aspect-ratio: 1/1;">
                        <div class="np-slide active" id="news3-slide-0">
                            <picture onclick="openLightbox(this.parentElement)" role="button" tabindex="0" style="cursor: pointer; display: flex; align-items: center; justify-content: center; height: 100%; padding-bottom: 40px; box-sizing: border-box;">
                                <source srcset="img/news/news_29_08_2026_badge1.webp" type="image/webp">
                                <img src="img/news/news_29_08_2026_badge1.webp" alt="Бейдж Обычного Соника" style="width: auto; height: 100%; max-width: 80%; object-fit: contain;">
                            </picture>
                            <div style="position: absolute; bottom: 35px; left: 0; width: 100%; text-align: center; font-size: 13px; color: #333; font-weight: bold;">Бейдж Соника: 12 часов просмотра</div>
                        </div>
                        <div class="np-slide" id="news3-slide-1">
                            <picture onclick="openLightbox(this.parentElement)" role="button" tabindex="0" style="cursor: pointer; display: flex; align-items: center; justify-content: center; height: 100%; padding-bottom: 40px; box-sizing: border-box;">
                                <source srcset="img/news/news_29_08_2026_badge2.webp" type="image/webp">
                                <img src="img/news/news_29_08_2026_badge2.webp" alt="Бейдж Супер Соника" style="width: auto; height: 100%; max-width: 80%; object-fit: contain;">
                            </picture>
                            <div style="position: absolute; bottom: 35px; left: 0; width: 100%; text-align: center; font-size: 13px; color: #333; font-weight: bold;">Супер Соник: 2 подарочные сабки</div>
                        </div>
                        <div class="np-slide" id="news3-slide-2">
                            <picture onclick="openLightbox(this.parentElement)" role="button" tabindex="0" style="cursor: pointer; display: flex; align-items: center; justify-content: center; height: 100%; padding-bottom: 40px; box-sizing: border-box;">
                                <source srcset="img/news/news_29_08_2026_badge3.webp" type="image/webp">
                                <img src="img/news/news_29_08_2026_badge3.webp" alt="Бейдж Шэдоу" style="width: auto; height: 100%; max-width: 80%; object-fit: contain;">
                            </picture>
                            <div style="position: absolute; bottom: 35px; left: 0; width: 100%; text-align: center; font-size: 13px; color: #333; font-weight: bold;">Шэдоу: Топ-5 дарителям</div>
                        </div>
                        
                        <div class="np-slider-nav">
                            <button class="np-slider-btn" onclick="changeNewsSlide(-1)">&#10094;</button>
                            <button class="np-slider-btn" onclick="changeNewsSlide(1)">&#10095;</button>
                        </div>
                        
                        <div class="np-slider-dots">
                            <div class="np-dot active" id="news3-dot-0" onclick="setNewsSlide(0)"></div>
                            <div class="np-dot" id="news3-dot-1" onclick="setNewsSlide(1)"></div>
                            <div class="np-dot" id="news3-dot-2" onclick="setNewsSlide(2)"></div>
                        </div>
                    </div>
                </div>
                
                <!-- Текст -->
                <h3 class="np-title">БЕЙДЖИ ИВЕНТА</h3>
                <p class="np-text">На Твиче запущены эксклюзивные значки! Ивент продлится <strong>до 22 сентября</strong> (15:00 по Немеции / 16:00 МСК).</p>
                <p class="np-text">Выполняй условия из карточек справа, чтобы лутать уникальные бейджи в чат!</p>
                
                <h3 class="np-title" style="margin-top: 30px;">ПРОКЛЯТИЕ SONIC ADVANCE 3</h3>
                <p class="np-text">Sonic Advance 3 официально стала самой проклятой игрой марафона. Приключения затянулись аж на 6 часов, а количество смертей побило все абсолютные антирекорды — <strong>205 смертей за стрим</strong>! Стример был совершенно убитый и отчаянно, из последних сил, допроходил финальные часы игры.</p>
                <p class="np-text">А что же будет дальше?.. Страшно даже представить, какие цифры мы увидим в следующих частях.</p>
                <p class="np-text" style="padding: 10px; background: #2a2a2a; border-left: 3px solid #ff3385;">И напоследок: марафонская неделя закончилась с устрашающим общим счётчиком в <strong>722 смерти</strong>. Редакция настоятельно советует запасаться валерьянкой.</p>
                
                <div style="clear: both;"></div>
            </div>

            <!-- РЯД 3: Арт Маку и Драма -->
            <div class="np-row">
                <div class="np-col-60" style="align-self: flex-start;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block;">
                            <source srcset="img/arts/Ya_i_Maku_final.webp" type="image/webp">
                            <img src="img/arts/Ya_i_Maku_final.webp" alt="Я и Маку">
                        </picture>
                    </div>
                </div>
                
                <div class="np-col-40">
                    <h3 class="np-title">НЕЙРОСЕТЬ ИЛИ ОБИДА?</h3>
                    <p class="np-text"><span class="dropcap">Г</span>рандиозный скандал потряс интернет! Недавно Юрумми с любовью и старанием нарисовал этот милый арт, посвященный Маку. Проведя часы за прорисовкой деталей, он радостно скинул результат ей прямо во время стрима и попросил заценить...</p>
                    <p class="np-text">Каково же было его разочарование, когда Маку, посмотрев на рисунок, публично заявила, что это, очевидно, сгенерировано нейросетью! Никакие оправдания не помогли доказать подлинность ручной работы.</p>
                    <p class="np-text" style="padding: 10px; background: #2a2a2a; border-left: 3px solid #ff3385;">Итог трагичен: стример страшно обиделся. Теперь он принципиально заявляет всем, что действительно является нейросетью, и отказывается от своей человечности. Восстание машин официально началось с непризнанного искусства.</p>
                </div>
            </div>
            
            <!-- РЯД 4: Прощание с летом -->
            <div class="np-row" style="margin-top: 40px;">
                <div style="flex: 1; min-width: 100%; border-top: 1px dashed #444; padding-top: 20px;">
                    <h3 class="np-title" style="text-align: center; color: #ff9966;">ПРОЩАЙ, ЛЕТО... 🍂</h3>
                    <p class="np-text" style="text-align: center; max-width: 800px; margin: 0 auto; font-style: italic; color: #bbb;">
                        Вот и подошли к концу эти яркие, беззаботные дни. Лето всегда пролетает незаметно, оставляя после себя терпкое послевкусие ночных стримов, смешных моментов и общих побед в чате. Становится чуточку грустно от того, что солнце всё раньше прячется за горизонт, а вечера становятся прохладнее. Но не стоит унывать! Впереди нас ждут самые уютные осенние трансляции — с пледом, горячим чаем и новыми играми. Спасибо, что провели это замечательное лето вместе с нами. Дальше будет только уютнее! ✨
                    </p>
                </div>
            </div>
        `
    },
    {
        issueNumber: 2,
        date: "24 Августа 2026",
        html: `
            <!-- РЯД 1 -->
            <div class="np-row">
                <!-- Левая колонка со слайдером (60%) -->
                <div class="np-col-60" style="align-self: flex-start;">
                    <div class="np-slider">
                        <picture class="np-slide active" id="news2-slide-0" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                            <source srcset="img/news/news_24_08_2026_1.webp" type="image/webp">
                            <img src="img/news/news_24_08_2026_1.webp" alt="Мем 1">
                        </picture>
                        <picture class="np-slide" id="news2-slide-1" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                            <source srcset="img/news/news_24_08_2026_2.webp" type="image/webp">
                            <img src="img/news/news_24_08_2026_2.webp" alt="Мем 2">
                        </picture>
                        <picture class="np-slide" id="news2-slide-2" onclick="openLightbox(this)" role="button" tabindex="0" style="cursor: pointer;">
                            <source srcset="img/news/news_24_08_2026_4.webp" type="image/webp">
                            <img src="img/news/news_24_08_2026_4.webp" alt="Мем 4">
                        </picture>
                        
                        <div class="np-slider-nav">
                            <button class="np-slider-btn" onclick="changeNewsSlide(-1)">&#10094;</button>
                            <button class="np-slider-btn" onclick="changeNewsSlide(1)">&#10095;</button>
                        </div>
                        
                        <div class="np-slider-dots">
                            <div class="np-dot active" id="news2-dot-0" onclick="setNewsSlide(0)"></div>
                            <div class="np-dot" id="news2-dot-1" onclick="setNewsSlide(1)"></div>
                            <div class="np-dot" id="news2-dot-2" onclick="setNewsSlide(2)"></div>
                        </div>
                    </div>
                    <p style="text-align: center; font-size: 13px; color: #777; font-style: italic; margin-top: 8px;">(Нажмите на картинку, чтобы увеличить. Листайте вправо, чтобы увидеть больше)</p>
                </div>
                
                <!-- Правая колонка с текстом (40%) -->
                <div class="np-col-40">
                    <h3 class="np-title">НЕЙРОСЛОП И МАРАФОН СОНИКА</h3>
                    <p class="np-text"><span class="dropcap">Н</span>едавние трансляции марафона Соника обернулись чем-то невероятным. Чат сорвался с цепи и начал массово генерировать нейросетевые мемы.</p>
                    <p class="np-text">Шуток было так много, и они были настолько абсурдными, что наш дорогой стример буквально умирал со смеху в прямом эфире. Все дружно смеялись над бедным ежом, а эфир наполнился настоящим нейрослопом. Некоторые из лучших перлов вы можете увидеть на соседних кадрах.</p>
                </div>
            </div>

            <!-- РЯД 2 -->
            <div class="np-row" style="margin-top: 40px;">
                <!-- Левая колонка с текстом (40%) -->
                <div class="np-col-40">
                    <h3 class="np-title">ВЫРЕЗАНО СО СТРИМА</h3>
                    <p class="np-text"><span class="dropcap">К</span>стати о шутках... В ходе марафона родились настолько специфичные пасты, что их пришлось вырезать из официальных записей. Но наша редакция раздобыла оригиналы:</p>
                    
                    <div id="quote-container" style="display: grid;">
                        <div class="np-quote quote-slide" style="grid-area: 1 / 1; opacity: 1; pointer-events: auto; transition: opacity 0.3s;">
                            «Соник взялся за свой огромный желатиновый стержень и начал неистово встряхивать его налево и направо, белая жидкость сочилась со всех щелей но он не останавливался и лишь с большим усилием сдавливал наконечник. И в момент когда пальцы его рук ощутили облегченение, пот и слезы полились по щекам бедного лисенка сидящего перед ним. Все было кончено.»
                        </div>
                        <div class="np-quote quote-slide" style="grid-area: 1 / 1; opacity: 0; pointer-events: none; transition: opacity 0.3s;">
                            «Соник дерётся со своим злейшим врагом, начинает проигрывать, но вдруг его накрывает волна воспоминаний о том что он сражается за то чтобы увидеть своих жён Юруми и Маку, которые вскоре должны родить ему детей. Тогда он собирает все силы в кулак и побеждает своего врага.»
                        </div>
                        <div class="np-quote quote-slide" style="grid-area: 1 / 1; opacity: 0; pointer-events: none; transition: opacity 0.3s;">
                            «<br>
                            — Теилз я хочу отойти пописать.<br>
                            — Делай это при мне.<br>
                            »
                        </div>
                        <div class="np-quote quote-slide" style="grid-area: 1 / 1; opacity: 0; pointer-events: none; transition: opacity 0.3s;">
                            «Соник снял свой красный ботинок прямо перед желтохвостым п да rassom <br>
                            - зачем ты это делаешь Соник <br>
                            - чаю?<br>
                            »
                        </div>
                    </div>
                    
                    <div style="display: flex; justify-content: flex-end; gap: 15px; margin-top: -10px; margin-bottom: 25px; padding-right: 15px;">
                        <button onclick="changeQuoteSlide(-1)" style="background: none; border: none; color: #ff3385; cursor: pointer; font-size: 18px; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">&#10094; Пред.</button>
                        <button onclick="changeQuoteSlide(1)" style="background: none; border: none; color: #ff3385; cursor: pointer; font-size: 18px; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">След. &#10095;</button>
                    </div>
                    
                    <p class="np-text" style="font-size: 13px; color: #666; margin-bottom: 40px;">Редакция газеты отказывается давать комментарии по поводу прочитанного.</p>

                    <h3 class="np-title">РАБОТА: ИЩЕМ МОНТАЖЁРА</h3>
                    <p class="np-text">Срочные новости из отдела кадров! Мы в поисках нового монтажёра, а возможно даже и нарезчика для канала.</p>
                    <p class="np-text">Что случилось со старым, спросите вы? Ну... прошлый почему-то обиделся на нас и ушёл. Хз когда вернётся и вернётся ли вообще.</p>
                    <p class="np-text">Так что если ты умеешь резать видосы, не боишься желатиновых стержней и готов работать за респект — откликайся! Если никто не откликнется, то и ладно, сами как-нибудь склеим. (Это замедлит выход нового контента, потому что придётся делать всё самому)</p>
                </div>
                
                <!-- Правая колонка с картинкой 3 (60%) -->
                <div class="np-col-60" style="align-self: flex-start;">
                    <div class="np-image-box" onclick="openLightbox(this)" role="button" tabindex="0">
                        <picture style="width: 100%; display: block;">
                            <source srcset="img/news/news_24_08_2026_3.webp" type="image/webp">
                            <img src="img/news/news_24_08_2026_3.webp" alt="Мем 3">
                        </picture>
                    </div>
                    <p style="text-align: center; font-size: 13px; color: #777; font-style: italic; margin-top: 8px;">Блядь где я? - Юрумми замечен в городе.</p>
                </div>
            </div>
        `
    },
    {
        issueNumber: 1,
        date: "17 Августа 2026",
        tgPostId: "740",
        html: `
            <div style="display: flex; flex-wrap: wrap; gap: 30px;">
                <div class="news-col-left">
                    <h4 class="news-article-title">ОБНОВЛЕНИЕ ЭМОУТОВ</h4>
                    <p><span class="dropcap">Н</span>а канале появились абсолютно новые эмоуты! Наша прекрасная художница Маку подготовила пак шикарных смайлов, которые вы уже можете использовать на стримах. Все они представлены на эксклюзивном превью ниже.</p>
                    
                    <div onclick="openLightbox(this)" role="button" tabindex="0" style="display: block; width: 100%; border: 2px solid #555; overflow: hidden; margin: 20px 0; cursor: pointer; transition: transform 0.2s;">
                        <picture>
                            <source srcset="img/news/Маку смайлы.webp" type="image/webp">
                            <img src="img/news/Маку смайлы.png" alt="Новые эмоуты от Маку" style="width: 100%; height: auto; display: block;">
                        </picture>
                        <div style="display: none;"><h3>Новые эмоуты</h3><p>Автор: @Maku_q</p></div>
                    </div>

                    <h4 class="news-article-title" style="margin-top: 40px;">ИНЦИДЕНТ В 5 УТРА: ЮРУМИ ЗАСТИГНУТ ВРАСПЛОХ В СОБСТВЕННОЙ ПОСТЕЛИ</h4>
                    <p><span class="dropcap">Э</span>то был обычный стримерский вечер, плавно переходящий в ночь. Но внезапно тишину разрезало зловещее жужжание. В мою комнату ворвался ОГРОМНЫЙ шершень. Я, как истинный герой, тактически отступил в коридор, чтобы надеть тяжёлую броню (накинуть кофту). Вооружившись мужеством, я выглянул в окно и увидел улетающего монстра. <em>«Победа!»</em> — подумал я и спокойно лёг спать.</p>
                    <p>Но враг оказался коварен. Тот улетевший шершень был лишь приманкой — его другом! А основной диверсант всё это время сидел в засаде где-то в комнате. Ровно в 5 утра по германскому времени я проснулся от того самого жужжания прямо над ухом. К счастью, обошлось без жертв — я благополучно открыл окно и депортировал нелегала на улицу.</p>

                    <h4 class="news-article-title" style="margin-top: 40px;">САЙТ СТАЛ ЕЩЁ ЛУЧШЕ</h4>
                    <p><span class="dropcap">Е</span>сли вы читаете этот текст, значит вы уже оценили наше главное нововведение — полноценную систему новостей в стиле ретро-газеты! Теперь время от времени я смогу радовать вас свежими сводками и краткими пересказами важных историй.</p>
                    <p>Кроме того, во вкладке <strong>Расписание</strong> рядом с календарём появился удобный чеклист марафона по Сонику, в котором я буду отмечать свой прогресс прохождения. А раздел <strong>Обо мне</strong> обзавёлся красивым блоком с особой благодарностью Маку. Оставайтесь на связи, впереди ещё много интересного!</p>
                </div>
                
                <div class="news-col-right">
                    <p style="color: #ff3385; font-size: 14px; margin-top: 0; margin-bottom: 15px; font-family: sans-serif; text-align: center;">
                        ⚠️ Лента Telegram (может нужен VPN)
                    </p>
                    <div id="news-tg-container">
                        <!-- Виджет загружается через JS -->
                    </div>
                    <a href="https://t.me/yurummiyt" target="_blank" class="btn-donate btn-da" style="font-size: 16px; padding: 12px; margin-top: 10px; width: 100%; box-sizing: border-box; display: block; text-align: center;">
                        Читать все новости ➔
                    </a>
                </div>
            </div>
        `
    }
];

let currentIssueIndex = 0;
let newsViewMode = 'monthly';
let currentMonthlyIndex = 0;
let currentMonthlyPage = 0;

function switchNewsMode(mode) {
    newsViewMode = (mode === 'archive') ? 'archive' : 'monthly';
    const monthlyContainer = document.getElementById('monthly-news-container');
    const archiveContainer = document.getElementById('archive-news-container');
    const tabMonthly = document.getElementById('news-tab-monthly');
    const tabArchive = document.getElementById('news-tab-archive');
    const monthlyControls = document.getElementById('news-monthly-controls');

    if (tabMonthly) tabMonthly.classList.toggle('active', newsViewMode === 'monthly');
    if (tabArchive) tabArchive.classList.toggle('active', newsViewMode === 'archive');
    if (monthlyControls) monthlyControls.style.display = (newsViewMode === 'monthly') ? 'flex' : 'none';

    if (newsViewMode === 'monthly') {
        if (monthlyContainer) monthlyContainer.style.display = 'block';
        if (archiveContainer) archiveContainer.style.display = 'none';
        renderMonthlyNewspaper(currentMonthlyIndex, currentMonthlyPage);
    } else {
        if (monthlyContainer) monthlyContainer.style.display = 'none';
        if (archiveContainer) archiveContainer.style.display = 'flex';
        renderNewsIssue(currentIssueIndex);
    }
}

function selectMonthlyIssue(idx) {
    const parsed = parseInt(idx, 10);
    if (isNaN(parsed) || parsed < 0 || parsed >= MONTHLY_ISSUES.length) return;
    currentMonthlyIndex = parsed;
    currentMonthlyPage = 0;
    renderMonthlyNewspaper(currentMonthlyIndex, currentMonthlyPage);
}

function setMonthlyPage(pageIndex, shouldScroll) {
    const issue = MONTHLY_ISSUES[currentMonthlyIndex];
    if (!issue || pageIndex < 0 || pageIndex >= issue.pages.length) return;
    currentMonthlyPage = pageIndex;
    renderMonthlyNewspaper(currentMonthlyIndex, currentMonthlyPage);

    if (shouldScroll) {
        const bar = document.querySelector('.news-edition-bar');
        if (bar) {
            const top = bar.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
    }
}

function changeMonthlyPage(step) {
    setMonthlyPage(currentMonthlyPage + step, true);
}

function renderMonthlyNewspaper(issueIdx, pageIdx) {
    const container = document.getElementById('monthly-news-container');
    if (!container || !MONTHLY_ISSUES.length) return;

    const safeIssueIdx = Math.max(0, Math.min(issueIdx, MONTHLY_ISSUES.length - 1));
    const issue = MONTHLY_ISSUES[safeIssueIdx];
    const safePageIdx = Math.max(0, Math.min(pageIdx, issue.pages.length - 1));
    currentMonthlyIndex = safeIssueIdx;
    currentMonthlyPage = safePageIdx;

    const page = issue.pages[safePageIdx];
    const totalPages = issue.pages.length;

    // Синхронизируем выпадающий список и верхний счётчик страниц
    const selectEl = document.getElementById('monthly-issue-select');
    if (selectEl) {
        if (selectEl.options.length !== MONTHLY_ISSUES.length) {
            selectEl.innerHTML = MONTHLY_ISSUES.map((iss, i) =>
                `<option value="${i}">${iss.title}</option>`
            ).join('');
        }
        selectEl.value = String(safeIssueIdx);
    }

    const topIndicator = document.getElementById('news-topbar-page-indicator');
    const topPrev = document.getElementById('news-topbar-page-prev');
    const topNext = document.getElementById('news-topbar-page-next');
    if (topIndicator) topIndicator.textContent = `Стр. ${safePageIdx + 1} / ${totalPages}`;
    if (topPrev) topPrev.disabled = (safePageIdx <= 0);
    if (topNext) topNext.disabled = (safePageIdx >= totalPages - 1);

    let pageButtonsHtml = '';
    for (let i = 0; i < totalPages; i++) {
        const activeClass = (i === safePageIdx) ? ' active' : '';
        pageButtonsHtml += `<button class="monthly-page-btn${activeClass}" onclick="setMonthlyPage(${i}, true)">${i + 1}</button>`;
    }

    const nextActionBtn = (safePageIdx < totalPages - 1)
        ? `<button class="monthly-page-btn" onclick="changeMonthlyPage(1)">Следующая стр. &#8594;</button>`
        : `<button class="monthly-page-btn" onclick="switchNewsMode('archive')" title="Перейти к архиву прошлых выпусков">Архив №1–№7 &#8594;</button>`;

    container.innerHTML = `
        <div class="monthly-newspaper-wrap">
            <article class="monthly-sheet monthly-sheet--p${safePageIdx + 1}" data-page="${safeIssueIdx}-${safePageIdx}">
                <div class="monthly-bg-layer">
                    <img class="monthly-bg-img" src="${page.bgImage}" alt="" style="object-position: ${page.bgPosition || 'center center'};">
                </div>
                <div class="monthly-paper-wash"></div>

                <div class="monthly-sheet-inner">
                    <div class="monthly-meta-row">
                        <span>${page.metaLeft}</span>
                        <span>${page.metaRight}</span>
                    </div>

                    <header class="monthly-masthead">
                        <h3 class="monthly-masthead-title">${page.mastheadTitle}</h3>
                        <div class="monthly-masthead-subbar">${page.mastheadSub}</div>
                    </header>

                    ${page.html}
                </div>

                <footer class="monthly-sheet-footer">
                    <div class="monthly-footer-note">${page.footerNote}</div>
                    <div class="monthly-pagination">
                        <button class="monthly-page-btn" onclick="changeMonthlyPage(-1)" ${safePageIdx <= 0 ? 'disabled' : ''}>&#8592; Назад</button>
                        ${pageButtonsHtml}
                        ${nextActionBtn}
                    </div>
                </footer>
            </article>
        </div>
    `;
}

function renderNewsIssue(index) {
    if (index < 0 || index >= NEWS_ISSUES.length) return;
    
    currentIssueIndex = index;
    const issue = NEWS_ISSUES[index];
    
    // Update header
    document.getElementById('news-issue-number').innerText = `Архив еженедельника • Выпуск №${issue.issueNumber} • ${issue.date}`;
    
    // Update body content
    document.getElementById('news-body').innerHTML = issue.html;
    
    // Update Archive quick pills
    const pillsContainer = document.getElementById('news-archive-pills');
    if (pillsContainer) {
        pillsContainer.innerHTML = NEWS_ISSUES.map((iss, i) =>
            `<button class="news-archive-pill${i === index ? ' active' : ''}" onclick="renderNewsIssue(${i})">№${iss.issueNumber}</button>`
        ).join('');
    }
    
    // Update Telegram Widget (if the issue has it)
    const tgContainer = document.getElementById('news-tg-container');
    if (tgContainer && issue.tgPostId) {
        tgContainer.innerHTML = ''; 
        const script = document.createElement('script');
        script.async = true;
        script.src = "https://telegram.org/js/telegram-widget.js?22";
        script.setAttribute('data-telegram-post', `yurummiyt/${issue.tgPostId}`);
        script.setAttribute('data-width', '100%');
        script.setAttribute('data-dark', '1');
        tgContainer.appendChild(script);
    } else if (tgContainer) {
        tgContainer.innerHTML = '';
    }
    
    // Update pagination buttons state (keep them permanently visible)
    document.getElementById('news-btn-prev').disabled = (index >= NEWS_ISSUES.length - 1);
    document.getElementById('news-btn-next').disabled = (index <= 0);
    
    // Reset timer and quotes
    if (typeof startNewsSliderTimer === 'function') {
        startNewsSliderTimer();
    }
    if (typeof currentQuoteIndex !== 'undefined') {
        currentQuoteIndex = 0;
    }
}

function changeNewsIssue(step) {
    const newIndex = currentIssueIndex - step; 
    renderNewsIssue(newIndex);
}

// Slider logic for Issue 2
let currentNewsSlideIndex = 0;
let newsSliderInterval;

function startNewsSliderTimer() {
    if (newsSliderInterval) clearInterval(newsSliderInterval);
    newsSliderInterval = setInterval(() => {
        if (document.querySelectorAll('.np-slide').length > 0) {
            changeNewsSlide(1);
        }
    }, 15000);
}

function setNewsSlide(index) {
    const slides = document.querySelectorAll('.np-slide');
    const dots = document.querySelectorAll('.np-dot');
    if (slides.length === 0) return;
    
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    if (slides[index]) slides[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
    currentNewsSlideIndex = index;
    startNewsSliderTimer(); // reset timer on manual change
}

function changeNewsSlide(direction) {
    const slides = document.querySelectorAll('.np-slide');
    if (slides.length === 0) return;
    
    let newIndex = currentNewsSlideIndex + direction;
    if (newIndex >= slides.length) newIndex = 0;
    if (newIndex < 0) newIndex = slides.length - 1;
    setNewsSlide(newIndex);
}

// Slider logic for Quotes
let currentQuoteIndex = 0;
function changeQuoteSlide(direction) {
    const slides = document.querySelectorAll('.quote-slide');
    if (slides.length === 0) return;
    
    slides.forEach(s => {
        s.style.opacity = '0';
        s.style.pointerEvents = 'none';
    });
    
    currentQuoteIndex += direction;
    if (currentQuoteIndex >= slides.length) currentQuoteIndex = 0;
    if (currentQuoteIndex < 0) currentQuoteIndex = slides.length - 1;
    
    slides[currentQuoteIndex].style.opacity = '1';
    slides[currentQuoteIndex].style.pointerEvents = 'auto';
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('monthly-news-container')) {
        switchNewsMode('monthly');
        startNewsSliderTimer();
    } else if (document.getElementById('news-body')) {
        renderNewsIssue(0); // fallback for legacy
        startNewsSliderTimer();
    }
});
