/* Шаг 06 · регистрация и вход. Контракт и правила — в README.md.
 * Помощники готовы, обработчики подключены — твоя работа: маска, валидация, хранилище. */

var USERS_KEY = 'kitis-de:users';
var SESSION_KEY = 'kitis-de:session';

/* --- готовые помощники --- */
function showError(name, msg) {
  var el = document.querySelector('[data-error-for="' + name + '"]');
  if (el) el.textContent = msg;
}
function clearErrors(form) {
  form.querySelectorAll('[data-error-for]').forEach(function (el) { el.textContent = ''; });
}
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; }
}
function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

/* TODO 1 · маска телефона (input):
 * оставь только цифры (value.replace(/\D/g, '')), ведущие 7/8 отбрось,
 * собери '+7(' + первые3 + ')-' + следующие3 + '-' + следующие2 + '-' + последние2
 * по мере ввода (недостающие куски просто не добавляй). */
document.getElementById('phone').addEventListener('input', function (ev) {
  // this.value = …
  this.value = this.value.replace(/\D/g, '');
  let man = this.value;
  //console.log(this.value.length);
  if (this.value[0] === '7' || this.value[0] === '8') {
    // ignore first 7/8
    man = man.substring(1);
  }
  let finale = '+7(a)-b-c-d';
  finale = finale.replace('a', man.substring(0, 3) === '' ? '__' : man.substring(0, 3).padEnd(3, '_'));
  finale = finale.replace('b', man.substring(3, 6) === '' ? '__' : man.substring(3, 6).padEnd(3, '_'));
  finale = finale.replace('c', man.substring(6, 8) === '' ? '__' : man.substring(6, 8).padEnd(2, '_'));
  finale = finale.replace('d', man.substring(8, 10) === '' ? '__' : man.substring(8, 10).padEnd(2, '_'));
  //console.log(this.value);
  this.value = finale;
  // issues: cant find good _ for replacement due to font size; cant use backspace! deletin all with ctrl+a doesn't delete first 7/8

  // final str is seen
  //console.log(this.value);
});

/* TODO 2 · регистрация:
 * - проверь ФИО (кириллица, 2–3 слова), телефон (полная маска), email, пароль (≥8, буквы+цифры),
 *   совпадение паролей; каждую ошибку — showError('имяполя', 'понятный текст');
 * - проверь, что email не занят (getUsers);
 * - если ошибок нет: добавь {fio, phone, email, password} в getUsers → saveUsers,
 *   покажи #reg-success («Готово! Теперь войди»), очисти форму.
 * Учебный прототип: пароль открыто. На шаге 9 узнаем, почему на сервере так нельзя. */
document.getElementById('reg-form').addEventListener('submit', function (e) {
  e.preventDefault();
  clearErrors(this);
  document.getElementById('reg-success').textContent = '';

  let canSave = true;
  // name
  let name = document.getElementById('fio').value.trim();
  let allow = /^[А-ЯЁа-яё-]+ [А-ЯЁа-яё-]+( [А-ЯЁа-яё-]+)?$/.test(name);
  /*if (name.match('-')) {
    check = name.split('-');
  } else {
    check = name.split(' ');
  }*/
  //let a = /^[]/
  if (!allow) {
    showError('fio', 'Неверно введено ФИО!');
    canSave = false;
  }

  // my phoneee
  let phone = document.getElementById('phone').value.trim();
  if (phone.match('_') || phone === '') {
    showError('phone', 'Поле телефона не заполнено!');
    canSave = false;
  }

  // email
  let mail = document.getElementById('email').value.trim();
  allow = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
  /*let d = t.split('@');
  let f = d[1] ? d[1].split('.') : '';
  if (t.match(' ') || !d || d.length !== 2 || d[0].length === 0 || d[1].length === 0 || f === '' || f.length !== 2 || f[1].length === 0) {
    showError('email', 'Неверно введена эл. почта!');
  }*/
  if (!allow) {
    showError('email', 'Неверно введена эл. почта!');
    canSave = false;
  }

  // err again
  let users = getUsers(); // users = [{fio, phone, email, password}, {...}, ...]
  //console.log({['s']: 'blahblah'}.s)
  for (i = 0; i < users.length; i++) {
    if (users[i].email === mail) {
      showError('email', 'Указанная эл. почта занята!');
      canSave = false;
    }
  }

  // pass
  let pass = document.getElementById('password').value;
  let pass2 = document.getElementById('password2').value;
  allow = /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{8,}$/.test(pass);
  //console.log(allow);
  if (!allow || pass.match(' ')) {
    showError('password', 'Пароль введен неправильно.')
    canSave = false;
  } else if (pass !== pass2) {
    showError('password2', 'Подтверждение пароля не совпадает!');
    canSave = false;
  }

  // finalize
  if (canSave) {
    document.getElementById('reg-success').textContent = 'Готово! Теперь войди';
    document.getElementById('fio').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('password2').value = '';

    //let test = [{email: mail, password: pass}];
    //test.push({email: mail, password: '123'});
    users.push({fio: name, phone: phone, email: mail, password: pass});

    saveUsers(users);
  }
});

/* TODO 3 · вход:
 * - очисти #login-error;
 * - найди пользователя по email (getUsers), сверь пароль;
 * - неудача (нет email ИЛИ не тот пароль) → #login-error = 'Неверный e-mail или пароль' (одинаковая!);
 * - успех → localStorage[SESSION_KEY] = JSON.stringify({email: …}), сообщение об успехе. */
document.getElementById('login-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const err = document.getElementById('login-error');
  err.textContent = '';
  // …
  let users = getUsers();
  let mail = document.getElementById('login-email').value;
  let pass = document.getElementById('login-password').value;

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === mail && users[i].password === pass) {
      // boowomp login
      localStorage[SESSION_KEY] = JSON.stringify({email:mail, password:pass});
    } else {
      err.textContent = 'Неверный e-mail или пароль.';
    }
  }
});
