"use strict";

/* =========================================
   BELINDA PHARMA
   Telegram Mini App — product catalogue
   Каталог: номенклатура, МНН, цена, срок.
   Группы полностью удалены.
========================================= */

function getTelegram() {
  return window.Telegram?.WebApp || null;
}

const products = [
  { id: 1, name: "Авторекс А тб №30", mnn: "Амлодипин+атенол", price: 52.0, expiry: "01.06.26", quantity: 0 },
  { id: 2, name: "Айдип гл/уш капли 10мл", mnn: "Ципрофлоксацин+дексаметазон", price: 36.0, expiry: "01.10.26", quantity: 0 },
  { id: 3, name: "Албаленс жев тб 400мг №3", mnn: "Альбендазол", price: 23.0, expiry: "01.09.26", quantity: 0 },
  { id: 4, name: "Алгоренс р-р для инф 1г 100мл", mnn: "Парацетамол", price: 35.0, expiry: "01.03.26", quantity: 0 },
  { id: 5, name: "Амбаксин фл 1,5г №1", mnn: "Ампициллин+сульбактам", price: 31.0, expiry: "01.07.26", quantity: 0 },
  { id: 6, name: "Амлизект тб 10мг/20мг №30", mnn: "Амлодипин+лизиноприл", price: 120.0, expiry: "01.07.26", quantity: 0 },
  { id: 7, name: "Амлизект тб 5мг/5мг №30", mnn: "Амлодипин+лизиноприл", price: 95.0, expiry: "01.09.26", quantity: 0 },
  { id: 8, name: "Амлизект тб 5мг/10мг №30", mnn: "Амлодипин+лизиноприл", price: 74.0, expiry: "01.04.26", quantity: 0 },
  { id: 9, name: "Амокварт 500мг №1 фл", mnn: "Амоксициллин", price: 20.0, expiry: "01.02.26", quantity: 0 },
  { id: 10, name: "Амокварт сусп 125мг/5мл 100мл", mnn: "Амоксициллин", price: 25.0, expiry: "01.01.26", quantity: 0 },
  { id: 11, name: "Амокварт сусп 250мг/5мл 100мл", mnn: "Амоксициллин", price: 30.0, expiry: "01.02.26", quantity: 0 },
  { id: 12, name: "Асномит сусп 200мл", mnn: "ГастроГЕЛ", price: 42.0, expiry: "01.01.26", quantity: 0 },
  { id: 13, name: "Ацемагнил тб 150мг/30,39 №100", mnn: "Ацетилсалиц кардио+магния гидроксид", price: 58.0, expiry: "01.03.26", quantity: 0 },
  { id: 14, name: "Ацемагнил тб 75мг/15,2мг №100", mnn: "Ацетилсалиц кардио+магния гидроксид", price: 52.0, expiry: "01.04.26", quantity: 0 },
  { id: 15, name: "Ашвабуст капс №120", mnn: "Ашвагандха экстракт корня + Брахми экстракт надземной части", price: 205.0, expiry: "01.04.27", quantity: 0 },
  { id: 16, name: "Белазидим 1гр", mnn: "Цефтазидим", price: 35.0, expiry: "01.03.26", quantity: 0 },
  { id: 17, name: "Беламицин тб 3млн МЕ №10", mnn: "Спирамицин", price: 85.0, expiry: "01.09.26", quantity: 0 },
  { id: 18, name: "Беландж тб 2,5мг №30", mnn: "Бисопролол", price: 35.0, expiry: "01.04.26", quantity: 0 },
  { id: 19, name: "Беландж тб 5мг №30", mnn: "Бисопролол", price: 45.0, expiry: "01.12.26", quantity: 0 },
  { id: 20, name: "Белацеф фл 1гр №10", mnn: "Цефтриаксон", price: 200.0, expiry: "01.05.26", quantity: 0 },
  { id: 21, name: "Белибакт фл 1,5г №1", mnn: "Цефтриаксон+сульбактам", price: 36.5, expiry: "01.03.26", quantity: 0 },
  { id: 22, name: "Белкарнитин Q10 тб 100мг/10мг №30", mnn: "Левокарнитин + коэнзим Q10.", price: 155.0, expiry: "01.03.27", quantity: 0 },
  { id: 23, name: "Белкарнитин амп 1г/5мл №5", mnn: "Левокарнитин", price: 125.0, expiry: "01.04.27", quantity: 0 },
  { id: 24, name: "Белкарнитин питьевой 1г 10мл №10", mnn: "Левокарнитин", price: 125.0, expiry: "01.11.26", quantity: 0 },
  { id: 25, name: "Белкарнитин плюс питьевой 2г/0,2г/10мл №10", mnn: "Левокарнитин+Аргинин", price: 165.0, expiry: "01.04.26", quantity: 0 },
  { id: 26, name: "Белнефрокс тб №60", mnn: "Розмарин/Любисток/Золототысячник комбинированный", price: 100.0, expiry: "01.03.26", quantity: 0 },
  { id: 27, name: "Биомексин амп 5% 5мл №5", mnn: "Этилметилгидроксипиридина суксинат", price: 135.0, expiry: "01.02.27", quantity: 0 },
  { id: 28, name: "Вилгалин Мет тб 50мг/850мг №30", mnn: "Вилдаглиптин+метформин", price: 145.0, expiry: "01.08.26", quantity: 0 },
  { id: 29, name: "Вилгалин тб 50мг №28", mnn: "Вилдаглиптин", price: 90.0, expiry: "01.06.26", quantity: 0 },
  { id: 30, name: "Виплактин бейби саше №10", mnn: "Пробиотик Бациллус клаузи", price: 55.0, expiry: "01.02.26", quantity: 0 },
  { id: 31, name: "Виплактин капс №20", mnn: "Лактобактерии+стрептококк термофильный", price: 55.0, expiry: "01.02.26", quantity: 0 },
  { id: 32, name: "Виплактин+Амино орал капли 10мл №10", mnn: "ЛБП+аминокислоты+витамины", price: 105.0, expiry: "01.12.25", quantity: 0 },
  { id: 33, name: "ВиТериа саше для женщин №30", mnn: "мио-инозитол+L-аргинин+витамины+минералы+коэнз.Q10", price: 495.0, expiry: "01.09.26", quantity: 0 },
  { id: 34, name: "ВиТериа саше для мужчин №30", mnn: "L-карнитин+L-аргинин+витамны+минералы+коэнз.Q10", price: 495.0, expiry: "01.09.26", quantity: 0 },
  { id: 35, name: "Гварденс тб 1мг №30", mnn: "Глимепирид", price: 48.0, expiry: "01.10.25", quantity: 0 },
  { id: 36, name: "Гварденс тб 2мг №30", mnn: "Глимепирид", price: 60.0, expiry: "01.02.26", quantity: 0 },
  { id: 37, name: "Гварденс тб 3мг №30", mnn: "Глимепирид", price: 73.0, expiry: "01.10.25", quantity: 0 },
  { id: 38, name: "Гварденс тб 4мг №30", mnn: "Глимепирид", price: 85.0, expiry: "01.02.26", quantity: 0 },
  { id: 39, name: "Гексабел спрей 40мл", mnn: "Хлоргексидин + Лидокаин", price: 60.0, expiry: "01.03.26", quantity: 0 },
  { id: 40, name: "Гелоцер MR тб 30мг №60", mnn: "Гликлазид", price: 0, expiry: "", quantity: 0 },
  { id: 41, name: "Гелоцер MR тб 60мг №30", mnn: "Гликлазид", price: 82.0, expiry: "01.12.26", quantity: 0 },
  { id: 42, name: "Гинотизон св ваг №7", mnn: "Метронидазол+хлорамфеникол+натамицин+гидрокортизон", price: 120.0, expiry: "01.05.26", quantity: 0 },
  { id: 43, name: "Грицен уш.капли 10мл", mnn: "Беклометазон+клотримазол+офлоксацин", price: 43.0, expiry: "01.12.25", quantity: 0 },
  { id: 44, name: "Дейстрек тб 20мг №4", mnn: "Тадалафил", price: 58.0, expiry: "01.02.26", quantity: 0 },
  { id: 45, name: "Деятекс гель 30г", mnn: "Кетопрофен", price: 38.0, expiry: "01.04.26", quantity: 0 },
  { id: 46, name: "Дианейро софтжел капс №30", mnn: "метилкобаламин+альфа-липоев.к-та+вит.В9+вит.В6", price: 100.0, expiry: "01.02.26", quantity: 0 },
  { id: 47, name: "Доксилакт капс 100мг №10", mnn: "Доксициклин+ЛБП", price: 39.0, expiry: "01.02.26", quantity: 0 },
  { id: 48, name: "Драматек сусп 5мг/20мг 5мл 60мл", mnn: "Домперидон+симетикон", price: 44.0, expiry: "01.10.26", quantity: 0 },
  { id: 49, name: "Драматек тб 10мг №20", mnn: "Домперидон", price: 47.0, expiry: "01.06.26", quantity: 0 },
  { id: 50, name: "Дуотрипсин тб №20", mnn: "Трипсин+химотрипсин", price: 117.0, expiry: "01.07.27", quantity: 0 },
  { id: 51, name: "Ибулайт гель 30г", mnn: "Ибупрофен+ментол", price: 22.0, expiry: "01.07.26", quantity: 0 },
  { id: 52, name: "Ибулайт Кидс сусп 100мг/5мл 100мл", mnn: "Ибупрофен+парацетамол", price: 27.0, expiry: "01.06.26", quantity: 0 },
  { id: 53, name: "Ибулайт тб №10х10", mnn: "Ибупрофен+парацетамол", price: 90.0, expiry: "01.07.26", quantity: 0 },
  { id: 54, name: "Изистрим св рек №10", mnn: "Простаты экстракт + Масло семян тыквы + Масло семян амаранта", price: 115.0, expiry: "01.07.25", quantity: 0 },
  { id: 55, name: "Иммубелс капли 50мл", mnn: "Эхинацея+вит С", price: 58.0, expiry: "01.09.26", quantity: 0 },
  { id: 56, name: "Йодовин тб 100мкг №100", mnn: "Калия йодид", price: 35.0, expiry: "01.03.26", quantity: 0 },
  { id: 57, name: "Йодовин тб 200мкг №100", mnn: "Калия йодид", price: 45.0, expiry: "01.04.26", quantity: 0 },
  { id: 58, name: "Карниактив капс №120", mnn: "L-карнитин", price: 300.0, expiry: "01.06.27", quantity: 0 },
  { id: 59, name: "Категор амп 30мг/мл 1мл №10", mnn: "Кеторолак", price: 50.0, expiry: "01.03.26", quantity: 0 },
  { id: 60, name: "Ко-Багровен тб 10мг/12,5мг №20", mnn: "Лизиноприл+гидрохлортиазид", price: 55.0, expiry: "01.03.26", quantity: 0 },
  { id: 61, name: "Ко-Багровен тб 20мг/12,5мг №20", mnn: "Лизиноприл+гидрохлортиазид", price: 60.0, expiry: "01.03.26", quantity: 0 },
  { id: 62, name: "Комневрол Актив тб №20", mnn: "В1+В6+В12", price: 70.0, expiry: "01.10.25", quantity: 0 },
  { id: 63, name: "Комневрол амп 3мл №5", mnn: "В1+В2+В6+В12", price: 50.0, expiry: "01.08.25", quantity: 0 },
  { id: 64, name: "Креатин актив саше 5 г. №30", mnn: "Креатин моногидрат микронизированный", price: 270.0, expiry: "01.07.26", quantity: 0 },
  { id: 65, name: "Кредавейт мазь 30г", mnn: "Клобетазол", price: 46.0, expiry: "01.09.25", quantity: 0 },
  { id: 66, name: "Ламбротин сироп 15мг/2,5мг 100мл", mnn: "Амброксол+цетиризин", price: 38.0, expiry: "01.07.26", quantity: 0 },
  { id: 67, name: "Ламбротин сироп 30мг/5мг 100мл", mnn: "Амброксол+цетиризин", price: 41.0, expiry: "01.07.26", quantity: 0 },
  { id: 68, name: "Ламбротин тб 30мг/5мг №20", mnn: "Амброксол+цетиризин", price: 38.0, expiry: "01.06.26", quantity: 0 },
  { id: 69, name: "Линворгин р-р 42мг/мл 100мл", mnn: "L-аргинина гидрохлорид", price: 62.0, expiry: "01.11.26", quantity: 0 },
  { id: 70, name: "Линдавит Вижн капс №30", mnn: "Лютеин+вит Е, бета-каротин", price: 95.0, expiry: "01.10.25", quantity: 0 },
  { id: 71, name: "Линдавит Д3 капли 15000МЕ/мл 10мл", mnn: "Холекальциферол", price: 25.0, expiry: "01.02.26", quantity: 0 },
  { id: 72, name: "Линдавит Д3 капс 60000МЕ №8", mnn: "Холекальциферол", price: 70.0, expiry: "01.02.26", quantity: 0 },
  { id: 73, name: "Линдавит для Детей тб жеват №60", mnn: "витамино-минеральный комплекс", price: 70.0, expiry: "01.12.2024", quantity: 0 },
  { id: 74, name: "Линдавит для Женщин тб №30", mnn: "Фолиевая к-та+витамины и минералы", price: 70.0, expiry: "01.08.26", quantity: 0 },
  { id: 75, name: "Линдавит для Мужчин капс №30", mnn: "Женьшень+мультивитамины", price: 66.0, expiry: "01.04.26", quantity: 0 },
  { id: 76, name: "Линдавит Е 400мг софтжел капс №30", mnn: "Вит Е", price: 55.0, expiry: "01.10.25", quantity: 0 },
  { id: 77, name: "Линдавит Железо капс №30", mnn: "Железа+витамины и минералы", price: 45.0, expiry: "01.10.25", quantity: 0 },
  { id: 78, name: "Линдавит Железо сироп 150мл", mnn: "Железа+фолиевая к-та+В12", price: 44.0, expiry: "01.11.25", quantity: 0 },
  { id: 79, name: "Линдавит кальциум тб шип №20", mnn: "Кальций+д3+б6+C+к1+магний+инулин", price: 90.0, expiry: "01.01.26", quantity: 0 },
  { id: 80, name: "Линдавит кардио шип.тб №20", mnn: "Витамино-минеральный комплекс", price: 130.0, expiry: "01.06.26", quantity: 0 },
  { id: 81, name: "Линдавит Лактация капс №30", mnn: "Вит.+минералы+ЕРА+DHA", price: 95.0, expiry: "01.10.26", quantity: 0 },
  { id: 82, name: "Линдавит Омега 3 софтжел капс №30", mnn: "Омега-3", price: 90.0, expiry: "01.02.26", quantity: 0 },
  { id: 83, name: "Линдавит Остео капли 20мл", mnn: "Витамин D3 + Витамин К2", price: 120.0, expiry: "01.05.26", quantity: 0 },
  { id: 84, name: "Линдавит плюс тб №30", mnn: "Поливитаминно-минеральный комплекс", price: 125.0, expiry: "01.03.26", quantity: 0 },
  { id: 85, name: "Линдавит Прегна тб №30", mnn: "Витамино-минеральный комплекс", price: 60.0, expiry: "01.05.26", quantity: 0 },
  { id: 86, name: "Линдавит Пренатал капс №30", mnn: "Минералы+В9+В12+D", price: 80.0, expiry: "01.10.25", quantity: 0 },
  { id: 87, name: "Линдавит С тб шип 1000мг №20", mnn: "Аскорбиновая к-та", price: 44.0, expiry: "01.08.26", quantity: 0 },
  { id: 88, name: "Линдавит С тб шип 500мг №20", mnn: "Аскорбиновая к-та", price: 30.5, expiry: "01.04.26", quantity: 0 },
  { id: 89, name: "Линдавит селен тб 200мкг/60мг №30", mnn: "Селен + коэнзим Q10", price: 95.0, expiry: "01.05.27", quantity: 0 },
  { id: 90, name: "Линдавит сироп 150мл", mnn: "вит.А+вит.D3+В1+В6+В12+С+Е+В3", price: 47.0, expiry: "01.08.26", quantity: 0 },
  { id: 91, name: "Линдавит слим тб 200мкг №60", mnn: "Пиколинат хрома", price: 100.0, expiry: "01.09.26", quantity: 0 },
  { id: 92, name: "Линдавит Цинк капли 20мг/мл 15мл", mnn: "Цинк глюконат", price: 75.0, expiry: "01.11.25", quantity: 0 },
  { id: 93, name: "Линдавит Цирон стик саше 14мг/50мг 10мл №10", mnn: "Витамин С + Железо", price: 95.0, expiry: "01.05.26", quantity: 0 },
  { id: 94, name: "Линдакалц актив тб №30", mnn: "Кальция+Д3", price: 49.0, expiry: "01.01.26", quantity: 0 },
  { id: 95, name: "Линдакалц сироп 150мл", mnn: "Кальция+Д3+….", price: 37.0, expiry: "01.04.26", quantity: 0 },
  { id: 96, name: "ЛиндаМишки пастилки жеват №60", mnn: "Пробиотики; витамин-В6;В3;В5", price: 175.0, expiry: "01.10.25", quantity: 0 },
  { id: 97, name: "Линдафер амп 100мг 5мл №5", mnn: "Железо-сахарозный комплекс", price: 133.0, expiry: "01.01.26", quantity: 0 },
  { id: 98, name: "Линдацинк тб 20мг №25", mnn: "Цинка сульфат", price: 65.0, expiry: "01.08.26", quantity: 0 },
  { id: 99, name: "Линдесан амп 300000МЕ/1мл №1", mnn: "Холекальциферол", price: 60.0, expiry: "01.07.26", quantity: 0 },
  { id: 100, name: "Магнивит B6 стик 15мл №10", mnn: "Магний + Витамин B6", price: 100.0, expiry: "01.05.27", quantity: 0 },
  { id: 101, name: "Мемибел-Л св ваг 750мг/200мг/100мг №7", mnn: "Метронидазол+миконазол+лидокаин", price: 100.0, expiry: "01.05.26", quantity: 0 },
  { id: 102, name: "Меридон сусп 60мл", mnn: "Метронидазол+фуразолидон", price: 23.0, expiry: "01.04.26", quantity: 0 },
  { id: 103, name: "Меридон тб 400мг/100мг №10", mnn: "Метронидазол+фуразолидон", price: 21.0, expiry: "01.08.26", quantity: 0 },
  { id: 104, name: "Меритро сусп 125мг/5мл 60мл", mnn: "Эритромицин", price: 36.0, expiry: "01.02.26", quantity: 0 },
  { id: 105, name: "Меритро сусп 250мг/5мл 60мл", mnn: "Эритромицин", price: 60.0, expiry: "01.05.26", quantity: 0 },
  { id: 106, name: "Метфиалк тб 1000мг №30", mnn: "Метформин", price: 48.0, expiry: "01.03.26", quantity: 0 },
  { id: 107, name: "Метфиалк тб 500мг №30", mnn: "Метформин", price: 38.0, expiry: "01.03.26", quantity: 0 },
  { id: 108, name: "Метфиалк тб 850мг №30", mnn: "Метформин", price: 43.0, expiry: "01.03.26", quantity: 0 },
  { id: 109, name: "Миконет сусп 100000ЕД/мл 30мл", mnn: "Нистатин", price: 36.0, expiry: "01.09.26", quantity: 0 },
  { id: 110, name: "Монтелиз сусп 4мг+2,5мг/5мл 60мл", mnn: "Монтелукаст+левоцетиризин", price: 55.0, expiry: "01.05.26", quantity: 0 },
  { id: 111, name: "Монтелиз тб 10мг/5мг №20", mnn: "Монтелукаст+левоцетиризин", price: 77.0, expiry: "01.02.26", quantity: 0 },
  { id: 112, name: "Найтвитал капс №30", mnn: "магний+мелатонин+вит.В6", price: 130.0, expiry: "01.09.27", quantity: 0 },
  { id: 113, name: "Насладикс тб 500мг №10", mnn: "Налидиксовая к-та", price: 30.0, expiry: "01.06.26", quantity: 0 },
  { id: 114, name: "Нейродакс амп 15мг/мл 1мл №10", mnn: "Ипидакрин", price: 260.0, expiry: "01.01.26", quantity: 0 },
  { id: 115, name: "Нейродакс амп 5мг/мл 1мл №10", mnn: "Ипидакрин", price: 155.0, expiry: "01.01.26", quantity: 0 },
  { id: 116, name: "Нейродакс тб 20мг №50", mnn: "Ипидакрин", price: 170.0, expiry: "01.01.26", quantity: 0 },
  { id: 117, name: "Новоспаз тб 500мг №10", mnn: "Парацетамол+дицикломин+клиндинум бромид+диметикон", price: 15.0, expiry: "01.06.26", quantity: 0 },
  { id: 118, name: "Нормджигар сироп 90мл", mnn: "Травяные комбинации", price: 35.0, expiry: "01.03.26", quantity: 0 },
  { id: 119, name: "Панолект пор 40мг №1 фл", mnn: "Пантопразол", price: 42.0, expiry: "01.08.26", quantity: 0 },
  { id: 120, name: "Пиногал тб 75мг №30", mnn: "Клопидогрел", price: 85.0, expiry: "01.04.26", quantity: 0 },
  { id: 121, name: "Прикладер крем 20г", mnn: "Офлоксацин+орнидазол+тербинафин+клобетазол", price: 52.0, expiry: "01.06.26", quantity: 0 },
  { id: 122, name: "Регисол Кидс саше №10", mnn: "Декстроза+калия и натрия хлорид+натрия цитрат", price: 55.0, expiry: "01.10.25", quantity: 0 },
  { id: 123, name: "Ривалект амп 75мг 3мл №5", mnn: "Диклофенак", price: 35.0, expiry: "01.07.26", quantity: 0 },
  { id: 124, name: "Ривалект гель 1% 50г туба", mnn: "Диклофенак", price: 42.0, expiry: "01.04.26", quantity: 0 },
  { id: 125, name: "Риглодем тб 10мг №30", mnn: "Розувастатин", price: 85.0, expiry: "01.02.26", quantity: 0 },
  { id: 126, name: "Риглодем тб 20мг №30", mnn: "Розувастатин", price: 95.0, expiry: "01.02.26", quantity: 0 },
  { id: 127, name: "Родилоза сироп 150мл", mnn: "Лактулоза", price: 70.0, expiry: "01.05.26", quantity: 0 },
  { id: 128, name: "Седалайт бейби капли 30мл", mnn: "Седативный (валерианы+мелиссы+пассифлоры)", price: 48.0, expiry: "01.02.26", quantity: 0 },
  { id: 129, name: "Седалайт тб №40", mnn: "Седативный (валерианы+мелиссы+мяты переч)", price: 48.0, expiry: "01.04.26", quantity: 0 },
  { id: 130, name: "Сепард тб 25мг №20", mnn: "Спиронолактон", price: 24.0, expiry: "01.01.26", quantity: 0 },
  { id: 131, name: "Стофексим сусп 100мг/5мл 50мл", mnn: "Цефиксим", price: 50.0, expiry: "01.07.26", quantity: 0 },
  { id: 132, name: "Стофексим сусп 50мг/5мл 30мл", mnn: "Цефиксим", price: 28.0, expiry: "01.02.27", quantity: 0 },
  { id: 133, name: "Стофексим тб 200мг №12", mnn: "Цефиксим", price: 55.0, expiry: "01.03.26", quantity: 0 },
  { id: 134, name: "Стофексим тб 400мг №12", mnn: "Цефиксим", price: 90.0, expiry: "01.05.26", quantity: 0 },
  { id: 135, name: "Тавестин амп 1мг/мл 2мл №5", mnn: "Клемастин", price: 82.0, expiry: "01.10.26", quantity: 0 },
  { id: 136, name: "Тавестин тб 1мг №20", mnn: "Клемастин", price: 45.0, expiry: "01.02.26", quantity: 0 },
  { id: 137, name: "Тадес сусп 2,5мг/5мг 100мл", mnn: "Дезлоратадин", price: 48.0, expiry: "01.03.26", quantity: 0 },
  { id: 138, name: "Тадес тб 5мг №10", mnn: "Дезлоратадин", price: 46.0, expiry: "01.03.26", quantity: 0 },
  { id: 139, name: "Тадрета тб 10мг №20", mnn: "Торасемид", price: 60.0, expiry: "01.05.27", quantity: 0 },
  { id: 140, name: "Тадрета тб 5мг №20", mnn: "Торасемид", price: 50.0, expiry: "01.06.27", quantity: 0 },
  { id: 141, name: "Тадрета тб 5мг №30", mnn: "Торасемид", price: 60.0, expiry: "01.10.2024", quantity: 0 },
  { id: 142, name: "Тваксипим 1г фл", mnn: "Цефепим", price: 61.0, expiry: "01.03.27", quantity: 0 },
  { id: 143, name: "Тестобуст Актив капс №120", mnn: "D-аспарагиновая к-та+витамины+минералы", price: 435.0, expiry: "01.06.27", quantity: 0 },
  { id: 144, name: "Тиобел р-р 600мг/50мл №1", mnn: "Тиоктовая к-та", price: 54.0, expiry: "01.03.26", quantity: 0 },
  { id: 145, name: "Тиобел тб 600мг №30", mnn: "Тиоктовая к-та", price: 195.0, expiry: "01.08.25", quantity: 0 },
  { id: 146, name: "Торизонт инфуз фл 250мл №1", mnn: "Натрия хлорид+калия хлорид+натрия ацетат+декстроза", price: 52.0, expiry: "01.01.27", quantity: 0 },
  { id: 147, name: "Траволайф леденци №12 Мед+Апельсин", mnn: "Лекарственные травы", price: 14.0, expiry: "01.03.26", quantity: 0 },
  { id: 148, name: "Траволайф леденци №12 Мед+Лимон", mnn: "Лекарственные травы", price: 14.0, expiry: "01.03.26", quantity: 0 },
  { id: 149, name: "Траволайф мазь 20г", mnn: "Масла+ментол+камфора+тимол", price: 23.5, expiry: "01.03.26", quantity: 0 },
  { id: 150, name: "Траволайф сироп 100мл", mnn: "Сироп от кашла- Хербал", price: 23.0, expiry: "01.05.26", quantity: 0 },
  { id: 151, name: "Тривейт мазь 15г", mnn: "Бетаметазон+клотримазол+гентамицин", price: 23.0, expiry: "01.03.26", quantity: 0 },
  { id: 152, name: "Фарфолекс р-р 200мг 100мл", mnn: "Офлоксацин", price: 29.0, expiry: "01.10.26", quantity: 0 },
  { id: 153, name: "Фебутен пор саше 100мг №10", mnn: "Фенибут", price: 56.0, expiry: "01.03.27", quantity: 0 },
  { id: 154, name: "Фебутен тб 250мг №20", mnn: "Фенибут", price: 158.0, expiry: "01.06.26", quantity: 0 },
  { id: 155, name: "Фиатфон тб 20мг №30", mnn: "Фамотидин", price: 26.0, expiry: "01.01.26", quantity: 0 },
  { id: 156, name: "Фиатфон фл 20мг №5", mnn: "Фамотидин", price: 95.0, expiry: "01.05.26", quantity: 0 },
  { id: 157, name: "Флекси Буст Актив саше 11,8 г. №30", mnn: "Комбинированный препарат", price: 800.0, expiry: "01.07.27", quantity: 0 },
  { id: 158, name: "Флекси В12 амп 3мл №5", mnn: "Мелоксикам+В12+бетаметазон", price: 175.0, expiry: "01.08.26", quantity: 0 },
  { id: 159, name: "Церебрал Беби капли орал 20мл", mnn: "ДГК+А+Е+D3", price: 90.0, expiry: "01.09.26", quantity: 0 },
  { id: 160, name: "Церебрал Голд 50+ капс №30", mnn: "Фосфатидилсерин - 200 мг; \\", price: 0, expiry: "Ресвератрол - 5 мг; \\", quantity: 0 },
  { id: 161, name: "Церебрал Кидс капли орал 20мл", mnn: "Гингко билоба+омега-3+лецитин+ вит.гр.В", price: 100.0, expiry: "01.07.26", quantity: 0 },
  { id: 162, name: "Церебрал Ког капс №30", mnn: "Рыбий жир+ДГК+ЭПК+аминокислоты+вит.гр. В", price: 200.0, expiry: "01.02.26", quantity: 0 },
  { id: 163, name: "Церебрал пит. фл №20", mnn: "Гингко билоба+леч.травы+вит.гр. В", price: 380.0, expiry: "01.04.26", quantity: 0 },
  { id: 164, name: "Ципробел сусп 125мг/5мл 60мл", mnn: "Ципрофлоксацин", price: 35.0, expiry: "01.03.26", quantity: 0 },
  { id: 165, name: "Эзолект тб 20мг №20", mnn: "Эзомепразол", price: 65.0, expiry: "01.01.26", quantity: 0 },
  { id: 166, name: "Эзолект тб 40мг №20", mnn: "Эзомепразол", price: 80.0, expiry: "01.01.26", quantity: 0 },
  { id: 167, name: "Эксталонг спрей 100мг/1мл 20мл", mnn: "Лидокаин BP 100 мг", price: 39.0, expiry: "01.01.27", quantity: 0 },
  { id: 168, name: "Эктивейн софтжел капс 500мг №30", mnn: "Масло примулы вечерней", price: 80.0, expiry: "01.04.27", quantity: 0 },
  { id: 169, name: "Эмглизин мет тб 12,5мг/850мг №14", mnn: "Эмпаглифлозим+метформина гидрохлорид", price: 121.0, expiry: "01.04.25", quantity: 0 },
  { id: 170, name: "Эмглизин тб 25мг №14", mnn: "Эмпаглифлозим", price: 135.0, expiry: "01.04.25", quantity: 0 },
  { id: 171, name: "Энокт амп 4000МЕ №1", mnn: "Эноксапарин натрия", price: 82.0, expiry: "01.12.25", quantity: 0 },
  { id: 172, name: "Энокт амп 6000МЕ №1", mnn: "Эноксапарин натрия", price: 100.0, expiry: "01.12.25", quantity: 0 },
  { id: 173, name: "Эспактив капс 80мг/250мг №20", mnn: "Симетикон+активированный уголь", price: 33.0, expiry: "01.10.26", quantity: 0 },
  { id: 174, name: "Эспактив Кидс 40мг/5мл сироп 100мл", mnn: "Симетикон", price: 43.0, expiry: "01.05.26", quantity: 0 },
  { id: 175, name: "Эсфаж амп 5мл №5", mnn: "Фосфолипиды эссенциальные", price: 120.0, expiry: "01.04.26", quantity: 0 },
  { id: 176, name: "Эсфаж софтжел капс 300мг №30", mnn: "Фосфолипиды эссенциальные", price: 85.0, expiry: "01.06.26", quantity: 0 }
];
let isSending = false;
const $ = id => document.getElementById(id);

function initializeTelegram() {
  const telegram = getTelegram();
  if (telegram) {
    telegram.ready();
    telegram.expand();
  }
}

function showTelegramDiagnostic() {
  const oldPanel = document.getElementById("telegramDiagnostic");
  if (oldPanel) oldPanel.remove();

  const telegram = getTelegram();
  const panel = document.createElement("div");
  panel.id = "telegramDiagnostic";
  panel.style.cssText = `
    position:fixed;top:10px;left:10px;right:10px;z-index:999999;
    background:#14213d;color:#fff;padding:15px;border-radius:12px;
    font-family:Arial,sans-serif;font-size:13px;line-height:1.8;
    box-shadow:0 5px 25px rgba(0,0,0,.3);max-height:45vh;overflow:auto;
  `;

  const rows = [
    ["Telegram SDK", !!window.Telegram],
    ["WebApp", !!telegram],
    ["initData", !!telegram?.initData],
    ["initData length", telegram?.initData?.length || 0],
    ["Platform", telegram?.platform || "unknown"],
    ["Version", telegram?.version || "unknown"],
    ["URL protocol", location.protocol]
  ];

  const heading = document.createElement("div");
  heading.textContent = "BELINDA PHARMA — DIAGNOSTIC";
  heading.style.cssText = "font-size:15px;font-weight:bold;margin-bottom:8px;";
  panel.appendChild(heading);

  rows.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.textContent = `${label}: ${value}`;
    panel.appendChild(row);
  });

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Закрыть диагностику";
  close.style.cssText = `
    margin-top:10px;padding:8px 12px;border:0;border-radius:7px;
    background:#fff;color:#14213d;font-weight:bold;
  `;
  close.addEventListener("click", () => panel.remove());
  panel.appendChild(close);
  document.body.appendChild(panel);
}

function money(number) {
  return Number(number || 0).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function selectedProducts() {
  return products.filter(product => product.quantity > 0);
}

function totalAmount() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.price * product.quantity, 0
  );
}

function totalQuantity() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.quantity, 0
  );
}

function renderProducts() {
  const searchInput = $("search");
  const container = $("products");
  if (!container) return;

  const query = (searchInput?.value || "").trim().toLocaleLowerCase("ru");
  const visible = products.filter(product => {
    const searchable = `${product.name} ${product.mnn}`.toLocaleLowerCase("ru");
    return searchable.includes(query);
  });

  container.innerHTML = "";
  if ($("productCount")) {
    $("productCount").textContent = `${visible.length} товаров`;
  }

  if (!visible.length) {
    container.textContent = "Товары не найдены.";
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const main = document.createElement("div");
    main.className = "product-main";

    const information = document.createElement("div");
    information.className = "product-information";

    const name = document.createElement("div");
    name.className = "product-name";
    name.textContent = product.name;

    const mnn = document.createElement("div");
    mnn.className = "product-meta";
    mnn.textContent = `МНН: ${product.mnn || "Не указано"}`;

    const details = document.createElement("div");
    details.className = "product-meta";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `${money(product.price)} сомони`;

    const expiry = document.createElement("span");
    expiry.className = "product-expiry";
    expiry.textContent = `Срок: ${product.expiry || "Не указан"}`;

    details.append(price, expiry);
    information.append(name, mnn, details);

    const counter = document.createElement("div");
    counter.className = "counter";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "minus";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Уменьшить количество: ${product.name}`);

    const number = document.createElement("strong");
    number.textContent = product.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "plus";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Увеличить количество: ${product.name}`);

    minus.addEventListener("click", () => {
      product.quantity = Math.max(0, product.quantity - 1);
      renderProducts();
      updateFooter();
    });

    plus.addEventListener("click", () => {
      product.quantity++;
      renderProducts();
      updateFooter();
    });

    counter.append(minus, number, plus);
    main.append(information, counter);
    card.appendChild(main);
    container.appendChild(card);
  });
}

function updateFooter() {
  if ($("footerCount")) $("footerCount").textContent = totalQuantity();
  if ($("footerTotal")) {
    $("footerTotal").textContent = `${money(totalAmount())} сомони`;
  }
}

function openSummary() {
  const selected = selectedProducts();
  if (!selected.length) {
    showToast("Сначала выберите товар.");
    return;
  }

  if ($("resultName")) $("resultName").textContent =
    $("customerName")?.value.trim() || "Не указан";
  if ($("resultCity")) $("resultCity").textContent =
    $("city")?.value.trim() || "Не указана";
  if ($("resultPhone")) $("resultPhone").textContent =
    $("phone")?.value.trim() || "Не указан";
  if ($("resultPharmacy")) $("resultPharmacy").textContent =
    $("pharmacy")?.value.trim() || "Не указана";

  // Старый элемент группы, если он остался в HTML, больше не используется.
  if ($("resultGroup")) {
    $("resultGroup").textContent = "";
    $("resultGroup").closest(".summary-row")?.classList.add("hidden");
  }

  const summary = $("summaryProducts");
  if (summary) {
    summary.innerHTML = "";
    selected.forEach(product => {
      const row = document.createElement("div");
      row.className = "summary-product";

      const name = document.createElement("span");
      name.textContent =
        `${product.name} | МНН: ${product.mnn || "—"} | Срок: ${product.expiry || "—"} | ${product.quantity} шт.`;

      const subtotal = document.createElement("strong");
      subtotal.textContent =
        `${money(product.price * product.quantity)} сомони`;

      row.append(name, subtotal);
      summary.appendChild(row);
    });
  }

  if ($("resultCount")) $("resultCount").textContent = totalQuantity();
  if ($("resultTotal")) $("resultTotal").textContent = money(totalAmount());
  $("summaryModal")?.classList.remove("hidden");
}

function closeSummary() {
  $("summaryModal")?.classList.add("hidden");
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) {
    console.log(message);
    return;
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}
function makeReportText() {
  const selected = selectedProducts();
  return [
    "BELINDA PHARMA — ОТЧЁТ",
    "",
    `Представитель: ${$("customerName")?.value || ""}`,
    `Город: ${$("city")?.value || ""}`,
    `Телефон: ${$("phone")?.value || ""}`,
    `Аптека: ${$("pharmacy")?.value || ""}`,
    "",
    "ВЫБРАННЫЕ ПРЕПАРАТЫ:",
    ...selected.map((p, i) =>
      `${i + 1}. ${p.name} | МНН: ${p.mnn || "—"} | Срок: ${p.expiry || "—"} | ${p.quantity} шт. | ${money(p.price)} | ${money(p.price * p.quantity)} сомони`
    ),
    "",
    `Количество: ${totalQuantity()}`,
    `ИТОГО: ${money(totalAmount())} сомони`
  ].join("\n");
}

async function sendOrder() {
  const button = $("sendOrder");
  if (!button || isSending) return;

  if (!selectedProducts().length) {
    showToast("Сначала выберите товары.");
    return;
  }

  const customer = {
    name: $("customerName")?.value.trim() || "",
    city: $("city")?.value.trim() || "",
    phone: $("phone")?.value.trim() || "",
    pharmacy: $("pharmacy")?.value.trim() || ""
  };

  for (const value of Object.values(customer)) {
    if (!value) {
      showToast("Заполните все поля заказчика.");
      return;
    }
  }

  const telegram = getTelegram();
  if (!telegram) {
    showToast("Telegram WebApp не найден.");
    showTelegramDiagnostic();
    return;
  }

  const initData = telegram.initData;
  if (!initData) {
    showToast("Telegram не передал данные авторизации. Откройте Mini App через кнопку бота.");
    showTelegramDiagnostic();
    return;
  }

  isSending = true;
  button.disabled = true;
  button.textContent = "Отправка...";

  try {
    const response = await fetch("/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Init-Data": initData
      },
      body: JSON.stringify({
        customer,
        items: selectedProducts().map(p => ({
          name: p.name,
          mnn: p.mnn,
          expiry: p.expiry,
          price: p.price,
          quantity: p.quantity
        }))
      })
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("Сервер вернул некорректный ответ.");
    }

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Ошибка отправки заявки.");
    }

    showToast(`Заявка ${result.orderNumber} отправлена!`);
    button.textContent = "✓ Заявка отправлена";
    telegram.HapticFeedback?.notificationOccurred("success");
    setTimeout(closeSummary, 1800);
  } catch (error) {
    console.error("Order error:", error);
    showToast(error.message || "Ошибка отправки заявки.");
    button.disabled = false;
    button.textContent = "📤 Отправить заявку";
  } finally {
    isSending = false;
  }
}

function bindClick(id, handler) {
  $(id)?.addEventListener("click", handler);
}

function initializeEvents() {
  $("customerList")?.addEventListener("change", event => {
    if (event.target.value && $("customerName")) {
      $("customerName").value = event.target.value;
    }
  });

  $("search")?.addEventListener("input", renderProducts);
  bindClick("openSummary", openSummary);
  bindClick("closeSummary", closeSummary);
  bindClick("closeApp", closeSummary);
  bindClick("sendOrder", sendOrder);

  bindClick("copySummary", async () => {
    try {
      await navigator.clipboard.writeText(makeReportText());
      showToast("Текст отчёта скопирован!");
    } catch {
      showToast("Не удалось скопировать текст.");
    }
  });

  $("summaryModal")?.addEventListener("click", event => {
    if (event.target === $("summaryModal")) closeSummary();
  });

  bindClick("settingsButton", () => {
    showToast("Настройки BELINDA PHARMA");
  });
}

function startApplication() {
  initializeTelegram();
  initializeEvents();
  renderProducts();
  updateFooter();

  // Диагностика открывается только по запросу/при проблеме с Telegram.
  console.info(`BELINDA PHARMA: загружено товаров — ${products.length}`);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApplication);
} else {
  startApplication();
}