'use strict';

const PHOTO_PATH = 'images/photo_2025-01-13_18-19-23 (2).jpg';
const WORD = 'bugfix';
const STORAGE_KEY = 'slava-new-year-2025-v2';

const gifts = [
  { id: 'time', label: 'Уроки вместе', value: '150+', short: 'уроков за всё время', color: '#cf5c59', ribbon: '#f1c466', title: 'Больше 150 уроков вместе', text: 'За всё время мы провели больше 150 уроков. Вопросы, объяснения, практика и маленькие победы — занятие за занятием ты собирал свой путь разработчика.', detail: [['Всего уроков', 'больше 150'], ['Формат', 'общение и практика'], ['Главный результат', 'новые знания']] },
  { id: 'projects', label: 'Твои проекты', value: '6 проектов', short: 'идеи обрели форму', color: '#26775e', ribbon: '#e7bc5e', title: 'Шесть идей стали проектами', text: 'Игры, боты, опросы и веб-приложения — за этими названиями стоят твои идеи и настоящая работа. Все шесть репозиториев стали частью нашего пути.', detail: [['lab_game', '8 799 строк'], ['surveys', '2 025 строк'], ['tg_bot', '719 строк'], ['webapp-', '795 строк'], ['cache', '292 строки'], ['bot_tg', '376 строк']] },
  { id: 'lines', label: 'Написано в проектах', value: '13 006', short: 'строк на пяти технологиях', color: '#d9a84e', ribbon: '#b84243', title: 'У этих строк есть автор', text: 'В шести проектах нашлось 13 006 строк на Python, HTML, CSS и JavaScript. SQL-команды живут внутри Python-кода и тоже стали частью этой работы.', detail: [['CSS', '4 963 строки'], ['Python', '3 194 строки'], ['JavaScript', '2 974 строки'], ['HTML', '1 875 строк'], ['Всего', '13 006 строк']] },
  { id: 'languages', label: 'Технологии', value: '5 языков', short: 'и это только начало', color: '#397b7a', ribbon: '#e3bf6c', title: 'Твой технологический рюкзак', text: 'Python, SQL, HTML, JavaScript и CSS — набор, который позволяет создать полноценный проект: от логики и базы данных до интерфейса и интерактивности.', detail: [['Backend', 'Python · SQL'], ['Frontend', 'HTML · JavaScript · CSS'], ['Проектов с этими технологиями', '6']] },
  { id: 'level', label: 'Главный результат', value: 'LEVEL UP', short: 'ты стал сильнее', color: '#a94e5e', ribbon: '#e8c86e', title: 'Самый важный итог не в цифрах', text: 'Ты пробовал новое, сталкивался с ошибками и продолжал. Именно так растёт разработчик. Пусть в новом году будет больше смелых идей и доведённых до конца проектов.', detail: [['Любознательность', '+100'], ['Упорство', '+100'], ['Новый год', 'новый уровень']] }
];

const stages = [
  { id: 'python', letter: 'b', title: 'Python', icon: 'Py', subtitle: 'Змеиная поляна', description: 'Копии, генераторы, декораторы и исключения.', questions: [
    { q: 'Что выведет код после изменения вложенного списка?', code: 'a = [1, [2, 3]]\nb = a.copy()\nb[1].append(4)\nprint(a[1])', options: ['[2, 3]', '[2, 3, 4]', '[1, 4]', 'Ошибку'], answer: 1, explain: 'copy() делает поверхностную копию: вложенный список остаётся общим для a и b.' },
    { q: 'Что появится в консоли?', code: 'def gen():\n    print("start")\n    yield 1\n    yield 2\n\ng = gen()\nprint(next(g))', options: ['Только 1', 'start, затем 1', 'start, затем 1 и 2', 'Ничего'], answer: 1, explain: 'Тело генератора запускается при первом next(): печатается start, затем возвращается 1.' },
    { q: 'Какой результат даст декоратор?', code: 'def repeat(fn):\n    def wrapper(x):\n        return fn(x) * 2\n    return wrapper\n\n@repeat\ndef word(x):\n    return x + "!"\n\nprint(word("go"))', options: ['go!go!', 'gogo!!', 'go!2', 'Ошибку'], answer: 0, explain: 'word("go") возвращает go!, а wrapper повторяет эту строку дважды.' },
    { q: 'Какой словарь будет в result?', code: 'result = {n: n * n for n in range(5) if n % 2}\nprint(result)', options: ['{0: 0, 2: 4, 4: 16}', '{1: 1, 2: 4, 3: 9}', '{1: 1, 3: 9}', '{1: 2, 3: 6}'], answer: 2, explain: 'Условие n % 2 пропускает только нечётные числа: 1 и 3.' },
    { q: 'Чему будет равен x?', code: 'try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    x = 5\nelse:\n    x = 7\nfinally:\n    x += 1\n\nprint(x)', options: ['5', '6', '7', '8'], answer: 1, explain: 'except присваивает 5, else пропускается, а finally всегда выполняется и добавляет 1.' }
  ]},
  { id: 'sql', letter: 'u', title: 'SQL', icon: 'DB', subtitle: 'База северных данных', description: 'JOIN, агрегация, подзапросы и транзакции.', questions: [
    { q: 'Как выбрать из таблицы projects только проекты на Python?', options: ['SELECT * FROM projects', 'SELECT * FROM projects WHERE language = \'Python\'', 'SELECT Python FROM projects', 'DELETE FROM projects WHERE language = \'Python\''], answer: 1, explain: 'WHERE оставляет только те строки, у которых значение language равно Python.' },
    { q: 'Как найти пользователей, у которых нет ни одного заказа?', options: ['SELECT u.id FROM users u LEFT JOIN orders o ON o.user_id=u.id WHERE o.id IS NULL', 'SELECT u.id FROM users u INNER JOIN orders o ON o.user_id=u.id', 'SELECT u.id FROM users u WHERE u.id = ANY orders', 'SELECT u.id FROM users u RIGHT JOIN orders o ON o.user_id=u.id WHERE u.id IS NOT NULL'], answer: 0, explain: 'LEFT JOIN сохраняет пользователей без совпадений, а o.id IS NULL находит именно их.' },
    { q: 'После LEFT JOIN нужно посчитать заказы каждого пользователя, включая ноль заказов. Какой вариант правильный?', code: 'SELECT u.id, /* агрегат */\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id', options: ['COUNT(*) считает только заказы', 'COUNT(o.id) вернёт 0 пользователю без заказов', 'SUM(o.id) всегда возвращает число заказов', 'COUNT(u.id) вернёт 0 пользователю без заказов'], answer: 1, explain: 'COUNT(o.id) игнорирует NULL из несуществующего заказа. COUNT(*) посчитал бы саму строку пользователя.' },
    { q: 'Как получить вторую по величине уникальную зарплату в PostgreSQL?', options: ['SELECT salary FROM employees ORDER BY salary ASC LIMIT 2', 'SELECT MAX(salary) FROM employees', 'SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1', 'SELECT salary FROM employees OFFSET 2'], answer: 2, explain: 'DISTINCT убирает повторы, сортировка идёт по убыванию, OFFSET 1 пропускает максимум.' },
    { q: 'Что окажется в таблице после выполнения транзакции?', code: 'BEGIN;\nINSERT INTO gifts(name) VALUES (\'Python\');\nROLLBACK;', options: ['Одна строка Python', 'Пустая таблица gifts', 'Две одинаковые строки', 'Ошибка коммита'], answer: 1, explain: 'ROLLBACK отменяет все изменения текущей транзакции, включая INSERT.' }
  ]},
  { id: 'ai', letter: 'g', title: 'Нейросети', icon: 'AI', subtitle: 'Лаборатория ИИ', description: 'Данные, обучение, генерация и проверка ответов.', questions: [
    { q: 'Что нужно модели для обучения с учителем?', options: ['Примеры с правильными ответами', 'Только название проекта', 'Пароль от базы данных', 'HTML-страница без данных'], answer: 0, explain: 'В обучении с учителем модель сравнивает свои предсказания с размеченными правильными ответами.' },
    { q: 'Зачем отделять тестовые данные от обучающих?', options: ['Чтобы модель работала быстрее', 'Чтобы проверить качество на примерах, которые модель не видела при обучении', 'Чтобы уменьшить размер файлов', 'Чтобы перевести текст в SQL'], answer: 1, explain: 'Тестовая выборка помогает честно оценить, как модель справляется с новыми данными.' },
    { q: 'Что делает нейросеть во время обучения?', options: ['Подбирает параметры, уменьшая ошибку', 'Запоминает HTML-теги', 'Всегда скачивает интернет', 'Создаёт Git-коммиты'], answer: 0, explain: 'Алгоритм обучения меняет веса модели так, чтобы ошибка предсказаний уменьшалась.' },
    { q: 'Как сделать ответы генеративной модели более предсказуемыми?', options: ['Увеличить temperature', 'Уменьшить temperature', 'Добавить больше эмодзи', 'Очистить оперативную память'], answer: 1, explain: 'Более низкая температура обычно делает выбор токенов стабильнее и предсказуемее.' },
    { q: 'Нейросеть уверенно назвала несуществующий факт. Как это называется и что делать?', options: ['Галлюцинация; проверить факт по источникам', 'Компиляция; запустить код ещё раз', 'Хеширование; изменить пароль', 'Рефакторинг; переименовать переменную'], answer: 0, explain: 'Модель может сгенерировать правдоподобную, но выдуманную информацию, поэтому факты нужно проверять.' }
  ]},
  { id: 'git', letter: 'f', title: 'Git & GitHub', icon: 'Git', subtitle: 'Репозиторий желаний', description: 'Коммиты, ветки, GitHub и конфликты.', questions: [
    { q: 'Что сохраняет git commit?', options: ['Новый снимок изменений в локальной истории', 'Проект сразу на GitHub', 'Только имя файла', 'Удалённую ветку без изменений'], answer: 0, explain: 'Коммит сохраняет снимок добавленных изменений локально; для отправки на GitHub нужен push.' },
    { q: 'Какая команда отправляет локальные коммиты в удалённый репозиторий?', options: ['git add', 'git push', 'git status', 'git clone'], answer: 1, explain: 'git push отправляет коммиты в удалённый репозиторий, например на GitHub.' },
    { q: 'Зачем создавать отдельную ветку для новой функции?', options: ['Чтобы разрабатывать её отдельно от основной версии', 'Чтобы удалить старый код', 'Чтобы отключить историю', 'Чтобы автоматически исправить ошибки'], answer: 0, explain: 'Ветка позволяет спокойно работать над функцией, а затем объединить готовые изменения с основной.' },
    { q: 'Что означает конфликт при слиянии веток?', options: ['Git удалил проект', 'Один и тот же участок изменён в разных версиях и нужно выбрать итоговый код', 'Интернет отключился навсегда', 'В репозитории закончились коммиты'], answer: 1, explain: 'При конфликте нужно вручную объединить изменения, убрать маркеры и добавить исправленный файл.' },
    { q: 'Что показывает команда git status?', options: ['Состояние файлов и текущей ветки', 'Скорость интернета', 'Список пользователей онлайн', 'Ошибки Python внутри программы'], answer: 0, explain: 'git status показывает изменённые, подготовленные и неотслеживаемые файлы, а также текущую ветку.' }
  ]},
  { id: 'web', letter: 'i', title: 'Веб', icon: '</>', subtitle: 'Сайт на северном полюсе', description: 'HTML, CSS, JavaScript и работа со страницей.', questions: [
    { q: 'Какой тег создаёт кликабельную кнопку?', options: ['<button>Нажми</button>', '<link>Нажми</link>', '<title>Нажми</title>', '<meta>Нажми</meta>'], answer: 0, explain: 'Для кнопки используется тег <button>, а его поведение можно настроить через JavaScript.' },
    { q: 'Как обратиться в CSS к элементу с классом gift?', code: '<div class="gift">Подарок</div>', options: ['#gift', '.gift', 'gift[]', '$gift'], answer: 1, explain: 'Точка перед именем обозначает селектор класса: .gift.' },
    { q: 'Что выведет этот JavaScript-код?', code: 'const gifts = 5;\nconsole.log(gifts + 1);', options: ['5', '6', '51', 'Ошибку'], answer: 1, explain: 'Оба значения являются числами, поэтому 5 + 1 = 6.' },
    { q: 'Как найти элемент с идентификатором tree?', options: ['document.querySelector("#tree")', 'document.querySelector(".tree")', 'document.findTree()', 'CSS.select("tree")'], answer: 0, explain: 'querySelector использует CSS-селекторы, а #tree обозначает элемент с id="tree".' },
    { q: 'Как преобразовать JSON-строку в JavaScript-объект?', options: ['JSON.makeObject(text)', 'JSON.stringify(text)', 'JSON.parse(text)', 'String.toJSON(text)'], answer: 2, explain: 'JSON.parse разбирает JSON-строку, а JSON.stringify выполняет обратное преобразование.' }
  ]},
  { id: 'logic', letter: 'x', title: 'Алгоритмы', icon: '01', subtitle: 'Пик багфикса', description: 'Поиск, сортировка, рекурсия и логика.', questions: [
    { q: 'В отсортированном массиве из 16 элементов ищем число бинарным поиском. Какое максимальное число сравнений понадобится?', options: ['16', '8', '4', '1'], answer: 2, explain: 'Область поиска каждый раз уменьшается вдвое: 16 → 8 → 4 → 2 → 1.' },
    { q: 'Какой элемент окажется в result?', code: 'numbers = [4, 8, 15, 16]\nresult = numbers[2]', options: ['4', '8', '15', '16'], answer: 2, explain: 'Индексация начинается с нуля: элемент с индексом 2 — третий, то есть 15.' },
    { q: 'Какой алгоритм на каждом шаге ищет минимальный элемент и ставит его в начало неотсортированной части?', options: ['Сортировка выбором', 'Бинарный поиск', 'Обход в глубину', 'Хеширование'], answer: 0, explain: 'Сортировка выбором последовательно выбирает минимум из оставшихся элементов.' },
    { q: 'Что обязательно нужно рекурсивной функции?', code: 'def countdown(n):\n    if n == 0:\n        return\n    print(n)\n    countdown(n - 1)', options: ['Условие остановки', 'Два вызова самой себя', 'Бесконечный цикл', 'Подключение к базе'], answer: 0, explain: 'Базовый случай останавливает рекурсию; здесь это условие n == 0.' },
    { q: 'При каких A и B выражение A AND B будет истинным?', options: ['Только когда оба значения истинны', 'Когда хотя бы одно истинно', 'Только когда оба ложны', 'Всегда'], answer: 0, explain: 'Логическое И истинно только при истинности обоих операндов.' }
  ]}
];

const achievements = [
  { id: 'first-gift', title: 'Первая лента', riddle: 'Всё начинается с ленты', hint: 'Каждый путь начинается с одной открытой коробки.', icon: '01' },
  { id: 'all-gifts', title: 'Полный комплект', riddle: 'Никого не забудь под ёлкой', hint: 'Под ёлкой не должно остаться закрытых коробок.', icon: '02' },
  { id: 'photo', title: 'Тот самый кадр', riddle: 'В хвое кто-то оставил воспоминание', hint: 'Один необычный шар на ёлке хранит воспоминание.', icon: '03' },
  { id: 'star', title: 'Звездочёт', riddle: 'Небо отвечает настойчивым пятью огнями', hint: 'Звезда любит настойчивых. Нажми на неё пять раз.', icon: '04' },
  { id: 'snowflake', title: 'Ловец снежинок', riddle: 'Поймай то, что блуждает и не тает', hint: 'За экраном блуждает одинокая снежинка. Поймай её.', icon: '05' },
  { id: 'typed', title: 'Своё имя', riddle: 'Пять клавиш зовут героя по имени', hint: 'Попробуй напечатать slava на клавиатуре вне полей ввода.', icon: '06' },
  { id: 'year', title: 'Архивариус', riddle: 'В конце пути год помнит больше', hint: 'Год в самом низу страницы помнит больше, чем кажется.', icon: '07' },
  { id: 'lights', title: 'Повелитель огней', riddle: 'Шесть букв разбудят ночные огни', hint: 'Собери секретное слово и запусти его.', icon: '08' },
  { id: 'expedition', title: 'Покоритель вершин', riddle: 'От первой поляны до самого пика', hint: 'Пройди все шесть этапов экспедиции.', icon: '09' },
  { id: 'finale', title: 'С Новым годом!', riddle: 'Последняя страница ждёт своего героя', hint: 'Когда останется один шаг, забери свой итог года.', icon: '10' }
];

const defaultState = () => ({ completedStages: [], openedGifts: [], achievements: [], lightsOn: false, starClicks: 0, sound: true });
let state = loadState();
let currentQuiz = null;
let typedBuffer = '';
let audioContext = null;
let musicTimer = null;
let nextNoteTime = 0;
let musicStep = 0;
let musicBeat = 0;

const $ = (selector) => document.querySelector(selector);
const modal = $('#modal');
const modalContent = $('#modal-content');

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultState(), ...saved };
  } catch {
    return defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* Progress still works for this visit. */ }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
}

function giftBox(gift) {
  return `<div class="gift-box" style="--gift-color:${gift.color};--ribbon:${gift.ribbon}" aria-hidden="true"><div class="box-bow"></div><div class="box-lid"></div><div class="box-base"></div></div>`;
}

function renderGifts() {
  $('#gift-grid').innerHTML = gifts.map((gift, index) => `
    <button class="gift-card ${state.openedGifts.includes(gift.id) ? 'opened' : ''}" data-gift="${gift.id}" aria-label="Открыть подарок: ${gift.label}">
      <span class="gift-number">0${index + 1} / 05</span><span class="gift-open">${state.openedGifts.includes(gift.id) ? '✓' : '↗'}</span>
      ${giftBox(gift)}
      <span class="gift-info"><small>${state.openedGifts.includes(gift.id) ? gift.label : 'Сюрприз внутри'}</small><b>${state.openedGifts.includes(gift.id) ? gift.value : '???'}</b><span>${state.openedGifts.includes(gift.id) ? gift.short : 'нажми, чтобы открыть'}</span></span>
    </button>`).join('');
  document.querySelectorAll('[data-gift]').forEach(button => button.addEventListener('click', () => openGift(button.dataset.gift)));
}

function renderQuest() {
  const completedCount = state.completedStages.length;
  $('#quest-map').innerHTML = stages.map((stage, index) => {
    const completed = state.completedStages.includes(stage.id);
    const available = index <= completedCount;
    const status = completed ? 'пройдено' : available ? 'доступно' : 'закрыто';
    return `<article class="quest-card ${completed ? 'completed' : available ? 'available' : 'locked'}">
      <div class="quest-top"><span class="quest-index">0${index + 1} · ${stage.subtitle}</span><span class="quest-topic-icon">${stage.icon}</span></div>
      <span class="quest-status">${status}</span>
      <h3>${stage.title}</h3><p>${stage.description}</p>
      <div class="quest-bottom"><button class="quest-action" data-stage="${stage.id}" ${available ? '' : 'disabled'}>${completed ? 'Пройти ещё раз' : available ? 'Начать этап ↗' : 'Сначала предыдущий этап'}</button><span class="quest-letter">${completed ? stage.letter.toUpperCase() : '?'}</span></div>
    </article>`;
  }).join('');
  document.querySelectorAll('[data-stage]').forEach(button => button.addEventListener('click', () => openStage(button.dataset.stage)));
  $('#magic-code').disabled = completedCount !== stages.length || state.lightsOn;
  $('#magic-submit').disabled = completedCount !== stages.length || state.lightsOn;
  if (state.lightsOn) {
    $('#magic-code').value = WORD;
    $('#code-hint').textContent = 'Магия запущена. Гирлянда сияет благодаря тебе.';
    $('#code-terminal').classList.add('success');
  } else if (completedCount === stages.length) {
    $('#code-hint').textContent = 'Все буквы собраны. Введи их по порядку в одно слово.';
  }
  document.body.classList.toggle('lights-on', state.lightsOn);
  $('#tree-message').innerHTML = state.lightsOn ? '<span class="tiny-bulb"></span> Магия активирована!' : '<span class="tiny-bulb"></span> Гирлянда пока спит';
}

function renderAchievements() {
  $('#achievement-grid').innerHTML = achievements.map(item => {
    const unlocked = state.achievements.includes(item.id);
    return `<article class="achievement-card ${unlocked ? 'unlocked' : ''}"><span class="achievement-percent">+4%</span><div class="achievement-medal">${unlocked ? '★' : item.icon}</div><h3>${unlocked ? item.title : item.riddle}</h3><p>${unlocked ? item.hint : 'Разгадай, чтобы открыть достижение.'}</p></article>`;
  }).join('');
  $('#achievement-count').textContent = state.achievements.length;
}

function renderWord() {
  $('#word-slots').innerHTML = stages.map((stage, index) => {
    const filled = state.completedStages.includes(stage.id);
    return `<span class="word-slot ${filled ? 'filled' : ''}" title="Этап ${index + 1}: ${stage.title}">${filled ? stage.letter.toUpperCase() : '·'}</span>`;
  }).join('');
}

function progress() {
  return Math.min(100, state.completedStages.length * 10 + state.achievements.length * 4);
}

function renderProgress() {
  const value = progress();
  $('#progress-label').textContent = `${value}%`;
  $('#progress-mini').textContent = value;
  $('#progress-ring').style.setProperty('--progress', `${value * 3.6}deg`);
  $('#mission-percent').textContent = `${value}%`;
}

function renderAll() {
  renderGifts();
  renderQuest();
  renderAchievements();
  renderWord();
  renderProgress();
  $('#snowflake-secret').classList.toggle('caught', state.achievements.includes('snowflake'));
  $('#sound-toggle').classList.toggle('enabled', state.sound);
  saveState();
}

function showModal(content) {
  modalContent.innerHTML = `<div class="modal-body">${content}</div>`;
  if (!modal.open) modal.showModal();
}

function closeModal() {
  modal.close();
  currentQuiz = null;
}

function openGift(id) {
  const gift = gifts.find(item => item.id === id);
  const firstOpen = !state.openedGifts.includes(id);
  if (firstOpen) state.openedGifts.push(id);
  playTone('gift');
  unlock('first-gift', false);
  if (state.openedGifts.length === gifts.length) unlock('all-gifts', false);
  renderAll();
  showModal(`<span class="modal-kicker">Подарок открыт · ${gift.label}</span><div class="gift-modal-art">${giftBox(gift)}</div><h2 class="modal-title">${gift.title}</h2><div class="modal-stat">${gift.value}</div><div class="modal-stat-label">${gift.short}</div><p class="modal-text">${gift.text}</p><ul class="stat-detail-list">${gift.detail.map(row => `<li><span>${row[0]}</span><b>${row[1]}</b></li>`).join('')}</ul><div class="modal-footer"><button class="button button-primary" data-close>Принято <span>✓</span></button></div>`);
  $('[data-close]').addEventListener('click', closeModal);
}

function openStage(id) {
  const stage = stages.find(item => item.id === id);
  const index = stages.indexOf(stage);
  if (index > state.completedStages.length) return;
  currentQuiz = { stage, question: 0, locked: false };
  showQuestion();
}

function showQuestion() {
  if (!currentQuiz) return;
  const { stage, question } = currentQuiz;
  const item = stage.questions[question];
  const letters = ['A', 'B', 'C', 'D'];
  showModal(`<span class="modal-kicker">Этап ${stages.indexOf(stage) + 1} / 6 · ${stage.subtitle}</span><div class="quiz-progress">${stage.questions.map((_, i) => `<i class="${i < question ? 'done' : i === question ? 'active' : ''}"></i>`).join('')}</div><h2 class="modal-title">${stage.title}</h2><p class="quiz-question">${escapeHtml(item.q)}</p>${item.code ? `<code class="code-question">${escapeHtml(item.code)}</code>` : ''}<div class="quiz-options">${item.options.map((option, i) => `<button class="quiz-option" data-answer="${i}"><b>${letters[i]}.</b> ${escapeHtml(option)}</button>`).join('')}</div><p class="quiz-feedback" id="quiz-feedback">Выбери один вариант ответа.</p>`);
  document.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click', () => checkAnswer(Number(button.dataset.answer), button)));
}

function checkAnswer(answer, button) {
  if (!currentQuiz || currentQuiz.locked) return;
  const { stage, question } = currentQuiz;
  const item = stage.questions[question];
  if (answer !== item.answer) {
    button.classList.add('wrong');
    $('#quiz-feedback').textContent = 'Почти! Попробуй ещё раз — ошибка тоже часть обучения.';
    $('#quiz-feedback').classList.add('error');
    playTone('error');
    setTimeout(() => button.classList.remove('wrong'), 450);
    return;
  }
  currentQuiz.locked = true;
  button.classList.add('correct');
  $('#quiz-feedback').classList.remove('error');
  $('#quiz-feedback').textContent = item.explain;
  playTone('correct');
  document.querySelectorAll('[data-answer]').forEach(option => { option.disabled = true; });
  setTimeout(() => {
    if (!currentQuiz) return;
    if (question + 1 < stage.questions.length) {
      currentQuiz.question += 1;
      currentQuiz.locked = false;
      showQuestion();
    } else {
      completeStage(stage);
    }
  }, 1300);
}

function completeStage(stage) {
  const firstCompletion = !state.completedStages.includes(stage.id);
  if (firstCompletion) state.completedStages.push(stage.id);
  if (state.completedStages.length === stages.length) unlock('expedition', false);
  renderAll();
  playTone('stage');
  confetti(35);
  showModal(`<div class="reward-text"><span class="modal-kicker">Этап пройден · +10%</span><div class="reward-letter">${stage.letter.toUpperCase()}</div><h2 class="modal-title">${firstCompletion ? 'Новая буква твоя!' : 'Знания закреплены!'}</h2><p class="modal-text">${stage.title} покорён. ${state.completedStages.length === 6 ? 'Все буквы собраны — пора запустить новогоднюю магию!' : `Собрано этапов: ${state.completedStages.length} из 6.`}</p><div class="modal-footer"><button class="button button-primary" id="next-stage">${state.completedStages.length === 6 ? 'К финальному коду' : 'Продолжить путь'} <span>↗</span></button></div></div>`);
  $('#next-stage').addEventListener('click', () => {
    closeModal();
    if (state.completedStages.length === 6) $('#code-terminal').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function activateLights(code) {
  if (code.trim().toLowerCase() !== WORD) {
    $('#code-hint').textContent = 'Код не сработал. Проверь порядок букв и попробуй снова.';
    playTone('error');
    return;
  }
  if (state.completedStages.length !== stages.length) return;
  state.lightsOn = true;
  unlock('lights', false);
  renderAll();
  playTone('win');
  confetti(130);
  showModal(`<div class="reward-text"><span class="modal-kicker">Код принят · bugfix</span><h2 class="modal-title">Ёлка сияет!<br>Экспедиция пройдена.</h2><p class="modal-text">Ты собрал слово, зажёг огни и прошёл 60% пути. Осталось найти все секреты и забрать главный итог.</p><div class="modal-footer"><button class="button button-gold" id="see-lights">Смотреть на огни <span>↗</span></button></div></div>`);
  $('#see-lights').addEventListener('click', () => { closeModal(); $('.tree-scene').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
}

function unlock(id, notify = true) {
  if (state.achievements.includes(id)) return;
  state.achievements.push(id);
  saveState();
  renderAchievements();
  renderProgress();
  if (notify) {
    const item = achievements.find(achievement => achievement.id === id);
    toast(item.title, item.hint);
    playTone('achievement');
  }
}

function toast(title, text) {
  const element = document.createElement('div');
  element.className = 'toast';
  element.innerHTML = `<div class="toast-icon">★</div><div><small>Достижение · +4%</small><b>${title}</b><p>${text}</p></div>`;
  $('#toast-region').append(element);
  setTimeout(() => element.remove(), 4500);
}

function showPhoto() {
  unlock('photo');
  showModal(`<span class="modal-kicker">Секрет найден · тот самый кадр</span><h2 class="modal-title">Вот он — герой года!</h2><p class="modal-text">За строками кода и закрытыми задачами всегда стоит живой человек. Слава, сохраним этот кадр в итогах года.</p><div class="photo-frame"><img src="${PHOTO_PATH}" alt="Слава в наушниках за своим рабочим местом"><div class="photo-caption"><span>SLAVA.EXE</span><span>АРХИВ ГОДА</span></div></div>`);
}

function showProgress() {
  const quest = state.completedStages.length * 10;
  const secrets = state.achievements.length * 4;
  showModal(`<span class="modal-kicker">Твой путь</span><h2 class="modal-title">Пройдено ${progress()}%</h2><p class="modal-text">Экспедиция даёт 60%, а десять достижений — оставшиеся 40%.</p><div class="progress-details"><div class="progress-row"><span>Экспедиция</span><div class="progress-track"><i style="width:${quest / 60 * 100}%"></i></div><b>${quest}%</b></div><div class="progress-row"><span>Достижения</span><div class="progress-track"><i style="width:${secrets / 40 * 100}%"></i></div><b>${secrets}%</b></div><div class="progress-row"><span>Весь урок</span><div class="progress-track"><i style="width:${progress()}%"></i></div><b>${progress()}%</b></div></div><ul class="stat-detail-list"><li><span>Этапов пройдено</span><b>${state.completedStages.length} / 6</b></li><li><span>Секретов найдено</span><b>${state.achievements.length} / 10</b></li><li><span>Подарков открыто</span><b>${state.openedGifts.length} / 5</b></li></ul>`);
}


function showFinale() {
  if (state.achievements.includes('finale')) {
    showCompletion();
    return;
  }
  const remaining = achievements.filter(item => item.id !== 'finale' && !state.achievements.includes(item.id));
  if (remaining.length) {
    showModal(`<span class="modal-kicker">Финал почти готов</span><h2 class="modal-title">Осталось секретов: ${remaining.length + 1}</h2><p class="modal-text">Собери остальные достижения, чтобы получить итог года. Подсказки ждут в разделе «Для самых внимательных».</p><div class="modal-footer"><button class="button button-primary" id="go-hints">К достижениям <span>↗</span></button></div>`);
    $('#go-hints').addEventListener('click', () => { closeModal(); $('#achievements').scrollIntoView({ behavior: 'smooth' }); });
    return;
  }
  unlock('finale');
  renderAll();
  playTone('win');
  confetti(180);
  showCompletion();
}

function showCompletion() {
  showModal(`<div class="completion-card"><span class="modal-kicker">Урок пройден на 100%</span><h2 class="modal-title">С Новым годом, Слава!</h2><p class="modal-text">Пусть в новом году будет меньше багов, больше смелых идей и всегда находится тот, кто поможет разобраться.</p><div class="finale-badge"><span>2025</span><small>100% COMPLETE</small><b>SLAVA</b></div><p class="modal-text"><b>Ты прошёл экспедицию, нашёл все секреты<br>и официально повысил свой уровень.</b></p><div class="modal-footer"><button class="button button-gold" data-finish>Ура! <span>↗</span></button></div></div>`);
  $('[data-finish]').addEventListener('click', closeModal);
}

function confirmReset() {
  showModal(`<span class="modal-kicker">Новое прохождение</span><h2 class="modal-title">Начать всё заново?</h2><p class="modal-text">Буквы, открытые подарки, достижения и огни на ёлке будут сброшены.</p><div class="modal-footer"><button class="button button-ghost" data-cancel>Остаться</button><button class="button button-primary" data-reset>Да, начать заново</button></div>`);
  $('[data-cancel]').addEventListener('click', closeModal);
  $('[data-reset]').addEventListener('click', () => {
    state = defaultState();
    typedBuffer = '';
    $('#magic-code').value = '';
    $('#code-hint').textContent = 'Пройди все шесть этапов, чтобы получить слово.';
    $('#code-terminal').classList.remove('success');
    closeModal();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const melody = [
  ['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1], ['E4', 1], ['E4', 2],
  ['E4', 1], ['G4', 1], ['C4', 1], ['D4', 1], ['E4', 4],
  ['F4', 1], ['F4', 1], ['F4', 1], ['F4', 1], ['F4', 1], ['E4', 1],
  ['E4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1],
  ['D4', 2], ['G4', 2], ['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1],
  ['E4', 1], ['E4', 2], ['E4', 1], ['G4', 1], ['C4', 1], ['D4', 1], ['E4', 4]
];
const noteFrequencies = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440 };
const bassNotes = ['C3', 'C3', 'F3', 'G3'];
const bassFrequencies = { C3: 130.81, F3: 174.61, G3: 196 };

function ensureAudio() {
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') audioContext.resume();
}

function musicNote(frequency, time, duration, volume, type = 'sine') {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume, time + .025);
  gain.gain.exponentialRampToValueAtTime(.001, time + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + duration + .03);
}

function scheduleMusic() {
  if (!state.sound || !audioContext) return;
  while (nextNoteTime < audioContext.currentTime + .8) {
    const [note, beats] = melody[musicStep];
    const duration = beats * .28;
    musicNote(noteFrequencies[note], nextNoteTime, Math.min(duration * 1.4, .85), .025, 'sine');
    musicNote(noteFrequencies[note] * 2, nextNoteTime, Math.min(duration, .4), .006, 'triangle');
    if (musicBeat % 4 === 0) {
      const bass = bassNotes[Math.floor(musicBeat / 8) % bassNotes.length];
      musicNote(bassFrequencies[bass], nextNoteTime, .85, .018, 'triangle');
    }
    nextNoteTime += duration;
    musicBeat += beats;
    musicStep = (musicStep + 1) % melody.length;
  }
}

function startMusic() {
  if (!state.sound || musicTimer !== null || document.hidden) return;
  try {
    ensureAudio();
    nextNoteTime = audioContext.currentTime + .08;
    scheduleMusic();
    musicTimer = setInterval(scheduleMusic, 200);
  } catch { /* Audio is optional. */ }
}

function stopMusic() {
  clearInterval(musicTimer);
  musicTimer = null;
}

function playTone(type) {
  if (!state.sound) return;
  try {
    ensureAudio();
    startMusic();
    const notes = type === 'error' ? [180, 140] : type === 'win' ? [523, 659, 784, 1047] : type === 'achievement' ? [660, 880, 1320] : type === 'correct' ? [523, 784] : type === 'stage' ? [440, 554, 659, 880] : [440, 554, 659];
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type === 'error' ? 'sawtooth' : type === 'achievement' ? 'triangle' : 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, audioContext.currentTime + index * .1);
      gain.gain.linearRampToValueAtTime(.09, audioContext.currentTime + index * .1 + .02);
      gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + index * .1 + .3);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(audioContext.currentTime + index * .1);
      oscillator.stop(audioContext.currentTime + index * .1 + .32);
    });
  } catch { /* Audio is optional. */ }
}

function confetti(count) {
  const container = $('#confetti');
  const colors = ['#f4c767', '#60d6a2', '#ec6c68', '#f2f4e9', '#79aee8'];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * .8}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 2}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    container.append(piece);
    setTimeout(() => piece.remove(), 5200);
  }
}

function makeGarland() {
  const colors = ['#f4c767', '#ec6c68', '#60d6a2', '#79aee8'];
  const addBulbs = (container, count, direction) => {
    for (let i = 0; i < count; i += 1) {
      const bulb = document.createElement('i');
      bulb.className = 'top-bulb';
      const position = (i + .5) / count * 100;
      if (direction === 'top' || direction === 'bottom') {
        bulb.style.left = `${position}%`;
        bulb.style.top = direction === 'top' ? `${14 + Math.sin(i / (count - 1) * Math.PI) * 7}px` : '7px';
      } else {
        bulb.style.top = `${position}%`;
        bulb.style.left = '7px';
      }
      bulb.style.setProperty('--bulb', colors[i % colors.length]);
      container.append(bulb);
    }
  };
  addBulbs($('#top-garland'), 38, 'top');
  for (const direction of ['left', 'right', 'bottom']) {
    const garland = document.createElement('div');
    garland.className = `perimeter-garland perimeter-${direction}`;
    garland.setAttribute('aria-hidden', 'true');
    document.body.append(garland);
    addBulbs(garland, direction === 'bottom' ? 38 : 24, direction);
  }
}

function makeSnow() {
  const container = $('#snow');
  for (let i = 0; i < 110; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${5 + Math.random() * 9}px`;
    flake.style.animationDuration = `${8 + Math.random() * 14}s`;
    flake.style.animationDelay = `${-Math.random() * 20}s`;
    container.append(flake);
  }
}

$('#modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeModal();
});
$('#code-form').addEventListener('submit', event => { event.preventDefault(); activateLights($('#magic-code').value); });
$('#photo-secret').addEventListener('click', showPhoto);
$('#tree-star').addEventListener('click', () => {
  state.starClicks += 1;
  saveState();
  if (state.starClicks >= 5) unlock('star');
  else {
    playTone('correct');
    const messages = ['Звезда заметила тебя…', 'Ещё немного…', 'Она начинает сиять…', 'Ещё одно нажатие…'];
    $('#tree-message').textContent = messages[Math.min(state.starClicks - 1, messages.length - 1)];
  }
});
$('#snowflake-secret').addEventListener('click', () => { unlock('snowflake'); $('#snowflake-secret').classList.add('caught'); });
$('#year-secret').addEventListener('click', () => unlock('year'));
$('#progress-button').addEventListener('click', showProgress);
$('#finale-button').addEventListener('click', showFinale);
$('#reset-button').addEventListener('click', confirmReset);
$('#sound-toggle').addEventListener('click', () => {
  state.sound = !state.sound;
  $('#sound-toggle').classList.toggle('enabled', state.sound);
  $('#sound-toggle').setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
  saveState();
  if (state.sound) playTone('correct');
  else stopMusic();
});
document.addEventListener('pointerdown', () => {
  if (state.sound) startMusic();
}, { once: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopMusic();
  else if (state.sound) startMusic();
});
document.addEventListener('keydown', event => {
  if (event.target.matches('input, textarea') || modal.open || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key.length !== 1) return;
  typedBuffer = (typedBuffer + event.key.toLowerCase()).slice(-10);
  if (typedBuffer.endsWith('slava')) { unlock('typed'); typedBuffer = ''; }
});

makeGarland();
makeSnow();
renderAll();
$('#sound-toggle').setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
