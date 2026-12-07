/* Volcano 3 по партиям и стилям. Числа: заводские пресеты (Рабочие материалы/пресеты/volcano3.json), заготовки
   источников (Library/Application Support/FabFilter/Volcano 3/Component Presets), мануал Volcano 3 и приёмы из отчёта
   исследования (раздел 6). Различия по стилям словами, без новых чисел. */
window.FF.addGuide('volcano3', {
  parts: {
    intro: 'Выбери, куда ставишь Volcano 3, и стиль музыки: увидишь стартовые настройки, каждую с объяснением. Числа из заводских пресетов и мануала. Дальше доводи на слух и сравнивай с Bypass на одной громкости.',
    styles: [
      { id: 'house', name: 'House', color: '#ff9f43', desc: 'тёплый низ, грув' },
      { id: 'techhouse', name: 'Tech House', color: '#facc15', desc: 'панч, сухо' },
      { id: 'techno', name: 'Techno', color: '#ff4d6d', desc: 'плотность, драйв' },
      { id: 'melodic', name: 'Melodic Techno', color: '#7c5cff', desc: 'широкие пэды' },
      { id: 'afro', name: 'Afro House', color: '#f97316', desc: 'перкуссия' },
      { id: 'organic', name: 'Organic House', color: '#84cc16', desc: 'живые тембры' },
      { id: 'garage', name: 'UK Garage', color: '#22d3ee', desc: 'свинг, чопы' },
      { id: 'downtempo', name: 'Downtempo', color: '#c084fc', desc: 'медленно, воздух' },
      { id: 'ambient', name: 'Ambient', color: '#5eead4', desc: 'длинные хвосты' },
    ],
    list: [
      {
        id: 'bass', name: 'Бас', icon: '🎸',
        note: 'После синта на дорожке баса. Volcano здесь для движения и цвета, не для чистки низа.',
        set: [
          { k: 'Фильтр', v: 'Low Pass, 12 дБ/окт', why: 'Самая частая форма и крутизна в заводских пресетах: Low Pass у 95 фильтров из 275, 12 дБ/окт у 122.' },
          { k: 'Стиль', v: 'Classic или Tube', why: 'Classic взят из синтезатора FabFilter One, Tube мануал советует для синтов.' },
          { k: 'Peak', v: 'около 0.35', why: 'Так в Default Setting. Немного резонанса даёт тёплый характерный тон (мануал).' },
          { k: 'Режим каналов', v: 'Stereo, панорама частоты 0', why: 'Бас в центре: разные частоты слева и справа уводят его в стороны.' },
          { k: 'Движение', v: 'EF со входом Side Chain от кика → Frequency', why: 'Бас меняет яркость на каждом кике (урок «Фильтр слушает кик»).' },
          { k: 'Если нужен саб', v: 'Earth Shaking Sub Synthesis bM', why: 'Три фильтра на 10…28 Гц с резонансом, слайдеры Tune и Sub Amount. Проверяй низ на больших колонках.' },
        ],
        dont: 'Стиль Hollow с большим Peak на низах: он заметно самовозбуждается на низких частотах (мануал), и бас гудит.',
        styles: {
          house: { t: 'Бас дышит с киком: EF от кика с минусом, фильтр чуть закрывается на ударе.' },
          techhouse: { t: 'Коротко и сухо: EF в режиме Transient, фильтр реагирует на сам удар кика.' },
          techno: { t: 'Больше грязи: Drive фильтра вверх или стиль Hard, сравнивай с Bypass.' },
          downtempo: { t: 'Медленное открытие: XLFO в такт на 2 или 4 такта на Frequency.' },
        },
      },
      {
        id: 'drums', name: 'Барабанная петля и группа', icon: '🥁',
        note: 'На петле или группе барабанов. В _01 Basic есть готовые обработки атаки и сжатия.',
        set: [
          { k: 'Фильтр в ритм', v: 'Beat Filter 1 bM', why: 'Два Low Pass (Hard и Gentle), их срез и Drive двигают огибающие (EF). Слайдеры Cutoff, Modulation, Attack, Release, Resonance.' },
          { k: 'Атака ударов', v: 'Transient Shaper RV', why: 'Два колокола на 500 Гц (Hard и Easy Going) и две огибающие. Слайдеры Threshold, Amount, More / Less Transients, Attack, Release.' },
          { k: 'Атака низа и верха отдельно', v: 'Transient Designer Hi & Lo RV', why: 'Полки на 100 Гц и 5 кГц, четыре огибающие, свои слайдеры для низа и верха.' },
          { k: 'Сжатие', v: 'Zuperb Compressor One bM', why: 'Общий Mix 0%: обработку подмешивает слайдер DRY/WET. Ещё Compression, Details, Attack и Release на XY, Drive, Makeup Gain.' },
          { k: 'Свой фильтр от ударов', v: 'EF в режиме Transient → Frequency', why: 'Transient реагирует только на короткие всплески, например удары (мануал).' },
        ],
        dont: 'Перебирать Zuperb Compressor One bM и не трогать DRY/WET: при Mix 0% разницы нет.',
        styles: {
          techno: { t: 'Плотная петля: Beat Filter 1 bM, слайдер Modulation больше, Resonance осторожно.' },
          afro: { t: 'Живая перкуссия: Transient Shaper RV, атаку чуть вверх, чтобы удары читались.' },
          garage: { t: 'Чопы и свинг: короткий Release у EF, фильтр успевает вернуться между ударами.' },
          ambient: { t: 'Мягкая петля: Low Pass стилем Smooth, без резонанса.' },
        },
      },
      {
        id: 'synth', name: 'Лид, плак, кислотная линия', icon: '🎹',
        note: 'Сразу после синта. Здесь Volcano работает как фильтр синтезатора.',
        set: [
          { k: 'Основа', v: 'LFO Wah Wah bM', why: 'Low Pass 785 Гц, стиль Gentle, Peak 0.49, XLFO в такт на 1 такт и огибающая.' },
          { k: 'Стиль', v: 'Hard или Tube', why: 'Hard: перегруз и чистый свист резонанса. Tube: тёплый, мануал советует для синтов.' },
          { k: 'Peak', v: '0.5…0.7', why: 'Заметный резонанс на срезе. Ближе к максимуму фильтр начнёт звенеть сам (мануал).' },
          { k: 'Арпеджио', v: 'Arpeggio 1 bM', why: 'Два XLFO в такт 1/4 и 1/8. Слайдеры Spread, Mod Depth, Glide, Drive, Resonance.' },
          { k: 'Мелодия фильтром', v: 'XLFO со Snap, Level слота на максимум', why: 'Модуляция ровно в 2 октавы, шаги на нотах (урок «Фильтр играет мелодию»).' },
          { k: 'High Quality', v: 'вкл при большом Drive', why: 'Меньше алиасинга от перегруза фильтра (мануал).' },
        ],
        dont: 'Peak на максимуме и выключенный Auto Mute Self-Osc: в паузах между нотами фильтр звенит сам.',
        styles: {
          techno: { t: 'Кислотная линия: стиль Hard, Peak выше, Frequency автоматизируй через Configure в Live.' },
          melodic: { t: 'Плавное раскрытие лида: XLFO в такт на несколько тактов, Glide шагов больше.' },
          house: { t: 'Плак с «вау»: EG на Frequency, короткий спад.' },
          garage: { t: 'Резкие чопы синта: шаговый XLFO на 1/8 по Level фильтра.' },
        },
      },
      {
        id: 'pad', name: 'Пэд и аккорды', icon: '🌫️',
        note: 'На дорожке пэда или аккордов. Здесь главное движение и стерео.',
        set: [
          { k: 'Гейт в ритм', v: 'MS Trance Gate 1 bM', why: 'Mid/Side, четыре Low Pass 48 дБ/окт, два шаговых XLFO по 16 шагов (урок «Разобрать готовый гейт»).' },
          { k: 'Стерео движение', v: 'XLFO → кольцо панорамы частоты', why: 'Левый и правый каналы фильтруются на разных частотах (урок «Стерео движение фильтром»).' },
          { k: 'Готовое стерео', v: 'Gnarly Panned Filters bM', why: 'Три XLFO, слайдеры Center FRQ, Resonance и два XY: скорость и глубина LFO и панорамы.' },
          { k: 'Фейзер', v: 'Funky Phaser RV', why: 'Три All Pass и Low Pass стилем Tube, шесть свободных XLFO. Общий Mix 0%: обработку подмешивает слайдер Mix, скорость слайдер Speed.' },
          { k: 'Хорус', v: 'Deep Slow Chorus bM', why: 'Четыре колокола Classic, четыре свободных XLFO и Delay фильтров. Общий Mix 0%: подмешивает слайдер Dry / Wet.' },
          { k: 'Стиль', v: 'Smooth', why: 'Мягкий, «как сливки в кофе» (мануал): проходы без колючего резонанса.' },
        ],
        dont: 'Включить Mid/Side для ширины и крутить кольцо панорамы: в Mid/Side оно отключено (мануал).',
        styles: {
          melodic: { t: 'Широкие пэды: панорама частоты с медленным XLFO, проверяй в моно (Utility → Mono).' },
          ambient: { t: 'Длинные хвосты: Deep Slow Chorus bM, Speed медленно.' },
          house: { t: 'Аккорды в ритм: XLFO в такт 1/4 на Frequency (урок «Фильтр в ритм трека»).' },
          organic: { t: 'Живой тембр: Funky Phaser RV на малой скорости.' },
        },
      },
      {
        id: 'vocal', name: 'Вокал и вокальные чопы', icon: '🎤',
        note: 'Для цвета и эффектов. Точную коррекцию голоса делай в Pro-Q 4: колокол Volcano нелинейный.',
        set: [
          { k: 'Параллельное сжатие', v: 'Zuperb Parallel Vocal Compression bM', why: 'High Shelf стилем Smooth на 170 Гц и колокол Hollow около 4 кГц, четыре EF. Общий Mix 0%: подмешивает слайдер DRY/WET.' },
          { k: 'Убрать муть', v: 'Audio Mud Remover bM', why: 'Низкая полка 118 Гц и колокола 180 и 588 Гц стилем Clean, колокол Hollow около 1.5 кГц. Слайдер Mud Remove, две огибающие (EF).' },
          { k: 'Яркость', v: 'Audio Enhancer bM', why: 'Полки стилем Gentle и High Shelf Clean на 15 кГц. Слайдеры Enhancer и Center FRQ.' },
          { k: 'Эффект «из-за двери»', v: 'Outside the Club Illusion bM', why: 'Mid/Side, полоса на низах и срез 902 Гц, слайдеры Far / Near и The Door.' },
          { k: 'Старое радио', v: 'Oldie Broken Radio bM', why: 'Срезы стилем Hard на 250 Гц и 1.36 кГц, провал колоколом Clean на 404 Гц. Слайдеры Drive, IM Noise, Center FRQ.' },
        ],
        dont: 'Сравнивать параллельное сжатие с Bypass и не трогать DRY/WET: при Mix 0% звук не меняется.',
        styles: {
          garage: { t: 'Чопы: Outside the Club Illusion bM на брейке, The Door автоматизируй через Configure.' },
          downtempo: { t: 'Тёплый голос: Audio Enhancer bM осторожно, сравнивай на одной громкости.' },
          house: { t: 'Вокальный сэмпл в брейке: Oldie Broken Radio bM, потом выключи к дропу.' },
        },
      },
      {
        id: 'perc', name: 'Перкуссия и хэты', icon: '🪇',
        note: 'На дорожке перкуссии или хэтов.',
        set: [
          { k: 'Ритмичное «удушение»', v: 'Choked Bandpass bM', why: 'Два колокола Hard на 500 Гц, срезы низа и верха (слайдер Bandpass сводит их в полосу), XLFO в такт 1/8. Слайдеры Chk Timing, Chk Depth, EVF Mod, Bandpass, Chk Shape.' },
          { k: 'Говорящая полоса', v: 'Sometimes Beats Talk bM', why: 'Две полосы Band Pass стилем Hard и вырез колоколом. Слайдеры Center FRQ, EVF Depth, LFO Depth, LFO Speed.' },
          { k: 'Бегущий фильтр', v: 'Running Man bM', why: 'Три XLFO в такт: 1/8, 1/8 и 1/2. Слайдеры Cutoff, Mod Depth, Resonance, 2nd Mod.' },
          { k: 'От ударов', v: 'EF в режиме Transient → Frequency', why: 'Фильтр отвечает только на удары, хвосты не трогает (мануал).' },
        ],
        dont: 'Резонанс Band Pass на максимуме на хэтах: фильтр свистит поверх всего микса.',
        styles: {
          afro: { t: 'Перкуссия говорит: Sometimes Beats Talk bM, LFO Speed в темп грува.' },
          techhouse: { t: 'Хэты дышат: Choked Bandpass bM, Chk Depth умеренно.' },
          techno: { t: 'Бегущий фильтр на перкуссии: Running Man bM.' },
        },
      },
      {
        id: 'fx', name: 'Переходы, брейки, эффекты', icon: '🌀',
        note: 'На дорожке эффекта, группе или возврате. Здесь Volcano можно не жалеть.',
        set: [
          { k: 'Нарастание', v: 'Default Setting, Frequency через Configure', why: 'Автоматизируешь частоту Low Pass в Live: открытие к дропу.' },
          { k: 'Безумие', v: 'Screaming Rampage bM', why: 'Четыре Low Pass, три XLFO и EF. Слайдеры Rampage, Scream, Zaps, Center FRQ.' },
          { k: 'Лазер', v: 'Lazer bM', why: 'Low Pass стилем Gentle с Peak 0.8 и свободный XLFO. Слайдеры Speed и Dry/Wet (общий Mix 0%).' },
          { k: 'Разрушение', v: 'Destruction bM', why: 'Срезы стилем Hard и полка Hollow. Слайдеры Destruction, XTRA GAIN, Dry/Wet.' },
          { k: 'Кик из фильтра', v: 'Kick Maker bM', why: 'Low Pass на 34 Гц с Peak на максимуме, четыре огибающие запускаются MIDI-нотами. Нужны MIDI-ноты в Volcano (раздел «В Ableton»).' },
          { k: 'Auto Mute Self-Osc', v: 'вкл', why: 'В тишине брейка звон самовозбуждения глушится (мануал).' },
        ],
        dont: 'Включать эффект на весь трек: Volcano на брейке звучит ярко именно потому, что на дропе его нет.',
        styles: {
          techno: { t: 'Брейк: Screaming Rampage bM на возврате, громкость возврата автоматизируй.' },
          melodic: { t: 'Длинное нарастание: Frequency и Peak автоматизацией на 16 тактов.' },
          ambient: { t: 'Текстура: Lazer bM на малой скорости, Dry/Wet низко.' },
        },
      },
    ],
  },
});
