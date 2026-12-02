const current = JSON.parse(localStorage.kCurrentUser || 'null');
const users = JSON.parse(localStorage.kUsers || '[]');
const orders = JSON.parse(localStorage.kOrders || '[]');
const page = document.querySelector('#profilePage');
const esc = x => String(x || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cash = n => Number(n).toLocaleString('uk-UA') + ' ₴';
if (!current) {
  page.innerHTML = '<section class="notFound"><small>KEYNEST</small><h1>Войдите в аккаунт</h1><p>Профиль доступен после авторизации.</p><a class="primary" href="index.html">На главную →</a></section>';
} else {
  const user = users.find(x => x.email === current.email) || current;
  const initials = (user.email || 'K').slice(0, 1).toUpperCase();
  page.innerHTML = `<section class="profileHero"><div class="avatar">${initials}</div><div><small>ЛИЧНЫЙ КАБИНЕТ</small><h1>${esc(user.email)}</h1><p><span class="verified">✓ Email подтверждён</span><span class="role">Покупатель</span></p></div><button class="profileLogout" id="logout">Выйти</button></section><section class="profileGrid"><aside class="profileNav"><button class="active" data-tab="overview">Обзор</button><button data-tab="orders">Мои заказы <b>${orders.length}</b></button><button data-tab="keys">Мои ключи</button><button data-tab="notifications">Уведомления</button><button data-tab="security">Безопасность</button><a href="sell.html">Стать продавцом →</a></aside><div class="profileContent" id="profileContent"></div></section>`;
  const content = document.querySelector('#profileContent');
  function show(tab) {
    document.querySelectorAll('.profileNav button').forEach(button => button.classList.toggle('active', button.dataset.tab === tab));
    if (tab === 'overview') {
      content.innerHTML = `<div class="profileHeading"><small>ОБЗОР</small><h2>Добро пожаловать</h2><p>Здесь будут храниться ваши цифровые покупки, ключи и история обращений.</p></div><div class="profileStats"><article><b>${orders.length}</b><span>заказов</span></article><article><b>${orders.filter(x => x.status?.includes('Оплачен')).length}</b><span>оплачено</span></article><article><b>0</b><span>избранных</span></article></div><div class="securityCard"><div><b>Защита аккаунта</b><p>Ваша почта подтверждена. Для входа используется защищённый пароль.</p></div><span class="verified">✓ Аккаунт защищён</span></div>`;
    } else if (tab === 'orders') {
      content.innerHTML = `<div class="profileHeading"><small>ЗАКАЗЫ</small><h2>История покупок</h2></div>${orders.length ? `<div class="ordersList">${orders.map(o => `<a href="order.html?id=${encodeURIComponent(o.id)}"><span><b>${esc(o.id)}</b><small>${new Date(o.createdAt).toLocaleDateString('uk-UA')}</small></span><span>${o.items.length} товар(а)</span><b>${cash(o.total)}</b><em>${esc(o.status)}</em></a>`).join('')}</div>` : '<div class="emptyProfile">Пока нет заказов. <a href="index.html#catalog">Перейти в каталог →</a></div>'}`;
    } else if (tab === 'keys') {
      const digital = orders.flatMap(order => order.items.map(item => ({ item, order })));
      content.innerHTML = `<div class="profileHeading"><small>ЦИФРОВЫЕ ТОВАРЫ</small><h2>Мои ключи</h2><p>Здесь доступны коды активации из оплаченных заказов.</p></div>${digital.length ? `<div class="keysList">${digital.map(x => `<article><div><b>${esc(x.item.name)}</b><span>Заказ ${esc(x.order.id)}</span></div><a href="order.html?id=${encodeURIComponent(x.order.id)}">Открыть заказ →</a></article>`).join('')}</div>` : '<div class="emptyProfile">После покупки цифровые ключи появятся здесь. <a href="index.html#catalog">Перейти в каталог →</a></div>'}`;
    } else if (tab === 'notifications') {
      content.innerHTML = `<div class="profileHeading"><small>УВЕДОМЛЕНИЯ</small><h2>Будьте в курсе</h2><p>Настройте, какие события будут отображаться в личном кабинете.</p></div><div class="notificationList"><label><span><b>Статус заказа</b><small>Оплата, выдача ключа и передача аккаунта</small></span><input type="checkbox" checked disabled><i></i></label><label><span><b>Сообщения продавца</b><small>Новые ответы в чате заказа</small></span><input type="checkbox" checked disabled><i></i></label><label><span><b>Скидки Keynest</b><small>Промокоды и специальные предложения</small></span><input type="checkbox" disabled><i></i></label></div><p class="profileHint">Настройки уведомлений сохраняются после подключения сервера.</p>`;
    } else {
      content.innerHTML = `<div class="profileHeading"><small>БЕЗОПАСНОСТЬ</small><h2>Данные аккаунта</h2><p>Почта используется для входа, подтверждений и получения цифровых товаров.</p></div><div class="accountData"><span>Email</span><b>${esc(user.email)}</b><span>Статус</span><b class="verified">✓ Подтверждён</b><span>Пароль</span><b>••••••••</b></div><a class="primary" href="index.html">Изменить пароль через вход →</a>`;
    }
  }
  show('overview');
  document.querySelector('.profileNav').onclick = event => { if (event.target.dataset.tab) show(event.target.dataset.tab); };
  document.querySelector('#logout').onclick = () => { localStorage.removeItem('kCurrentUser'); location.href = 'index.html'; };
}

