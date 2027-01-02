/**
 * data.js — Все данные сайта в одном месте.
 * Чтобы добавить слайд или стрим — редактируй только этот файл.
 */

// ============================================================
//  СЛАЙДЕР
//  badgeStyle: 'yellow' | 'green' | 'pink' | 'none'
//  url: '' — слайд без ссылки (не кликабельный)
// ============================================================
// ============================================================
//  ФЛАГ АКТИВАЦИИ МЕДИА-ХАБА ("🎮 ИГРОВАЯ")
//  false = на официальном сайте кнопка и слайд скрыты до команды со стрима (видны локально или с ?preview=1)
//  true = активировано у всех зрителей на сайте
// ============================================================
const IS_MEDIA_HUB_ACTIVE = true;

const isMediaHubVisible = (typeof window !== 'undefined') && (
    IS_MEDIA_HUB_ACTIVE ||
    window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1' || 
    window.location.protocol === 'file:' || 
    (window.location.search && window.location.search.includes('preview'))
);

const ALL_SLIDES = [
    {
        file: 'img/fanarts/FurummiSDR.webp',
        badgeStyle: 'pink',
        badgeText: '🎂 ФАН-АРТ',
        textMain: 'С Днём Рождения!',
        authorPrefix: '💖',
        textAuthor: '@kumqch3d',
        url: '#arts'
    },
    {
        file: 'img/fanarts/Ямада поздравление.webp',
        badgeStyle: 'pink',
        badgeText: '🎂 ФАН-АРТ',
        textMain: 'Happy Birthday!',
        authorPrefix: '💖',
        textAuthor: '@yamada_ai',
        url: '#arts'
    },
    {
        file: 'img/fanarts/Холу арт с др.webp',
        badgeStyle: 'pink',
        badgeText: '🎂 ФАН-АРТ',
        textMain: 'С Днём Рождения!',
        authorPrefix: '💖',
        textAuthor: '@Holu___',
        url: '#arts'
    },
    {
        file: 'img/fanarts/сплю с синеманролом блюр.webp',
        badgeStyle: 'pink',
        badgeText: '🎨 ФАН-АРТ',
        textMain: 'Сонный Юрумми',
        authorPrefix: '💖',
        textAuthor: '@Maku_q',
        url: 'https://t.me/maku_qq'
    },
    {
        file: 'img/arts/Тутр др 0.1.webp',
        badgeStyle: 'pink',
        badgeText: '🎨 АРТ',
        textMain: 'Подарок на ДР для Тутр',
        authorPrefix: '🎁',
        textAuthor: 'Подарок на ДР',
        url: '#arts'
    },
    {
        file: 'img/fanarts/Школьница.webp',
        badgeStyle: 'pink',
        badgeText: '🎨 ФАН-АРТ',
        textMain: 'Школьница',
        authorPrefix: '💖',
        textAuthor: '@Maku_q',
        url: 'https://t.me/maku_qq'
    },
    {
        file: 'img/arts/ХИКИ МАЯК 0.1.webp',
        badgeStyle: 'pink',
        badgeText: '🎨 АРТ',
        textMain: 'Арт для Хики',
        authorPrefix: '🎁',
        textAuthor: 'Подарок на ДР',
        url: '#arts'
    },
    {
        file: 'img/arts/Холууу снег 3.0.webp',
        badgeStyle: 'pink',
        badgeText: '❄️ АРТ',
        textMain: 'Арт для Холу',
        authorPrefix: '🎨',
        textAuthor: 'Зимний арт',
        url: '#arts'
    },
    {
        file: 'img/arts/Юрумми хеллоуин финал.webp',
        badgeStyle: 'pink',
        badgeText: '🎃 АРТ',
        textMain: 'Косплей на Алису в стране чудес',
        textAuthor: 'К Хеллоуину',
        url: '#arts'
    },
    {
        file: 'img/slider/yurummi_maid_arcade.jpg',
        badgeStyle: 'pink',
        badgeText: '🎮 ИГРОВАЯ',
        textMain: 'ИГРОВАЯ & МЕДИАТЕКА: 320+ Игр, Аниме, Фильмы и Рандомайзер',
        textAuthor: 'Заглянуть в комнату ➔',
        authorPrefix: '✨',
        url: 'stats.html',
        target: '_self',
        isMediaHubSlide: true
    },
    {
        file: 'img/news/anime_quiz.png',
        badgeStyle: 'pink',
        badgeText: 'НОВОЕ ВИДЕО',
        textMain: 'СВОЯ ИГРА: АНИМЕ КВИЗ',
        textAuthor: 'Юрумми+',
        url: 'https://youtu.be/wcKhnvOBlq4'
    },
    {
        file: 'img/arts/КУМИ.webp',
        badgeStyle: 'pink',
        badgeText: '💖 АРТ',
        textMain: 'С Днём Рождения, Куми!',
        textAuthor: '@kumimp3',
        url: 'https://t.me/kumimp3'
    },
    {
        file: 'img/fanarts/Широк фан арт от ямады.jpg',
        badgeStyle: 'pink',
        badgeText: 'ФАН-АРТ',
        textMain: 'Фан арт от ямады',
        textAuthor: '',
        url: ''
    },
    {
        file: 'img/slider/durdom.png',
        badgeStyle: 'pink',
        badgeText: '🎥 ВИДЕО',
        textMain: 'Новое видео на канале!',
        textAuthor: 'YouTube',
        url: 'https://youtu.be/LHvpBAOjHys?si=9j_AK5zFEFE1t0kt'
    },
    {
        file: 'img/arts/Ya_i_Maku_final.webp',
        badgeStyle: 'pink',
        badgeText: '💖 АРТ',
        textMain: 'Я и Маку',
        textAuthor: '@yurummi',
        url: ''
    },
    {
        file: 'img/fanarts/mmr_abuser_sketch.webp',
        badgeStyle: 'pink',
        badgeText: '💖 АРТ',
        textMain: 'Фан арт',
        textAuthor: '@mmr_abuser',
        url: ''
    },
    {
        file: 'img/sketches/Соник.webp',
        badgeStyle: 'green',
        badgeText: 'ИВЕНТ',
        textMain: 'Соник',
        textAuthor: 'Марафон',
        url: 'https://t.me/yurummiyt/740'
    },
    {
        file: 'img/arts/Фарочан ФИНАЛЛ.webp',
        badgeStyle: 'pink',
        badgeText: '💖 АРТ',
        textMain: 'Фарочан',
        textAuthor: '@yurummi',
        url: 'https://t.me/yurummiyt/728'
    },
    {
        file: 'img/slider/Ютубоснова.webp',
        badgeStyle: 'none',
        badgeText: '',
        textMain: 'Новый YouTube канал',
        textAuthor: '',
        url: 'https://www.youtube.com/@itsYurummi?sub_confirmation=1'
    }
];

// Если хаб ещё не анонсирован публично, скрываем промо-слайд на живом сайте
const SLIDES_DATA = isMediaHubVisible ? ALL_SLIDES : ALL_SLIDES.filter(s => !s.isMediaHubSlide);

// ============================================================
//  РАСПИСАНИЕ СТРИМОВ
//
//  Разовые события:
//    date       — 'YYYY-MM-DD'
//    time       — строка с временем, например '19:00' или '±20:00'
//    text       — название события
//    isSpecial  — true → розовая плашка (особый стрим)
//    isArt      — true → ячейка "рисование" (органическая форма)
//    isExam     — true → паника-режим (красный глитч)
//    isNoir     — true → стиль стикера/заметки
//    isGlitch     — true → фиолетовый портал
//    isBirthday   — true → праздничный тортик со свечками (День Рождения)
//    isTimeGlitch — true → время неизвестно, цифры постоянно меняются и глитчат
//    isCanceled   — true → серая ячейка с пометкой "ОТМЕНЕН"
//
//  Периодические события (несколько дней подряд):
//    startDate  — 'YYYY-MM-DD'
//    endDate    — 'YYYY-MM-DD'
//    text       — название
//    type       — 'vacation' | 'marathon'
// ============================================================
const STREAMS_LIST = [
    { date: '2026-05-29', time: '19:00',   text: 'Стрим возвращение',   isSpecial: false, isCanceled: false },
    { date: '2026-05-31', time: '15:00',   text: 'Крафт коробки',       isSpecial: true,  isCanceled: false },
    { date: '2026-06-02', time: '19:00',   text: 'Стрим',               isSpecial: false, isCanceled: true  },
    { date: '2026-06-05', time: '19:00',   text: 'Костюм горничной',    isSpecial: true,  isCanceled: false },
    { date: '2026-06-09', time: '20:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-12', time: '19:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-17', time: '20:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-19', time: '19:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-20', time: '19:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-23', time: '20:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-25', time: '20:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-06-30', time: '20:00',   text: 'Стрим',               isSpecial: false, isCanceled: true  },
    { date: '2026-07-01', time: '20:00',   text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-07-03', time: '±19:30',  text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-07-04', time: '',        text: 'Стрим',               isSpecial: false, isCanceled: true  },
    { date: '2026-07-19', time: '±19:30',  text: 'Стрим',               isSpecial: false, isCanceled: true  },
    { date: '2026-07-21', time: '19:00',   text: 'Рисование',           isArt: true,      isCanceled: true  },
    { date: '2026-07-24', time: '',        text: 'ЭКЗАМЕН',             isExam: true                        },
    { date: '2026-07-28', time: '±19:30',  text: 'Рисование',           isArt: true,      isCanceled: false },
    { date: '2026-07-29', time: '±19:30',  text: 'Рисование',           isArt: true,      isCanceled: false },
    { date: '2026-07-31', time: '±19:30',  text: 'Рисование',           isArt: true,      isCanceled: false },
    { date: '2026-08-01', time: '±20:00',  text: 'Рисование',           isArt: true,      isCanceled: false },
    { date: '2026-08-04', time: '±20:00',  text: 'Рисование',           isArt: true,      isCanceled: false },
    { date: '2026-08-07', time: '±20:00',  text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-08-09', time: '±20:00',  text: 'Рисование',           isArt: true,      isCanceled: false },
    { date: '2026-08-11', time: '±20:00',  text: 'Стрим',               isSpecial: false, isCanceled: false },
    { date: '2026-08-14', time: '±20:00',  text: 'Стрим',               isSpecial: false, isCanceled: true },
    { date: '2026-08-15', time: '±20:00',  text: 'Стрим',               isSpecial: false, isCanceled: false },
    

    // Соник Марафон — Пн/Вт/Ср + Пт/Сб до конца августа
    { date: '2026-08-17', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-18', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: true },
    { date: '2026-08-19', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-21', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-22', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-24', time: '15:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-25', time: '15:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-26', time: '15:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-28', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-29', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-08-31', time: '15:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-09-01', time: '15:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-09-02', time: '15:00', text: 'Соник', isSonic: true, isCanceled: true },
    { date: '2026-09-04', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-09-05', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: true },
    { date: '2026-09-07', time: '15:00', text: 'Рисование', isArt: true, isCanceled: false },
    { date: '2026-09-08', time: '15:00', text: 'Соник', isSonic: true, isCanceled: true },
    { date: '2026-09-09', time: '15:00', text: 'Соник', isSonic: true, isCanceled: true },
    { date: '2026-09-11', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-09-12', time: '±20:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-09-14', time: '15:00', text: 'Соник', isSonic: true, isCanceled: false },
    { date: '2026-09-15', time: '15:15', text: 'Рисование', isArt: true, isCanceled: false },
    { date: '2026-09-16', time: '20:00', text: 'Рисование', isArt: true, isCanceled: false },


    { date: '2026-09-29', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-10-01', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },

    { date: '2026-10-06', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-10-09', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
        { date: '2026-10-20', time: '20:00', text: 'Стрим возвращение 🔥', isSpecial: true, isCanceled: false },
    { date: '2026-10-23', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-10-24', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-10-27', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-10-31', time: '20:00', text: 'Хэллоуинский стрим 🎃👻', isSpecial: true, isCanceled: false },

    // Ноябрь 2026
    { date: '2026-11-26', time: '20:00', text: 'Тестовый стрим', isSpecial: true, isCanceled: false },
    { date: '2026-11-29', time: '03:00', text: 'Стрим', isSpecial: false, isCanceled: false },

    // Декабрь 2026 (Вт, Сб — 20:00; Чт — 10:00)
    { date: '2026-12-01', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-12-03', time: '10:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-12-08', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-12-10', time: '10:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2026-12-22', time: '18:00', text: 'ДР 🎂', isBirthday: true, isCanceled: false },
    { date: '2026-12-30', time: '20:00', text: 'Предновогодний стрим 🎄', isSpecial: true, isCanceled: false },

    // Январь 2027 (Вт, Сб — 20:00; Чт — 10:00)
    { date: '2027-01-02', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2027-01-05', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2027-01-07', time: '10:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2027-01-12', time: '20:00', text: 'Стрим', isSpecial: false, isCanceled: false },
    { date: '2027-01-14', time: '10:00', text: 'Стрим', isSpecial: false, isCanceled: false },

    // Периодические события
    { startDate: '2026-07-06', endDate: '2026-07-17', text: 'ОТПУСК 🌴', type: 'vacation' },
    { startDate: '2026-10-10', endDate: '2026-10-17', text: 'Отпуск 🍁', type: 'vacation' },
];

if (typeof window !== 'undefined') {
    window.STREAMS_LIST = STREAMS_LIST;
    window.SLIDES_DATA = SLIDES_DATA;
}
