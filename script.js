/*
## 1. Форматування тривалості фільму — `formatDuration`

На сторінці фільму поруч з постером відображається його тривалість. У базі даних вона зберігається у хвилинах, але користувачу зручніше бачити години та хвилини.

**Картина задачі словами:**
Уявіть: у базі записано `135`. Але на сайті має з'явитись `"2 год 15 хв"`. Функція отримує число хвилин, розбиває його на години та залишок хвилин і збирає зрозумілий для користувача рядок.

**Запитання для роздумів:**

> - Як з числа `135` отримати кількість повних годин? Яка математична операція тут потрібна? math.floor() повертає округлене вниз ціле число.

> - Як дізнатись, скільки хвилин "залишилось" після відбирання годин? Який оператор повертає остачу від ділення? Оператор % повертає остачу від ділення

> - Якщо хвилин `0` — що виводити: `"2 год"` чи `"2 год 00 хв"`? Вибери один варіант і обґрунтуй.
Коли пишуть “00 хв”?
Так роблять тільки тоді, коли потрібен строгий формат:
розклад поїздів/літаків
цифрові годинники (02:00)
системи, де важливий формат фіксованої довжини

> - Якщо фільм триває менше 60 хвилин — чи потрібно виводити `"0 год 45 хв"` чи просто `"45 хв"`?
Правильніше: "45 хв"
Бо 0 год:
не дає корисної інформації
“засмічує” текст
звучить неприродно для людини
> - Де у функції доречно використати template literal, а де — звичайне `if/else`?
template literal доречно використовувати для формування рядка, вставляючи змінні, щоб можна було його читати. if/else це умова, для виконання блоків коду.

**Ваше завдання:**

- Оголоси функцію `formatDuration(minutes)` через **function declaration**.
- Всередині функції:
  - Обчисли кількість повних годин (`Math.floor`) та хвилин, що залишились (`%`).
  - Якщо годин `0` — повертай лише `"45 хв"` (тільки хвилини).
  - В іншому випадку — повертай `"2 год 15 хв"` (і те, і те).
- Виклич функцію з кількома значеннями і виведи результат у `console.log`:
  - `formatDuration(135)` → `"2 год 15 хв"`
  - `formatDuration(60)` → `"1 год 00 хв"`
  - `formatDuration(45)` → `"45 хв"`

_Оператори та методи: `/`, `%`, `Math.floor()`, `if/else`, template literals, `return`_
*/

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) {
    return `${remainingMinutes} хв`;
  } else if (remainingMinutes === 0) {
    return `${hours} год`;
  } else {
    return `${hours} год ${remainingMinutes} хв`;
  }
}
console.log(formatDuration(135));
console.log(formatDuration(60));
console.log(formatDuration(45));

/**
 * ## 2. Перевірка URL-назви фільму — `validateSlug`

Коли адміністратор додає новий фільм на сайт, він вводить його URL-назву (slug). Система перевіряє, чи назва відповідає вимогам, і повідомляє про помилку або підтверджує прийняття.

**Картина задачі словами:**
На сайтах кіно URL фільму виглядає як `kinosite.com/films/the-dark-knight`. Назва між `/` — це slug. Вона не може бути порожньою, задовгою або містити пробіли. Функція отримує рядок, перевіряє три умови і повертає відповідне повідомлення.

**Запитання для роздумів:**

> - Як перевірити, що рядок після очищення від пробілів по краях насправді порожній? Яке значення має `length` порожнього рядка? - порожній рядок має length === 0.

> - Чи важливий порядок перевірок? Що буде, якщо перевірити довжину _до_ перевірки на порожнечу? - Якщо перевірити довжину до перевірки на порожнечу, то для порожнього рядка length буде 0, і ми отримаємо помилку про порожню назву. Якщо ж перевірити на порожнечу після перевірки довжини, то для порожнього рядка length буде 0, і ми отримаємо помилку про задовгу назву, що не є коректним.
спочатку перевіряємо пусто чи ні. Потім довжину та інші умови

> - Як привести slug до нижнього регістру перед поверненням? Який метод рядка це робить? - Метод toLowerCase() приводить рядок до нижнього регістру.

> - Оператор `&&` чи `||` — який з них підходить для умови "рядок НЕ порожній І НЕ задовгий"?
Оператор && підходить тому що обидві умови повинні бути true для того щоб рядок був валідним.
**Ваше завдання:**

- Оголоси функцію `validateSlug(title)` через **function declaration**.
- Перед перевірками обріжи зайві пробіли по краях (`trim()`).
- Логіка з `if / else if / else`:
  1. Якщо очищений рядок має `length === 0` — повертай: `"Помилка: назва порожня"`.
  2. Інакше якщо `length > 50` — повертай: `"Помилка: назва задовга"`.
  3. Інакше якщо містить пробіл (`includes(" ")`) — повертай: `"Помилка: пробіли заборонені, використай дефіс"`.
  4. Інакше — повертай: `` `Slug прийнято: ${назва у нижньому регістрі}` ``.
- Виклич функцію і виведи результат у `console.log`:
  - `validateSlug("  ")` → `"Помилка: назва порожня"`
  - `validateSlug("the dark knight")` → `"Помилка: пробіли заборонені, використай дефіс"`
  - `validateSlug("The-Dark-Knight")` → `"Slug прийнято: the-dark-knight"`

_Методи та властивості: `trim()`, `length`, `includes()`, `toLowerCase()`, `if/else if/else`, template literals, `return`_

 */
function validateSlug(title) {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) {
    return "Помилка: назва порожня";
  } else if (trimmedTitle.length > 20) {
    return "Помилка: назва задовга";
  } else if (trimmedTitle.includes(" ")) {
    return "Помилка: пробіли заборонені, використай дефіс";
  } else {
    return `Slug прийнято: ${trimmedTitle.toLowerCase()}`;
  }
}
console.log(validateSlug("  "));
console.log(validateSlug(" the dark knight "));
console.log(
  validateSlug(" thedarkknightthedarkknightthedarkknightthedarkknight "),
);
console.log(validateSlug(" the-dark-knight"));

/*
## 3. Розрахунок ціни квитка — `calcTicketPrice`

На сторінці каси онлайн-кінотеатру є система знижок. Ціна квитка залежить від віку глядача та наявності студентського квитка.

**Картина задачі словами:**
У реальних кінотеатрах дітям, пенсіонерам і студентам — знижки. Функція отримує базову ціну, вік і булеве значення про студентський квиток, застосовує відповідне правило і виводить результат з поясненням.

**Запитання для роздумів:**

> - Скільки відсотків від `basePrice` — це 30% знижка? Як це обчислити математично? - 30% знижка від basePrice це 0.3 * basePrice. Щоб обчислити ціну з урахуванням знижки треба відняти цю знижку від basePrice: finalPrice = basePrise - (0.3 * basePrice) або finalPrise = basrPrise * (1-0.3) = basePrise * 0.7


> - Як оператор `??` може допомогти задати ціну за замовчуванням, якщо `basePrice` не передано? - Оператор ?? повертає правий операнд, якщо лівий операнд є null або undefined. Тобто, якщо basePrice не передано (undefined), то можна використати оператор ?? для встановлювання ціни за азмовчуванням, наприклад `basePrice = basePrice ?? 200;`

> - Що станеться, якщо `hasStudentCard` передати як `false`, а `age` — 20? Яке правило спрацює? - Якщо hasStudentCard передати як False, а age - 20, то спрацює правило 4, яке встановлює повну ціну без знижки, оскільки одна з умов для надання знижки не виконується (відсутність студентського квитка).

> - Чи можна студенту-пенсіонеру (якщо б таке було) отримати одночасно дві знижки? Як це регулює `if/else if`? - Ні, студенту-пенсіонеру не можна отримати одночасно дві знижки, оскільки конструкція `if/else if` дозволяє виконувати лише один блок коду. Якщо перша умова (нарпиклад вік пенсіонера) виконується, то інші умови (наприклад наявність студентського квитка) не будуть перевірятися, і відповідно не буде застосовуватись друга знмжка.

> - Як перевірити булевий параметр — `if (hasStudentCard === true)` чи `if (hasStudentCard)`? Яка різниця? - Прервірити булевий параметр можна і так і так. Різниця в тому що `if (hasStudentCard === true)` явно перевіряє, чи є hasStudentCard саме true, тоді як `if (hasStudentCard)` перевіряє, чи є hasStudentCard істиним значенням (true, не null, не undefined, не 0, не пустий рядок). У більшості випадків, коли ми маємо справу з булевими значеннями, достатньо використовувати `if (hasStudentCard)`, оскільки це більш коротко і читається як "якщо у нас є студентський квиток".

**Ваше завдання:**

- Оголоси функцію `calcTicketPrice(basePrice, age, hasStudentCard)` через **function declaration**.
- Якщо `basePrice` не передано — використай значення `200` за допомогою оператора `??`.
- Логіка `if / else if / else`:
  1. Якщо `age < 7` — квиток безкоштовний (`0 грн`), знижка `"дитяча"`.
  2. Інакше якщо `age >= 65` — знижка 50%.
  3. Інакше якщо `hasStudentCard` — знижка 30%.
  4. Інакше — повна ціна, знижка `"відсутня"`.
- Виводь у консоль: `` `Квиток: ${finalPrice} грн (знижка: ${discountName})` ``
- Виклич функцію кілька разів:
  - `calcTicketPrice(200, 5, false)` → `"Квиток: 0 грн (знижка: дитяча)"`
  - `calcTicketPrice(200, 70, false)` → `"Квиток: 100 грн (знижка: пенсійна)"`
  - `calcTicketPrice(200, 22, true)` → `"Квиток: 140 грн (знижка: студентська)"`
  - `calcTicketPrice(undefined, 30, false)` → `"Квиток: 200 грн (знижка: відсутня)"`

_Оператори та методи: `??`, `if/else if/else`, арифметика (`*`, `-`), template literals, `return` або `console.log`_

*/
/*
function calcTicketPrice(basePrice, age, hasStudentCard) {
  basePrice = basePrice ?? 200;
  let discount;
  let finalPrice;
  let discountName;
  if (age < 7) {
    finalPrice = 0;
    discountName = "дитяча";
    console.log("дитячий квиток безкоштовно");
    return `Квиток: ${finalPrice} грн (знижка: ${discountName})`;
  } else if (age >= 65) {
    discount = 0.5;
    discountName = "пенсійна";
    finalPrice = basePrice * (1 - discount);
    return `Квиток: ${finalPrice} грн (знижка: ${discountName})`;
    console.log(finalPrice);
  } else if (hasStudentCard) {
    discount = 0.3;
    discountName = "студентська";
    finalPrice = basePrice * (1 - discount);
    return `Квиток: ${finalPrice} грн (знижка: ${discountName})`;
    console.log(finalPrice);
  } else {
    discountName = "відсутня";
    finalPrice = basePrice;
    return `Квиток: ${finalPrice} грн (знижка: ${discountName})`;
    console.log(discountName);
  }
}
console.log(calcTicketPrice(500, 5, false));
console.log(calcTicketPrice(500, 70, false));
console.log(calcTicketPrice(500, 22, true));
console.log(calcTicketPrice(undefined, 30, false));
*/
/*
function calcTicketPrice(basePrice, age, hasStudentCard) {
  basePrice = basePrice ?? 200;
  let discount;
  let discountName;
  let finalPrice;

  if (age < 7) {
    discount = 1;
    discountName = "дитяча";
  } else if (age >= 65) {
    discount = 0.5;
    discountName = "пенсійна";
  } else if (hasStudentCard) {
    discount = 0.3;
    discountName = "студентська";
  } else {
    discount = 0;
    discountName = "відсутня";
  }
  finalPrice = basePrice * (1 - discount);
  return `Квиток: ${finalPrice} грн (знижка: ${discountName})`;
}

console.log(calcTicketPrice(200, 5, false));
console.log(calcTicketPrice(200, 70, false));
console.log(calcTicketPrice(200, 22, true));
console.log(calcTicketPrice(undefined, 30, false));
*/

function calcTicketPrice(basePrice, age, hasStudentCard) {
  basePrice = basePrice ?? 200;

  let discount = 0; // за замовчуванням без знижки замість останнього else
  let discountName = "відсутня"; //за замовчуванням без знижки замість останнього else

  if (age < 7) {
    discount = 1;
    discountName = "дитяча";
  } else if (age >= 65) {
    discount = 0.5;
    discountName = "пенсійна";
  } else if (hasStudentCard) {
    discount = 0.3;
    discountName = "студентська";
  }

  const finalPrice = basePrice * (1 - discount);
  return `Квиток: ${finalPrice} грн (знижка: ${discountName})`;
}

// console.log(calcTicketPrice(200, 5, false));
// console.log(calcTicketPrice(200, 70, false));
// console.log(calcTicketPrice(200, 22, true));
console.log(calcTicketPrice(undefined, 30, false));

/*
## 4. Розклад сеансів — `printSchedule`

На сторінці кінотеатру відображається сітка сеансів на день. Функція будує розклад автоматично: кожен наступний сеанс починається одразу після закінчення попереднього.

**Картина задачі словами:**
Перший сеанс о `10:00`, фільм триває `105` хвилин. Значить другий — о `11:45`, третій — о `13:30` і так далі. Але після `23:00` нові сеанси не починаються. Функція виводить у консоль весь розклад і зупиняється, як тільки наступний сеанс виходить за межі дня.

**Запитання для роздумів:**

> - Як зберігати поточний час, якщо він вимірюється в хвилинах від початку доби? Що таке `10 * 60`? - Зберігати поточний час у хвилинах від початку доби зручно, тому що тоді можна легко виконувати арифметичні операції для зрушення часу. `10 * 60` це кількість хвилин в 10 годинах, тобто 600 хвилин від початку доби.

> - Як після кожного сеансу зрушити час на тривалість фільму? Яка операція це робить? - Щоб зрушити час на тривалість фільму, потрібно додати кількість хвилин тривалості до поточного часу. Операція для цього — це додавання: `currentTime += durationMinutes;`

> - Як з кількості хвилин отримати години та хвилини окремо — для виведення у форматі `"11:45"`? Що робити, якщо хвилин < 10? - Щоб отримати години, потрібно поділити кількість хвилин на 60 і взяти цілу частину (Math.floor). Щоб отримати хвилини, потрібно взяти остачу від ділення на 60 (оператор %). Якщо хвилин < 10, то для форматування потрібно додати "0" спереду, наприклад: `const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;`

> - Яка умова зупиняє цикл достроково? Який оператор використовується для виходу з циклу? - Умова для зупинки циклу — це коли час початку наступного сеансу виходить за межі `23:00`, тобто `currentTime >= 23 * 60`. Оператор для виходу з циклу — це `break`.

> - Що буде, якщо `sessionCount = 10`, але вже на 4-му сеансі час перейде за `23:00`? Скільки рядків виведеться? - Якщо `sessionCount = 10`, але вже на 4-му сеансі час перейде за `23:00`, то цикл зупиниться на 4-му сеансі, і буде виведено лише 3 рядки з розкладом, оскільки на 4-му сеансі умова зупинки буде виконана і цикл завершиться через `break`.

**Ваше завдання:**

- Оголоси функцію `printSchedule(startHour, sessionCount, durationMinutes)` через **function declaration**.
- Переведи `startHour` у хвилини від початку доби (`startHour * 60`).
- У циклі `for` від `1` до `sessionCount` включно:
  - Обчисли час початку і кінця поточного сеансу.
  - Якщо час початку `>= 23 * 60` — зупини цикл через `break`.
  - Інакше — виведи рядок: `` `Сеанс ${i}: ${startH}:${startM} – ${endH}:${endM}` ``
  - Зрушити поточний час на `durationMinutes` для наступної ітерації.
- Для форматування хвилин: якщо хвилин менше 10 — додай `"0"` спереду (напр. `"09"` замість `"9"`).
- Виклич функцію:
  - `printSchedule(10, 5, 105)` — сеанси з 10:00, по 1 год 45 хв, максимум 5 шт.

_Оператори та методи: `for`, `break`, `%`, `Math.floor()`, `if`, template literals, конкатенація рядків_
*/
/*
function printSchedule(startHour, sessionCount, durationMinutes) {
  let currentTime = startHour * 60;

  for (let i = 1; i <= sessionCount; i++) {
    if (currentTime >= 23 * 60) {
      break;
    } else {
      const startH = Math.floor(currentTime / 60);
      const startM = currentTime % 60;
      const endH = Math.floor((currentTime + durationMinutes) / 60);
      const endM = (currentTime + durationMinutes) % 60;
      currentTime += durationMinutes;
      const formattedStartMinutes = startM < 10 ? "0" + startM : startM;
      const formattedEndMinutes = endM < 10 ? "0" + endM : endM;

      const result = `Сеанс ${i}: ${startH}:${formattedStartMinutes} – ${endH}:${formattedEndMinutes}`;
      console.log(result);
    }

    console.log(i);
  }
}

printSchedule(10, 9, 105);
*/
function printSchedule(startHour, sessionCount, durationMinutes) {
  let currentTime = startHour * 60;

  for (let i = 1; i <= sessionCount; i++) {
    if (currentTime >= 23 * 60) {
      break;
    }

    const startH = Math.floor(currentTime / 60);
    const startM = currentTime % 60;
    const endH = Math.floor((currentTime + durationMinutes) / 60);
    const endM = (currentTime + durationMinutes) % 60;

    const formattedStartMinutes = startM < 10 ? "0" + startM : startM;
    const formattedEndMinutes = endM < 10 ? "0" + endM : endM;

    const result = `Сеанс ${i}: ${startH}:${formattedStartMinutes} – ${endH}:${formattedEndMinutes}`;
    console.log(result);
    currentTime += durationMinutes;//зсунути поточний час на тривалість фільму для наступної ітерації. Пишем саме вкінці циклу (кожної ітерації). Час зсувається після того як сеанс закінчився вже. Інакше, якщо писати в початку, то перший сеанс буде зрушений на тривалість фільму і починатиметься не з 10:00, а з 11:45, що не є коректним.

    // console.log(i );
  }
}

printSchedule(10, 9, 105);
