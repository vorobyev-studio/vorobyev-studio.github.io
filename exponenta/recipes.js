const recipes = [
  ['coffee', 'Айс-кофе', 'Завари эспрессо и дай ему остыть. Наполни бокал льдом, добавь HIGH-PRO «Солёная карамель» и медленно влей кофе.', 'Cold_latte_in_a_glass_cup_(Unsplash).jpg', 'Demi DeHerrera', 'CC0', '1.0'],
  ['berry', 'Ягодный шейк', 'Взбей горсть черники и половину банана с HIGH-PRO «Черника-земляника».', 'Blueberry_Smoothie.jpg', 'FitTasteTic', 'BY-SA', '2.0'],
  ['mango', 'Манго-боул', 'Взбей замороженное манго с HIGH-PRO «Манго-кокос». Наливай напиток понемногу, чтобы смесь осталась густой. Посыпь кокосовой стружкой.', 'healthy-mango-smoothie-bowl-with-granola-34122326/', 'xanai nai', 'Pexels', ''],
  ['oats', 'Овсянка с яблоком', 'Смешай овсяные хлопья с натуральным HIGH-PRO. Оставь на ночь в холодильнике. Утром добавь ломтики яблока и корицу.', 'a-bowl-of-oatmeal-with-apples-on-top-4382900/', 'Pretty_flavours', 'Pexels', ''],
  ['toast', 'Кокосовый крем', 'Разомни творог с HIGH-PRO «Кокос-миндаль». Выложи крем на поджаренный бейгл и посыпь миндальными лепестками.', 'Toasted_bagel_with_cream_cheese.jpg', 'Brian Boucheron', 'BY', '2.0'],
  ['chia', 'Чиа-пудинг', 'Размешай две столовые ложки семян чиа в стакане HIGH-PRO «Черника-земляника». Через десять минут перемешай ещё раз и убери на ночь в холодильник.', 'Chia_jars_with_bleuberries_(Unsplash).jpg', 'Brenda Godinez', 'CC0', '1.0'],
];

export function renderRecipes(container) {
  container.innerHTML = recipes.map(([key, title, instructions, file, author, license, version]) => {
    const isPexels = license === 'Pexels';
    const source = isPexels
      ? 'https://www.pexels.com/photo/' + file
      : 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file);
    const imageName = isPexels ? key + '-pexels' : key;
    const licenseUrl = isPexels ? 'https://www.pexels.com/license/' : license === 'CC0'
      ? 'https://creativecommons.org/publicdomain/zero/1.0/'
      : 'https://creativecommons.org/licenses/' + license.toLowerCase() + '/' + version + '/';
    const licenseLabel = isPexels ? 'Pexels' : license === 'CC0' ? 'CC0 1.0' : 'CC ' + license + ' ' + version;
    const id = key === 'mango' ? 'mango-bowl' : 'recipe-' + key;
    return `<details id="${id}" class="recipe">
      <summary>
        <img src="assets/photos/${imageName}.webp" alt="" width="600" height="450" loading="lazy" decoding="async">
        <span>${title}</span>
      </summary>
      <p>${instructions}</p>
      <p class="photo-credit">Фото для примера · <a href="${source}">${author}</a> · <a href="${licenseUrl}">${licenseLabel}</a></p>
    </details>`;
  }).join('');
}
