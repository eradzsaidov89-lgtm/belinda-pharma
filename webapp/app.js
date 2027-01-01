
"use strict";

/* =========================================
   BELINDA PHARMA
   Telegram Mini App — product catalogue
========================================= */

const $ = id => document.getElementById(id);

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
  { id: 79, name: "Линдавит кальциум тб шип №20", mnn: "Кальций+витамин D3", price: 60.0, expiry: "01.10.26", quantity: 0 },
  { id: 80, name: "Линдавит кардио шип.тб №20", mnn: "Коэнзим Q10+витамины", price: 80.0, expiry: "01.10.26", quantity: 0 },
  { id: 81, name: "Линдавит Лактация капс №30", mnn: "Витамины и минералы", price: 85.0, expiry: "01.10.26", quantity: 0 },
  { id: 82, name: "Линдавит Омега 3 софтжел капс №30", mnn: "Омега-3", price: 75.0, expiry: "01.10.26", quantity: 0 },
  { id: 83, name: "Линдавит Остео капли 20мл", mnn: "Кальций+витамин D3", price: 60.0, expiry: "01.10.26", quantity: 0 },
  { id: 84, name: "Линдавит плюс тб №30", mnn: "Витамины и минералы", price: 65.0, expiry: "01.10.26", quantity: 0 },
  { id: 85, name: "Линдавит Прегна тб №30", mnn: "Витамины и минералы", price: 80.0, expiry: "01.10.26", quantity: 0 },
  { id: 86, name: "Линдавит Пренатал капс №30", mnn: "Витамины и минералы", price: 80.0, expiry: "01.10.26", quantity: 0 },
  { id: 87, name: "Линдавит С тб шип 1000мг №20", mnn: "Аскорбиновая кислота", price: 45.0, expiry: "01.10.26", quantity: 0 },
  { id: 88, name: "Линдавит С тб шип 500мг №20", mnn: "Аскорбиновая кислота", price: 35.0, expiry: "01.10.26", quantity: 0 },
  { id: 89, name: "Линдавит селен тб 200мкг/60мг №30", mnn: "Селен+витамин C", price: 70.0, expiry: "01.10.26", quantity: 0 },
  { id: 90, name: "Линдавит сироп 150мл", mnn: "Витамины и минералы", price: 45.0, expiry: "01.10.26", quantity: 0 },
  { id: 91, name: "Линдавит слим тб 200мкг №60", mnn: "Комплекс", price: 70.0, expiry: "01.10.26", quantity: 0 },
  { id: 92, name: "Линдавит Цинк капли 20мг/мл 15мл", mnn: "Цинк", price: 35.0, expiry: "01.10.26", quantity: 0 },
  { id: 93, name: "Линдавит Цирон стик саше 14мг/50мг 10мл №10", mnn: "Железо+витамины", price: 75.0, expiry: "01.10.26", quantity: 0 },
  { id: 94, name: "Линдакалц актив тб №30", mnn: "Кальций+витамин D3", price: 65.0, expiry: "01.10.26", quantity: 0 },
  { id: 95, name: "Линдакалц сироп 150мл", mnn: "Кальций+витамин D3", price: 55.0, expiry: "01.10.26", quantity: 0 },
  { id: 96, name: "ЛиндаМишки пастилки жеват №60", mnn: "Витамины", price: 75.0, expiry: "01.10.26", quantity: 0 },
  { id: 97, name: "Линдафер амп 100мг 5мл №5", mnn: "Железа", price: 45.0, expiry: "01.10.26", quantity: 0 },
  { id: 98, name: "Линдацинк тб 20мг №25", mnn: "Цинк", price: 45.0, expiry: "01.10.26", quantity: 0 },
  { id: 99, name: "Линдесан амп 300000МЕ/1мл №1", mnn: "Витамин D", price: 65.0, expiry: "01.10.26", quantity: 0 },
  { id: 100, name: "Магнивит B6 стик 15мл №10", mnn: "Магний+витамин B6", price: 55.0, expiry: "01.10.26", quantity: 0 },
  { id: 101, name: "Мемибел-Л св ваг 750мг/200мг/100мг №7", mnn: "Комбинированный препарат", price: 85.0, expiry: "01.10.26", quantity: 0 },
  { id: 102, name: "Меридон сусп 60мл", mnn: "Комбинированный препарат", price: 40.0, expiry: "01.10.26", quantity: 0 },
  { id: 103, name: "Меридон тб 400мг/100мг №10", mnn: "Комбинированный препарат", price: 35.0, expiry: "01.10.26", quantity: 0 },
  { id: 104, name: "Меритро сусп 125мг/5мл 60мл", mnn: "Цефуроксим", price: 35.0, expiry: "01.10.26", quantity: 0 },
  { id: 105, name: "Меритро сусп 250мг/5мл 60мл", mnn: "Цефуроксим", price: 45.0, expiry: "01.10.26", quantity: 0 },
  { id: 106, name: "Метфиалк тб 1000мг №30", mnn: "Метформин", price: 45.0, expiry: "01.10.26", quantity: 0 },
  { id: 107, name: "Метфиалк тб 500мг №30", mnn: "Метформин", price: 35.0, expiry: "01.10.26", quantity: 0 },
  { id: 108, name: "Метфиалк тб 850мг №30", mnn: "Метформин", price: 40.0, expiry: "01.10.26", quantity: 0 },
  { id: 109, name: "Миконет сусп 100000ЕД/мл 30мл", mnn: "Нистатин", price: 35.0, expiry: "01.10.26", quantity: 0 },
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

// ГРУППАҲОИ МАҲСУЛОТ
const productGroups = {
  "Авторекс А тб №30": "Кардио",
  "Айдип гл/уш капли 10мл": "Альфа",
  "Албаленс жев тб 400мг №3": "Дельта",
  "Алгоренс р-р для инф 1г 100мл": "Бета",
  "Амбаксин фл 1,5г №1": "Гамма",
  "Амлизект тб 10мг/20мг №30": "Кардио",
  "Амлизект тб 5мг/5мг №30": "Кардио",
  "Амлизект тб 5мг/10мг №30": "Кардио",
  "Амокварт 500мг №1 фл": "Линда-1",
  "Амокварт сусп 125мг/5мл 100мл": "Линда-1",
  "Амокварт сусп 250мг/5мл 100мл": "Линда-1",
  "Асномит сусп 200мл": "Бета",
  "Ацемагнил тб 150мг/30,39 №100": "Кардио",
  "Ацемагнил тб 75мг/15,2мг №100": "Кардио",
  "Ашвабуст капс №120": "GYM",
  "Белазидим 1гр": "Дельта",
  "Беламицин тб 3млн МЕ №10": "Гамма",
  "Беландж тб 2,5мг №30": "Кардио",
  "Беландж тб 5мг №30": "Кардио",
  "Белацеф фл 1гр №10": "Альфа",
  "Белибакт фл 1,5г №1": "Бета",
  "Белкарнитин Q10 тб 100мг/10мг №30": "Нейро",
  "Белкарнитин амп 1г/5мл №5": "Кардио",
  "Белкарнитин питьевой 1г 10мл №10": "Дельта",
  "Белкарнитин плюс питьевой 2г/0,2г/10мл №10": "Нейро/Кардио",
  "Белнефрокс тб №60": "Бета",
  "Биомексин амп 5% 5мл №5": "Нейро",
  "Вилгалин Мет тб 50мг/850мг №30": "Эндо",
  "Вилгалин тб 50мг №28": "Эндо",
  "Виплактин бейби саше №10": "Дельта",
  "Виплактин капс №20": "Дельта",
  "Виплактин+Амино орал капли 10мл №10": "Дельта",
  "ВиТериа саше для женщин №30": "Гамма",
  "ВиТериа саше для мужчин №30": "Бета",
  "Гварденс тб 1мг №30": "Эндо",
  "Гварденс тб 2мг №30": "Эндо",
  "Гварденс тб 3мг №30": "Эндо",
  "Гварденс тб 4мг №30": "Эндо",
  "Гексабел спрей 40мл": "Альфа",
  "Гелоцер MR тб 30мг №60": "Эндо",
  "Гелоцер MR тб 60мг №30": "Эндо",
  "Гинотизон св ваг №7": "Гамма",
  "Грицен уш.капли 10мл": "Альфа",
  "Дейстрек тб 20мг №4": "Бета",
  "Деятекс гель 30г": "Альфа",
  "Дианейро софтжел капс №30": "Эндо",
  "Доксилакт капс 100мг №10": "Гамма",
  "Драматек сусп 5мг/20мг 5мл 60мл": "Дельта",
  "Драматек тб 10мг №20": "Гамма",
  "Дуотрипсин тб №20": "Гамма",
  "Ибулайт гель 30г": "ОТС",
  "Ибулайт Кидс сусп 100мг/5мл 100мл": "ОТС",
  "Ибулайт тб №10х10": "ОТС",
  "Изистрим св рек №10": "Бета",
  "Иммубелс капли 50мл": "Дельта",
  "Йодовин тб 100мкг №100": "Эндо",
  "Йодовин тб 200мкг №100": "Эндо",
  "Карниактив капс №120": "GYM",
  "Категор амп 30мг/мл 1мл №10": "Альфа",
  "Ко-Багровен тб 10мг/12,5мг №20": "Кардио",
  "Ко-Багровен тб 20мг/12,5мг №20": "Кардио",
  "Комневрол Актив тб №20": "Нейро",
  "Комневрол амп 3мл №5": "Нейро",
  "Креатин актив саше 5 г. №30": "GYM",
  "Кредавейт мазь 30г": "Дельта",
  "Ламбротин сироп 15мг/2,5мг 100мл": "ОТС",
  "Ламбротин сироп 30мг/5мг 100мл": "ОТС",
  "Ламбротин тб 30мг/5мг №20": "ОТС",
  "Линворгин р-р 42мг/мл 100мл": "Кардио",
  "Линдавит Вижн капс №30": "Линда-2",
  "Линдавит Д3 капли 15000МЕ/мл 10мл": "Линда-1",
  "Линдавит Д3 капс 60000МЕ №8": "Линда-2",
  "Линдавит для Детей тб жеват №60": "Линда-1",
  "Линдавит для Женщин тб №30": "Линда-1",
  "Линдавит для Мужчин капс №30": "Линда-1",
  "Линдавит Е 400мг софтжел капс №30": "Линда-1",
  "Линдавит Железо капс №30": "Линда-1",
  "Линдавит Железо сироп 150мл": "Линда-1",
  "Линдавит кальциум тб шип №20": "Линда-2",
  "Линдавит кардио шип.тб №20": "Линда-2",
  "Линдавит Лактация капс №30": "Линда-1",
  "Линдавит Омега 3 софтжел капс №30": "Линда-2",
  "Линдавит Остео капли 20мл": "Линда-2",
  "Линдавит плюс тб №30": "Линда-2",
  "Линдавит Прегна тб №30": "Линда-1",
  "Линдавит Пренатал капс №30": "Линда-1",
  "Линдавит С тб шип 1000мг №20": "Линда-2",
  "Линдавит С тб шип 500мг №20": "Линда-2",
  "Линдавит селен тб 200мкг/60мг №30": "Линда-2",
  "Линдавит сироп 150мл": "Линда-1",
  "Линдавит слим тб 200мкг №60": "Линда-1",
  "Линдавит Цинк капли 20мг/мл 15мл": "Линда-1",
  "Линдавит Цирон стик саше 14мг/50мг 10мл №10": "Линда-2",
  "Линдакалц актив тб №30": "Линда-2",
  "Линдакалц сироп 150мл": "Линда-2",
  "ЛиндаМишки пастилки жеват №60": "Линда-2",
  "Линдафер амп 100мг 5мл №5": "Бета",
  "Линдацинк тб 20мг №25": "Линда-2",
  "Линдесан амп 300000МЕ/1мл №1": "Эндо",
  "Магнивит B6 стик 15мл №10": "Нейро",
  "Мемибел-Л св ваг 750мг/200мг/100мг №7": "Гамма",
  "Меридон сусп 60мл": "Дельта",
  "Меридон тб 400мг/100мг №10": "Дельта",
  "Меритро сусп 125мг/5мл 60мл": "Бета",
  "Меритро сусп 250мг/5мл 60мл": "Бета",
  "Метфиалк тб 1000мг №30": "Эндо",
  "Метфиалк тб 500мг №30": "Эндо",
  "Метфиалк тб 850мг №30": "Эндо",
  "Миконет сусп 100000ЕД/мл 30мл": "Альфа",
  "Монтелиз сусп 4мг+2,5мг/5мл 60мл": "Альфа",
  "Монтелиз тб 10мг/5мг №20": "Альфа",
  "Найтвитал капс №30": "Нейро",
  "Насладикс тб 500мг №10": "Гамма",
  "Нейродакс амп 15мг/мл 1мл №10": "Нейро",
  "Нейродакс амп 5мг/мл 1мл №10": "Нейро",
  "Нейродакс тб 20мг №50": "Нейро",
  "Новоспаз тб 500мг №10": "ОТС",
  "Нормджигар сироп 90мл": "Дельта",
  "Панолект пор 40мг №1 фл": "Альфа",
  "Пиногал тб 75мг №30": "Кардио",
  "Прикладер крем 20г": "Бета",
  "Регисол Кидс саше №10": "ОТС",
  "Ривалект амп 75мг 3мл №5": "Бета",
  "Ривалект гель 1% 50г туба": "Бета",
  "Риглодем тб 10мг №30": "Кардио",
  "Риглодем тб 20мг №30": "Кардио",
  "Родилоза сироп 150мл": "Дельта",
  "Седалайт бейби капли 30мл": "Дельта",
  "Седалайт тб №40": "Нейро",
  "Сепард тб 25мг №20": "ОТС",
  "Стофексим сусп 100мг/5мл 50мл": "Альфа",
  "Стофексим сусп 50мг/5мл 30мл": "Альфа",
  "Стофексим тб 200мг №12": "Альфа",
  "Стофексим тб 400мг №12": "Альфа",
  "Тавестин амп 1мг/мл 2мл №5": "Бета",
  "Тавестин тб 1мг №20": "Бета",
  "Тадес сусп 2,5мг/5мг 100мл": "Дельта",
  "Тадес тб 5мг №10": "Дельта",
  "Тадрета тб 10мг №20": "Кардио",
  "Тадрета тб 5мг №20": "Кардио",
  "Тадрета тб 5мг №30": "Кардио",
  "Тваксипим 1г фл": "Альфа",
  "Тестобуст Актив капс №120": "GYM",
  "Тиобел р-р 600мг/50мл №1": "Эндо",
  "Тиобел тб 600мг №30": "Эндо",
  "Торизонт инфуз фл 250мл №1": "Дельта",
  "Траволайф леденци №12 Мед+Апельсин": "ОТС",
  "Траволайф леденци №12 Мед+Лимон": "ОТС",
  "Траволайф мазь 20г": "ОТС",
  "Траволайф сироп 100мл": "ОТС",
  "Тривейт мазь 15г": "Гамма",
  "Фарфолекс р-р 200мг 100мл": "Гамма",
  "Фебутен пор саше 100мг №10": "Дельта",
  "Фебутен тб 250мг №20": "Дельта",
  "Фиатфон тб 20мг №30": "Бета",
  "Фиатфон фл 20мг №5": "Бета",
  "Флекси Буст Актив саше 11,8 г. №30": "GYM",
  "Флекси В12 амп 3мл №5": "Нейро",
  "Церебрал Беби капли орал 20мл": "Нейро",
  "Церебрал Голд 50+ капс №30": "Нейро",
  "Церебрал Кидс капли орал 20мл": "Нейро",
  "Церебрал Ког капс №30": "Нейро",
  "Церебрал пит. фл №20": "Нейро",
  "Ципробел сусп 125мг/5мл 60мл": "Дельта",
  "Эзолект тб 20мг №20": "Альфа",
  "Эзолект тб 40мг №20": "Альфа",
  "Эксталонг спрей 100мг/1мл 20мл": "Бета",
  "Эктивейн софтжел капс 500мг №30": "Гамма",
  "Эмглизин мет тб 12,5мг/850мг №14": "Эндо",
  "Эмглизин тб 25мг №14": "Эндо",
  "Энокт амп 4000МЕ №1": "Кардио",
  "Энокт амп 6000МЕ №1": "Кардио",
  "Эспактив капс 80мг/250мг №20": "ОТС",
  "Эспактив Кидс 40мг/5мл сироп 100мл": "Дельта",
  "Эсфаж амп 5мл №5": "Бета",
  "Эсфаж софтжел капс 300мг №30": "Бета"
};

let selectedGroup = "Все группы";
let isSending = false;
let toastTimer = null;

function getTelegram() {
  return window.Telegram?.WebApp || null;
}

function initializeTelegram() {
  const telegram = getTelegram();
  if (!telegram) return;

  telegram.ready();
  telegram.expand();

  try {
    telegram.setHeaderColor("#ffffff");
    telegram.setBackgroundColor("#f7f8fa");
  } catch (_) {}
}

function money(value) {
  return Number(value || 0).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function selectedProducts() {
  return products.filter(product => product.quantity > 0);
}

function totalAmount() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );
}

function totalQuantity() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.quantity,
    0
  );
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function getVisibleProducts() {
  const query = ($("search")?.value || "")
    .trim()
    .toLocaleLowerCase("ru");

  return products.filter(product => {
    const group = productGroups[product.name] || "Без группы";

    const matchesGroup =
      selectedGroup === "Все группы" || group === selectedGroup;

    const searchable =
      `${product.name} ${product.mnn || ""} ${group}`
        .toLocaleLowerCase("ru");

    return matchesGroup && searchable.includes(query);
  });
}

function renderGroups() {
  const container = $("groups");
  if (!container) return;

  const names = [
    ...new Set(Object.values(productGroups))
  ].sort((a, b) => a.localeCompare(b, "ru"));

  const allGroups = ["Все группы", ...names];

  container.innerHTML = "";

  allGroups.forEach(group => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      "group-button" +
      (group === selectedGroup ? " active" : "");

    button.textContent = group;
    button.setAttribute(
      "aria-pressed",
      String(group === selectedGroup)
    );

    button.addEventListener("click", () => {
      selectedGroup = group;

      if ($("activeGroupName")) {
        $("activeGroupName").textContent = group;
      }

      renderGroups();
      renderProducts();
    });

    container.appendChild(button);
  });

  if ($("activeGroupName")) {
    $("activeGroupName").textContent = selectedGroup;
  }
}

function renderProducts() {
  const container = $("products");
  if (!container) return;

  const visible = getVisibleProducts();

  container.innerHTML = "";

  if ($("productCount")) {
    $("productCount").textContent =
      `${visible.length} товаров`;
  }

  if (!visible.length) {
    container.innerHTML =
      '<div class="empty-state">Товары не найдены.</div>';

    updateFooter();
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");

    card.className = "product-card";

    const group =
      productGroups[product.name] || "Без группы";

    card.innerHTML = `
      <div class="product-main">
        <div class="product-information">
          <div class="product-name"></div>
          <div class="product-meta product-mnn"></div>
          <div class="product-meta product-group"></div>
          <div class="product-meta product-details">
            <span class="product-price"></span>
            <span class="product-expiry"></span>
          </div>
        </div>

        <div class="counter">
          <button class="minus" type="button"
            aria-label="Уменьшить количество">−</button>

          <strong class="quantity"></strong>

          <button class="plus" type="button"
            aria-label="Увеличить количество">+</button>
        </div>
      </div>
    `;

    card.querySelector(".product-name").textContent =
      product.name;

    card.querySelector(".product-mnn").textContent =
      `МНН: ${product.mnn || "Не указано"}`;

    card.querySelector(".product-group").textContent =
      `Группа: ${group}`;

    card.querySelector(".product-price").textContent =
      `${money(product.price)} сомони`;

    card.querySelector(".product-expiry").textContent =
      `Срок: ${product.expiry || "Не указан"}`;

    card.querySelector(".quantity").textContent =
      product.quantity;

    const minus = card.querySelector(".minus");

    minus.disabled = product.quantity <= 0;

    minus.addEventListener("click", () => {
      product.quantity = Math.max(
        0,
        product.quantity - 1
      );

      renderProducts();
    });

    card.querySelector(".plus").addEventListener("click", () => {
      product.quantity += 1;
      renderProducts();
    });

    container.appendChild(card);
  });

  updateFooter();
}

function updateFooter() {
  if ($("footerCount")) {
    $("footerCount").textContent = totalQuantity();
  }

  if ($("footerTotal")) {
    $("footerTotal").textContent =
      `${money(totalAmount())} сомони`;
  }
}

function getCustomer() {
  return {
    name: $("customerName")?.value.trim() || "",
    city: $("city")?.value.trim() || "",
    phone: $("phone")?.value.trim() || "",
    pharmacy: $("pharmacy")?.value.trim() || ""
  };
}

function openSummary() {
  const items = selectedProducts();

  if (!items.length) {
    showToast("Сначала выберите товар.");
    return;
  }

  const customer = getCustomer();

  if (
    !customer.name ||
    !customer.city ||
    !customer.phone ||
    !customer.pharmacy
  ) {
    showToast("Заполните все поля заказчика.");
    return;
  }

  $("resultName").textContent = customer.name;
  $("resultCity").textContent = customer.city;
  $("resultPhone").textContent = customer.phone;
  $("resultPharmacy").textContent = customer.pharmacy;

  const list = $("summaryProducts");
  list.innerHTML = "";

  items.forEach(product => {
    const row = document.createElement("div");
    row.className = "summary-product";

    const name = document.createElement("span");
    name.textContent =
      `${product.name} × ${product.quantity}`;

    const subtotal = document.createElement("strong");
    subtotal.textContent =
      `${money(product.price * product.quantity)} сомони`;

    row.append(name, subtotal);
    list.appendChild(row);
  });

  $("resultCount").textContent = totalQuantity();
  $("resultTotal").textContent = money(totalAmount());

  $("summaryModal").classList.remove("hidden");
}

function closeSummary() {
  $("summaryModal")?.classList.add("hidden");
}

function makeReportText() {
  const customer = getCustomer();

  return [
    "BELINDA PHARMA — ЗАЯВКА АПТЕКИ",
    "--------------------------------",
    `Представитель: ${customer.name}`,
    `Область: ${customer.city}`,
    `Телефон: ${customer.phone}`,
    `Объект: ${customer.pharmacy}`,
    "--------------------------------",

    ...selectedProducts().map((product, index) =>
      `${index + 1}. ${product.name} | МНН: ${product.mnn || "—"} | ${product.quantity} шт. | ${money(product.price)} сомони | Срок: ${product.expiry || "—"}`
    ),

    "--------------------------------",
    `Количество: ${totalQuantity()}`,
    `ИТОГО: ${money(totalAmount())} сомони`
  ].join("\n");
}

async function copySummary() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(
        makeReportText()
      );
    } else {
      const area = document.createElement("textarea");

      area.value = makeReportText();
      document.body.appendChild(area);
      area.select();

      document.execCommand("copy");
      area.remove();
    }

    showToast("Текст отчёта скопирован.");

  } catch (error) {
    console.error("Copy error:", error);
    showToast("Не удалось скопировать текст.");
  }
}

async function sendOrder() {
  const button = $("sendOrder");

  if (!button || isSending) return;

  const items = selectedProducts();

  if (!items.length) {
    showToast("Сначала выберите товары.");
    return;
  }

  const customer = getCustomer();

  if (
    !customer.name ||
    !customer.city ||
    !customer.phone ||
    !customer.pharmacy
  ) {
    showToast("Заполните все поля заказчика.");
    return;
  }

  const telegram = getTelegram();

  if (!telegram?.initData) {
    showToast(
      "Откройте Mini App через кнопку бота Telegram."
    );
    return;
  }

  isSending = true;

  const oldText = button.textContent;

  button.disabled = true;
  button.textContent = "⏳ Отправка...";

  try {
    const response = await fetch("/api/order", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Init-Data": telegram.initData
      },

      body: JSON.stringify({
        customer,

        items: items.map(product => ({
          name: product.name,
          mnn: product.mnn,
          expiry: product.expiry,
          price: product.price,
          quantity: product.quantity
        }))
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Ошибка отправки заявки."
      );
    }

    showToast(
      `Заявка ${result.orderNumber} отправлена!`
    );

    telegram.HapticFeedback?.notificationOccurred(
      "success"
    );

    products.forEach(product => {
      product.quantity = 0;
    });

    renderProducts();
    closeSummary();

  } catch (error) {
    console.error("Order error:", error);

    showToast(
      error.message || "Ошибка отправки заявки."
    );

    telegram.HapticFeedback?.notificationOccurred(
      "error"
    );

  } finally {
    isSending = false;
    button.disabled = false;
    button.textContent = oldText;
  }
}

function initializeEvents() {
  $("customerList")?.addEventListener("change", event => {
    const value = event.target.value;

    if (value && $("customerName")) {
      $("customerName").value = value;
    }
  });

  $("search")?.addEventListener(
    "input",
    renderProducts
  );

  $("openSummary")?.addEventListener(
    "click",
    openSummary
  );

  $("closeSummary")?.addEventListener(
    "click",
    closeSummary
  );

  $("copySummary")?.addEventListener(
    "click",
    copySummary
  );

  $("closeApp")?.addEventListener(
    "click",
    closeSummary
  );

  $("sendOrder")?.addEventListener(
    "click",
    sendOrder
  );

  $("summaryModal")?.addEventListener(
    "click",
    event => {
      if (event.target === $("summaryModal")) {
        closeSummary();
      }
    }
  );

  $("settingsButton")?.addEventListener(
    "click",
    () => showToast("Настройки BELINDA PHARMA")
  );
}

function startApplication() {
  initializeTelegram();
  initializeEvents();
  renderGroups();
  renderProducts();
  updateFooter();

  console.info(
    `BELINDA PHARMA: загружено товаров — ${products.length}`
  );
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    startApplication
  );
} else {
  startApplication();
}
