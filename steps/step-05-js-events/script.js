/* Шаг 05 · дни, избранное, таймер. Контракт — в README.md.
 * Перенеси сюда свой renderDay из шага 4 (данные SCHEDULE уже подключены в index.html). */

var FAV_KEY = 'kitis-de:fav';
var GROUP = 'ИСр24-1';

function renderDay(dayIndex) {
  var day = SCHEDULE.days[dayIndex];
  if (!day || !day.lessons.length) {
    document.getElementById('app').innerHTML = '<h2 class="day-title">' + "Пар нет" + '</h2>';
    return;
  }

  var cards = day.lessons.map(function (l) {
    var room = l.room === null ? 'Дистант' : 'ауд. ' + l.room;
    return '<div class="lesson-card" style="--subject-color:' + l.color + ';">' +
      '<span class="lesson-num">' + l.badge + '</span>' +
      '<div><div class="lesson-subject">' + l.subject + '</div>' +
      '<div class="lesson-meta">' + l.start + '–' + l.end + ' · ' + l.teacher + ' · ' + room + '</div></div>' +
      '</div>';
  }).join('');

  document.getElementById('app').innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

// 2
function selectDay(i) {
    const bts = document.querySelectorAll(".day-btn");
    bts.forEach(function(bt, j) {
        if (Number(i) === j) {
            bt.classList.add("active");
        } else {
            bt.classList.remove("active");
        }
    });
    //bts[i].classList.add("active");
    renderDay(i);
}

// 4 favs
function updateFav(isNotOnLoad) {
    if (isNotOnLoad) {
        if (localStorage[FAV_KEY] === GROUP) {
            localStorage.removeItem(FAV_KEY);
        } else {
            localStorage.setItem(FAV_KEY, GROUP);
        }
    }
    const toggle = localStorage[FAV_KEY] === GROUP ? true : false;
    bt.setAttribute("aria-pressed", toggle);
    // bt.ariaPressed ??
    bt.textContent = toggle ? "★ В избранном" : "☆ В избранное";
}

// 5 thing; returns current date or ?now if provided
function hasNowParam() {
    return new URLSearchParams(location.search).get("now");
}
function getNow() {
    let blow = hasNowParam();
    return new Date(blow);
}

function tick() {
    const cards = document.querySelectorAll(".lesson-card");
    cards.forEach(function(card) {
        card.classList.remove("current");
    });

    const date = getNow();
    const time = 60 * (date.getHours() * 60 + date.getMinutes()) + date.getSeconds();
    
    const bts = document.querySelectorAll(".day-btn");
    let dayIndex = 0;
    bts.forEach(function(bt, i) {
        if (bt.classList.contains("active")) {
            dayIndex = i;
            return;
        }
    });
    
    if (date.getDay() - 1 !== dayIndex) {
        // dont highlight current lesson if it is of wrong day
        const timer = document.getElementById("timer");
        timer.textContent = "";
        return;
    }

    const metas = document.querySelectorAll(".lesson-meta");
    metas.forEach(function(meta, i) {
        // we processing metas!!!
        let tsub = meta.textContent.substring(0, 11); // tsub = "8:30-10:00"
        tsub = tsub.split("–"); // tsub = ["08:30", "10:00"]; wrong dash!!   - vs –
        //console.log(tsub[0]);
        let start = tsub[0].split(":"); // start = ["08", "30"]
        start = 60 * (Number(start[0]) * 60 + Number(start[1])); // convert to seconds

        let end = tsub[1].split(":");
        end = 60 * (Number(end[0] * 60 + Number(end[1])));

        //console.log(start.toString() + " <= " + time.toString() + " < " + end.toString());
        if (start <= time && time < end) {
            //console.log(meta);
            const timer = document.getElementById("timer");
            timer.textContent = "До конца пары: " + Math.ceil((end - time) / 60) + ' мин';
            //console.log(end - time);
            cards[i].classList.add("current");
        }
    });
}

// on load thingamabob
// 3
const bts = document.querySelectorAll(".day-btn");
bts.forEach(function(bt, i) {
    bt.addEventListener("click", function(ev) {
        //selectDay(i);
        selectDay(bt.getAttribute("data-day"));
        tick(); // not mentioned but useful i think to not wait 1s
    });
});

const bt = document.getElementById("fav-btn");
bt.addEventListener("click", updateFav);

const now = getNow();
if (hasNowParam()) {
    selectDay(now.getDay() - 1);
} else {
    selectDay(0);
}

updateFav(false);

tick();
setInterval(tick, 1000);

// TODO 1: renderDay(dayIndex) — из шага 4 (.lesson-card, .lesson-num = badge, «Дистант», «Пар нет»).

// TODO 2: selectDay(i): снять .active со всех .day-btn, поставить нужной, вызвать renderDay(i).

// TODO 3: клики по .day-btn: querySelectorAll + forEach + addEventListener('click', …).
//         Номер дня бери из btn.dataset.day (это строка → Number(...)).

// TODO 4: избранное:
//   клик по #fav-btn: если localStorage[FAV_KEY] === GROUP → removeItem, иначе setItem(FAV_KEY, GROUP);
//   обнови aria-pressed и текст кнопки («★ В избранном» / «☆ В избранное»);
//   при загрузке восстанови состояние из localStorage.

// TODO 5: время:
//   getNow(): ?now=YYYY-MM-DDTHH:MM из адреса → new Date(строка), иначе new Date();
//   при загрузке с ?now: открой день, чья date совпадает с датой now (сравнивай локальные
//   год-месяц-день, не toISOString — часовой пояс сдвинет дату);
//   tick(): сними .current со всех карточек; найди пару, где start <= сейчас < end
//   (переведи «ЧЧ:ММ» в минуты: h*60+m); повесь .current на её карточку;
//   #timer = 'До конца пары: ' + Math.ceil((конец - сейчас) / 60000) + ' мин';
//   setInterval(tick, 1000).

// TODO 6: старт: без ?now — selectDay(0); с ?now — день из now. Восстанови избранное. Запусти tick.
