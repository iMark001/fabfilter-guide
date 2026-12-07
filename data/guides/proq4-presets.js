/* СОБРАНО СКРИПТОМ Рабочие материалы/скрипты/make_proq4_presets_js.py из заводских пресетов Pro-Q 4. Не править руками. */
window.FF.addGuide('proq4', {
 "presets": [
  {"folder":"Drums","name":"EDM Kick 1 - Punch","what":"Подъём 59 и 160 Гц, который на ударе сам убирается, и вырез 1.6 кГц, который на ударе раскрывается: вес между ударами, щелчок только в атаке.","use":"кику не хватает удара и веса"},
  {"folder":"Drums","name":"EDM Kick 2 - Sustain","what":"Низ, верх и 112 Гц опущены в тишине и раскрываются на громком (расширение вверх): кик длиннее и плотнее.","use":"кик короткий и сухой, нужен хвост"},
  {"folder":"Drums","name":"EDM Kick 3 - Click Modifier","what":"Пики около 8 кГц прижимаются очень глубоко, наклон в яркость тоже прижимается на громком: меняет характер щелчка.","use":"щелчок кика режет ухо или его мало"},
  {"folder":"Drums","name":"EDM Kick 4 - Mid Scoop and Click Control","what":"Большой вырез 500 Гц, который на ударе почти полностью открывается, и прижим верха около 6 кГц на пиках.","use":"у кика «картонная» середина в хвосте"},
  {"folder":"Drums","name":"EDM Clap - Mids instead of Highs","what":"Резкий верх около 8 кГц тише (на громком ещё тише), а тело около 640 Гц поднимается на ударе.","use":"клэп или снейр тонкий и колючий"},
  {"folder":"Drums","name":"HiHat 1 - Low Cut and Bright","what":"Пологий срез низа от 1 кГц, на ударе спектр наклоняется в яркость, а пики 2.4 и 8 кГц и верх выше 10 кГц прижимаются.","use":"хэтам нужна яркость без песка"},
  {"folder":"Drums","name":"HiHat 2 - Accenting High-Mids","what":"Подчёркивает верхнюю середину, а самый верх выше 7 кГц и резонанс 4.8 кГц прижимает на пиках.","use":"хэты шипят, а хочется чёткости"},
  {"folder":"Drums","name":"Programmed Percussion Punch","what":"Расширение вверх в четырёх зонах (51, 213 Гц, 2.7 и 9 кГц): удары перкуссии выпрыгивают.","use":"перкуссия вялая, тонет в миксе"},
  {"folder":"Drums","name":"Drumbus Punch","what":"Подъём низа 160 Гц и верха от 2.2 кГц, которые прижимаются на громком, спектральная чистка около 1 кГц, режим Subtle.","use":"группа барабанов без панча"},
  {"folder":"Drums","name":"Drumbus Impact","what":"Верх от 1.3 кГц раскрывается на ударе, низ 125 Гц прижимается на громком, спектральный наклон, режим Subtle. Левый и правый каналы отдельно.","use":"барабаны не пробиваются через плотный микс"},
  {"folder":"Bass","name":"Classic Synth Bass EQ","what":"Вес 53 и 89 Гц, вырез около 950 Гц, немного присутствия около 3.3 кГц, режим Subtle.","use":"синт-бас без веса и читаемости"},
  {"folder":"Bass","name":"Synth Bass Mid Layer","what":"Крутой срез 110 Гц (36 дБ/окт) с прижатым резонансом у границы: только средний слой баса, саб отдельно.","use":"бас собран из слоёв: саб и средний"},
  {"folder":"Bass","name":"Nail the Bass Down","what":"Срез 39 Гц, полка 123 Гц прижимается от энергии саба 38–82 Гц, узкие вырезы резонансов 126, 160, 321 Гц, режим Subtle.","use":"низ гуляет и бубнит, нужен жёсткий контроль"},
  {"folder":"Bass","name":"Bass Balancer","what":"Подъёмы 87, 261, 788 Гц и 2.5 кГц, которые на громком полностью уходят: тихие ноты получают вес и атаку, громкие не раздуваются.","use":"ноты баса звучат неровно"},
  {"folder":"Synth","name":"Push Pad into Background","what":"Срез низа 159 Гц и пологий срез верха 4 кГц, вырез 86 Гц в Side и 5.8 кГц в Mid: пэд отходит назад.","use":"пэд лезет вперёд и мешает лиду и вокалу"},
  {"folder":"Synth","name":"Width and Warmth","what":"Подъём краёв (Side) на 164 Гц и выше 930 Гц, вырез 515 Гц в середине: шире и теплее.","use":"пэд или посыл ревера узкий и холодный (на клубном треке проверь низ в моно)"},
  {"folder":"Synth","name":"EDM Trance Pluck - Mid Side Separation","what":"Середина 337 Гц и края 2 кГц опущены и раскрываются на атаке нот: плак шире и щёлкает, хвосты спокойнее.","use":"широкий плак мутный"},
  {"folder":"Synth","name":"EDM Complextro - Mid Side Mayhem","what":"Креатив: на громком края раскрываются, а середина прижимается в пяти и четырёх зонах. Стерео «дышит».","use":"нужно живое движение стерео у синта"},
  {"folder":"Sends","name":"Send FX Cleanup","what":"Пологий срез низа от 514 Гц и широкая спектральная чистка резонансов около 1.6 кГц на обоих каналах.","use":"на посыле ревер или дилей, а низ и звон мешают"},
  {"folder":"Sends","name":"Notches for Delay Send","what":"Срезы 167 Гц и 3.5 кГц, большой подъём 710 Гц и две режекции: окраска дилея. Автор советует выделить все точки и автоматизировать частоту.","use":"нужна характерная текстура дилея"},
  {"folder":"Sends","name":"Delay Stereo to Middle Movement","what":"Хвост дилея переезжает из широкого стерео к центру, пока затухает. Режим Subtle.","use":"пинг-понг дилей слишком широкий и плоский"},
  {"folder":"Mixbus","name":"Width with Control","what":"Срез Side ниже 94 Гц (низ в моно), края шире с динамикой и спектральной полкой, середина спокойнее.","use":"надо расширить группу или пэды, не теряя моно-низ"},
  {"folder":"Mixbus","name":"Mix de-clutter","what":"Вырез 286 Гц, который на громком возвращается: середина чище, удары не теряют тела.","use":"микс или группа мутные в низкой середине"},
  {"folder":"Mixbus","name":"Mix Mud Removal 200Hz","what":"Вырез 195 Гц на левом и правом канале, который на громком возвращается.","use":"гул около 200 Гц на группе"},
  {"folder":"Mixbus","name":"Mix Deharsh 4kHz","what":"Очень узкая динамическая полоса 4 кГц, прижимается на пиках. Автор: расширь Q, если нужно заметнее.","use":"резкость на 4 кГц появляется только местами"},
  {"folder":"Mixbus","name":"Subgroup Sorcery","what":"Пять зон (80, 131, 523 Гц, 2 и 3.7 кГц) мягко прижимаются на громком: как многополосный компрессор.","use":"группа неровная по частотам"},
  {"folder":"Mixbus","name":"Dynamic Smiley Curve","what":"Лёгкий «смайл»: середина 518 Гц чуть ниже, низ и верх чуть выше, всё динамически.","use":"сложный звук нужно чуть «открыть»"},
  {"folder":"Aces","name":"De-Harsher","what":"Тонко прижимает 2.5 и 4.9 кГц, когда они выпирают; наклон не даёт звуку потускнеть.","use":"звук слегка колючий в верхней середине"},
  {"folder":"Aces","name":"Musical Low Cut Filter","what":"Срез 69 Гц, у которого резонанс у границы раскрывается на ударах, а саб ниже прижимается. Выдели все точки и двигай вместе.","use":"обычный срез низа делает звук безжизненным"}
 ],
 "presetBands": {
  "Drums/EDM Kick 1 - Punch": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":59,"gain":4.76,"q":0.64,"slope":12.0,"place":"Stereo","dyn":-6.56,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":1619,"gain":-3.59,"q":0.51,"slope":12.0,"place":"Stereo","dyn":7.05,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":159,"gain":1.47,"q":1.56,"slope":12.0,"place":"Stereo","dyn":-5.85,"spectral":false,"ext_sc":false}
  ]},
  "Drums/EDM Kick 2 - Sustain": {"mode":"Natural Phase","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Shelf","hz":165,"gain":-3.2,"q":0.15,"slope":6.0,"place":"Stereo","dyn":7.14,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"High Shelf","hz":1130,"gain":-4.0,"q":0.3,"slope":12.0,"place":"Stereo","dyn":6.97,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":112,"gain":-2.93,"q":1.89,"slope":12.0,"place":"Stereo","dyn":3.77,"spectral":false,"ext_sc":false}
  ]},
  "Drums/EDM Kick 3 - Click Modifier": {"mode":"Natural Phase","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":8218,"gain":-1.5,"q":0.29,"slope":12.0,"place":"Stereo","dyn":-30.0,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Flat Tilt","hz":1200,"gain":2.0,"q":0.2,"slope":12.0,"place":"Stereo","dyn":-6.0,"spectral":false,"ext_sc":false}
  ]},
  "Drums/EDM Kick 4 - Mid Scoop and Click Control": {"mode":"Natural Phase","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":507,"gain":-17.47,"q":0.48,"slope":12.0,"place":"Stereo","dyn":17.21,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Flat Tilt","hz":634,"gain":-2.98,"q":0.2,"slope":12.0,"place":"Stereo","dyn":5.26,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":5941,"gain":0.49,"q":2.02,"slope":12.0,"place":"Stereo","dyn":-9.6,"spectral":false,"ext_sc":false}
  ]},
  "Drums/EDM Clap - Mids instead of Highs": {"mode":"Natural Phase","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":8308,"gain":-4.4,"q":1.74,"slope":12.0,"place":"Stereo","dyn":-10.44,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":637,"gain":0.0,"q":1.0,"slope":12.0,"place":"Stereo","dyn":15.77,"spectral":false,"ext_sc":false}
  ]},
  "Drums/HiHat 1 - Low Cut and Bright": {"mode":"Natural Phase","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Flat Tilt","hz":1200,"gain":0.0,"q":1.0,"slope":12.0,"place":"Stereo","dyn":20.0,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"High Shelf","hz":10000,"gain":0.0,"q":0.5,"slope":12.0,"place":"Stereo","dyn":-14.0,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Low Cut","hz":1000,"gain":0.0,"q":0.97,"slope":6.0,"place":"Stereo"},
    {"n":4,"on":true,"shape":"Bell","hz":8000,"gain":0.0,"q":3.03,"slope":12.0,"place":"Stereo","dyn":-9.9,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":2405,"gain":0.0,"q":4.0,"slope":12.0,"place":"Stereo","dyn":-6.0,"spectral":false,"ext_sc":false}
  ]},
  "Drums/HiHat 2 - Accenting High-Mids": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Flat Tilt","hz":800,"gain":0.0,"q":1.0,"slope":12.0,"place":"Stereo","dyn":12.0,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"High Shelf","hz":7000,"gain":4.0,"q":1.0,"slope":36.0,"place":"Stereo","dyn":-16.0,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Low Cut","hz":513,"gain":0.0,"q":0.97,"slope":6.0,"place":"Stereo"},
    {"n":4,"on":true,"shape":"Bell","hz":8000,"gain":0.0,"q":3.03,"slope":12.0,"place":"Stereo","dyn":-9.9,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":4800,"gain":0.0,"q":12.0,"slope":12.0,"place":"Stereo","dyn":-13.3,"spectral":false,"ext_sc":false},
    {"n":6,"on":true,"shape":"Bell","hz":668,"gain":-3.0,"q":0.42,"slope":12.0,"place":"Stereo","dyn":-12.0,"spectral":false,"ext_sc":false}
  ]},
  "Drums/Programmed Percussion Punch": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":51,"gain":-0.0,"q":1.0,"slope":12.0,"place":"Stereo","dyn":7.01,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":213,"gain":0.13,"q":1.0,"slope":12.0,"place":"Stereo","dyn":4.43,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":2665,"gain":0.0,"q":0.78,"slope":12.0,"place":"Stereo","dyn":4.94,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":8961,"gain":0.0,"q":1.0,"slope":12.0,"place":"Stereo","dyn":5.1,"spectral":false,"ext_sc":false}
  ]},
  "Drums/Drumbus Punch": {"mode":"Zero Latency","character":"Subtle","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Shelf","hz":160,"gain":1.72,"q":1.0,"slope":12.0,"place":"Stereo","dyn":-4.85,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"High Shelf","hz":2243,"gain":1.98,"q":1.0,"slope":12.0,"place":"Stereo","dyn":-1.77,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":11344,"gain":1.66,"q":1.3,"slope":12.0,"place":"Stereo"},
    {"n":4,"on":true,"shape":"Bell","hz":9155,"gain":-0.95,"q":1.0,"slope":12.0,"place":"Stereo","dyn":-1.23,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":951,"gain":-0.13,"q":0.51,"slope":12.0,"place":"Stereo","dyn":-3.61,"spectral":true,"ext_sc":false}
  ]},
  "Drums/Drumbus Impact": {"mode":"Zero Latency","character":"Subtle","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Flat Tilt","hz":172,"gain":0.0,"q":0.04,"slope":12.0,"place":"Left","dyn":-3.5,"spectral":true,"ext_sc":false},
    {"n":2,"on":true,"shape":"Low Shelf","hz":125,"gain":1.0,"q":1.0,"slope":16.4,"place":"Left","dyn":-4.0,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"High Shelf","hz":1328,"gain":1.0,"q":0.8,"slope":9.0,"place":"Left","dyn":0.65,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"High Shelf","hz":1328,"gain":1.0,"q":0.8,"slope":9.0,"place":"Right","dyn":0.65,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Flat Tilt","hz":172,"gain":0.0,"q":0.04,"slope":12.0,"place":"Right","dyn":-3.5,"spectral":true,"ext_sc":false},
    {"n":6,"on":true,"shape":"Low Shelf","hz":125,"gain":1.0,"q":1.0,"slope":16.4,"place":"Right","dyn":-4.0,"spectral":false,"ext_sc":false}
  ]},
  "Bass/Classic Synth Bass EQ": {"mode":"Zero Latency","character":"Subtle","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":53,"gain":3.7,"q":0.98,"slope":20.7,"place":"Stereo"},
    {"n":2,"on":true,"shape":"Bell","hz":945,"gain":-1.76,"q":0.83,"slope":12.0,"place":"Stereo"},
    {"n":3,"on":true,"shape":"Bell","hz":196,"gain":0.59,"q":1.47,"slope":12.0,"place":"Stereo","dyn":-2.68,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":89,"gain":2.78,"q":2.63,"slope":12.0,"place":"Stereo"},
    {"n":5,"on":true,"shape":"Bell","hz":3349,"gain":0.96,"q":1.0,"slope":12.0,"place":"Stereo"}
  ]},
  "Bass/Synth Bass Mid Layer": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":110,"gain":0.0,"q":0.95,"slope":36.0,"place":"Stereo"},
    {"n":2,"on":true,"shape":"Bell","hz":110,"gain":0.0,"q":4.7,"slope":12.0,"place":"Stereo","dyn":-8.91,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Low Shelf","hz":506,"gain":1.15,"q":1.0,"slope":12.0,"place":"Stereo","dyn":-3.29,"spectral":false,"ext_sc":false,"free":[187,760]}
  ]},
  "Bass/Nail the Bass Down": {"mode":"Zero Latency","character":"Subtle","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":39,"gain":0.0,"q":1.74,"slope":18.0,"place":"Stereo"},
    {"n":2,"on":true,"shape":"Low Shelf","hz":123,"gain":3.39,"q":0.55,"slope":16.6,"place":"Stereo","dyn":-13.54,"spectral":false,"ext_sc":false,"free":[38,82]},
    {"n":4,"on":true,"shape":"Bell","hz":160,"gain":-2.2,"q":18.97,"slope":12.0,"place":"Stereo","dyn":-4.02,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":321,"gain":-2.5,"q":4.0,"slope":12.0,"place":"Stereo","dyn":-4.0,"spectral":false,"ext_sc":false},
    {"n":6,"on":true,"shape":"Bell","hz":126,"gain":-2.82,"q":10.65,"slope":12.0,"place":"Stereo","dyn":-2.21,"spectral":false,"ext_sc":false},
    {"n":7,"on":true,"shape":"Bell","hz":74,"gain":-0.5,"q":0.97,"slope":12.0,"place":"Stereo","dyn":-2.0,"spectral":false,"ext_sc":false}
  ]},
  "Bass/Bass Balancer": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":87,"gain":4.0,"q":1.12,"slope":12.0,"place":"Stereo","dyn":-4.0,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":261,"gain":5.0,"q":0.86,"slope":12.0,"place":"Stereo","dyn":-5.0,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":788,"gain":3.0,"q":0.77,"slope":12.0,"place":"Stereo","dyn":-3.0,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":2456,"gain":6.0,"q":0.88,"slope":12.0,"place":"Stereo","dyn":-6.0,"spectral":false,"ext_sc":false}
  ]},
  "Synth/Push Pad into Background": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":159,"gain":0.0,"q":0.72,"slope":20.0,"place":"Stereo"},
    {"n":2,"on":true,"shape":"High Cut","hz":4083,"gain":0.0,"q":0.27,"slope":7.5,"place":"Stereo"},
    {"n":3,"on":true,"shape":"Bell","hz":334,"gain":-1.08,"q":0.76,"slope":12.0,"place":"Stereo"},
    {"n":4,"on":true,"shape":"Bell","hz":86,"gain":-4.21,"q":0.39,"slope":12.0,"place":"Side"},
    {"n":5,"on":true,"shape":"Bell","hz":5773,"gain":-2.39,"q":0.34,"slope":12.0,"place":"Mid"}
  ]},
  "Synth/Width and Warmth": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":2712,"gain":0.8,"q":0.48,"slope":12.0,"place":"Stereo","dyn":0.7,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":164,"gain":3.5,"q":0.13,"slope":14.5,"place":"Side","dyn":-1.72,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"High Shelf","hz":931,"gain":1.25,"q":1.0,"slope":12.0,"place":"Side","dyn":1.3,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":515,"gain":-1.84,"q":0.55,"slope":12.0,"place":"Mid"},
    {"n":5,"on":true,"shape":"Bell","hz":212,"gain":0.7,"q":0.25,"slope":18.0,"place":"Left","dyn":-1.63,"spectral":false,"ext_sc":false,"free":[123,332]},
    {"n":6,"on":true,"shape":"Bell","hz":212,"gain":0.7,"q":0.25,"slope":18.0,"place":"Right","dyn":-1.63,"spectral":false,"ext_sc":false,"free":[123,332]}
  ]},
  "Synth/EDM Trance Pluck - Mid Side Separation": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":2019,"gain":-1.76,"q":0.29,"slope":12.0,"place":"Side","dyn":5.45,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":337,"gain":-3.52,"q":0.51,"slope":12.0,"place":"Mid","dyn":4.86,"spectral":false,"ext_sc":false}
  ]},
  "Synth/EDM Complextro - Mid Side Mayhem": {"mode":"Natural Phase","character":"Clean","auto_gain":true,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":140,"gain":-5.0,"q":1.0,"slope":12.0,"place":"Side","dyn":6.5,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":374,"gain":-5.0,"q":1.0,"slope":12.0,"place":"Side","dyn":6.5,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":936,"gain":-5.0,"q":1.0,"slope":12.0,"place":"Side","dyn":6.5,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":3191,"gain":-5.0,"q":1.0,"slope":12.0,"place":"Side","dyn":6.5,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":7656,"gain":-5.0,"q":1.0,"slope":12.0,"place":"Side","dyn":6.5,"spectral":false,"ext_sc":false},
    {"n":6,"on":true,"shape":"Bell","hz":247,"gain":5.0,"q":1.0,"slope":12.0,"place":"Mid","dyn":-7.0,"spectral":false,"ext_sc":false},
    {"n":7,"on":true,"shape":"Bell","hz":669,"gain":5.0,"q":1.0,"slope":12.0,"place":"Mid","dyn":-7.0,"spectral":false,"ext_sc":false},
    {"n":8,"on":true,"shape":"Bell","hz":1845,"gain":5.0,"q":1.0,"slope":12.0,"place":"Mid","dyn":-7.0,"spectral":false,"ext_sc":false},
    {"n":9,"on":true,"shape":"Bell","hz":5475,"gain":5.0,"q":1.0,"slope":12.0,"place":"Mid","dyn":-7.0,"spectral":false,"ext_sc":false}
  ]},
  "Sends/Send FX Cleanup": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":514,"gain":0.0,"q":0.58,"slope":4.5,"place":"Stereo"},
    {"n":2,"on":true,"shape":"Bell","hz":1626,"gain":0.0,"q":0.18,"slope":16.5,"place":"Left","dyn":-19.51,"spectral":true,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":1626,"gain":0.0,"q":0.18,"slope":16.5,"place":"Right","dyn":-19.51,"spectral":true,"ext_sc":false}
  ]},
  "Sends/Notches for Delay Send": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":167,"gain":0.0,"q":3.65,"slope":12.0,"place":"Stereo"},
    {"n":2,"on":true,"shape":"High Cut","hz":3479,"gain":0.0,"q":4.37,"slope":12.0,"place":"Stereo"},
    {"n":3,"on":true,"shape":"Bell","hz":710,"gain":21.44,"q":1.0,"slope":12.0,"place":"Stereo"},
    {"n":4,"on":true,"shape":"Notch","hz":363,"gain":0.92,"q":0.39,"slope":12.0,"place":"Stereo"},
    {"n":5,"on":true,"shape":"Notch","hz":1411,"gain":-6.0,"q":0.58,"slope":12.0,"place":"Stereo"}
  ]},
  "Sends/Delay Stereo to Middle Movement": {"mode":"Zero Latency","character":"Subtle","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":false,"shape":"Bell","hz":1142,"gain":-0.72,"q":0.19,"slope":30.0,"place":"Stereo","dyn":7.37,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":1405,"gain":-2.2,"q":0.15,"slope":12.0,"place":"Side","dyn":11.86,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"High Shelf","hz":94,"gain":6.95,"q":1.0,"slope":12.0,"place":"Stereo"},
    {"n":4,"on":true,"shape":"High Cut","hz":8715,"gain":0.0,"q":1.46,"slope":18.0,"place":"Stereo"},
    {"n":5,"on":true,"shape":"Bell","hz":523,"gain":-0.46,"q":1.0,"slope":12.0,"place":"Stereo"},
    {"n":6,"on":true,"shape":"Bell","hz":1201,"gain":9.3,"q":0.2,"slope":12.0,"place":"Mid","dyn":-16.8,"spectral":false,"ext_sc":false}
  ]},
  "Mixbus/Width with Control": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":94,"gain":0.0,"q":0.98,"slope":12.0,"place":"Side"},
    {"n":2,"on":true,"shape":"Low Shelf","hz":100,"gain":1.0,"q":3.86,"slope":9.0,"place":"Side","dyn":4.0,"spectral":false,"ext_sc":false,"free":[100,165]},
    {"n":3,"on":true,"shape":"High Shelf","hz":2424,"gain":1.85,"q":0.49,"slope":9.0,"place":"Side","dyn":-2.0,"spectral":true,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":876,"gain":0.2,"q":0.24,"slope":12.0,"place":"Side","dyn":0.3,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"High Shelf","hz":255,"gain":0.0,"q":0.25,"slope":7.5,"place":"Mid","dyn":-1.5,"spectral":true,"ext_sc":false},
    {"n":6,"on":true,"shape":"Low Shelf","hz":50,"gain":0.0,"q":3.78,"slope":9.0,"place":"Mid","dyn":0.4,"spectral":false,"ext_sc":false,"free":[46,130]}
  ]},
  "Mixbus/Mix de-clutter": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":286,"gain":-3.0,"q":1.0,"slope":12.0,"place":"Stereo","dyn":3.0,"spectral":false,"ext_sc":false}
  ]},
  "Mixbus/Mix Mud Removal 200Hz": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":195,"gain":-2.0,"q":1.1,"slope":24.0,"place":"Left","dyn":2.0,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":195,"gain":-2.0,"q":1.1,"slope":24.0,"place":"Right","dyn":2.0,"spectral":false,"ext_sc":false}
  ]},
  "Mixbus/Mix Deharsh 4kHz": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":4030,"gain":0.0,"q":40.0,"slope":12.0,"place":"Stereo","dyn":-4.0,"spectral":false,"ext_sc":false}
  ]},
  "Mixbus/Subgroup Sorcery": {"mode":"Natural Phase","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Shelf","hz":80,"gain":0.0,"q":0.73,"slope":12.0,"place":"Stereo","dyn":-3.0,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"High Shelf","hz":3653,"gain":0.0,"q":0.73,"slope":12.0,"place":"Stereo","dyn":-3.0,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":131,"gain":0.0,"q":0.65,"slope":12.0,"place":"Stereo","dyn":-3.0,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":523,"gain":0.0,"q":0.65,"slope":12.0,"place":"Stereo","dyn":-3.0,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":2093,"gain":0.0,"q":0.65,"slope":12.0,"place":"Stereo","dyn":-3.0,"spectral":false,"ext_sc":false}
  ]},
  "Mixbus/Dynamic Smiley Curve": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":518,"gain":-1.75,"q":0.24,"slope":12.0,"place":"Stereo","dyn":1.5,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"High Shelf","hz":3795,"gain":1.5,"q":0.17,"slope":7.5,"place":"Stereo","dyn":0.9,"spectral":false,"ext_sc":false,"free":[9229,20000]},
    {"n":3,"on":true,"shape":"Low Shelf","hz":90,"gain":1.0,"q":0.3,"slope":7.5,"place":"Stereo","dyn":0.5,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"High Shelf","hz":1500,"gain":0.0,"q":0.5,"slope":7.7,"place":"Stereo","dyn":-1.0,"spectral":false,"ext_sc":false,"free":[5559,10440]},
    {"n":5,"on":true,"shape":"Low Shelf","hz":400,"gain":0.0,"q":1.0,"slope":24.0,"place":"Stereo","dyn":-1.0,"spectral":false,"ext_sc":false}
  ]},
  "Aces/De-Harsher": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":2463,"gain":0.0,"q":1.98,"slope":18.0,"place":"Stereo","dyn":-1.8,"spectral":false,"ext_sc":false},
    {"n":2,"on":true,"shape":"Bell","hz":4878,"gain":-0.4,"q":0.45,"slope":18.0,"place":"Stereo","dyn":-0.75,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Flat Tilt","hz":1000,"gain":-0.2,"q":1.0,"slope":12.0,"place":"Stereo","dyn":0.7,"spectral":false,"ext_sc":false,"free":[1650,15078]},
    {"n":4,"on":true,"shape":"Bell","hz":101,"gain":-0.1,"q":0.35,"slope":12.0,"place":"Stereo","dyn":0.4,"spectral":false,"ext_sc":false,"free":[1695,6882]}
  ]},
  "Aces/Musical Low Cut Filter": {"mode":"Zero Latency","character":"Clean","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":69,"gain":0.0,"q":0.41,"slope":18.0,"place":"Stereo"},
    {"n":2,"on":true,"shape":"Low Shelf","hz":82,"gain":0.0,"q":4.15,"slope":12.0,"place":"Stereo","dyn":14.76,"spectral":false,"ext_sc":false},
    {"n":3,"on":true,"shape":"Bell","hz":57,"gain":0.0,"q":1.31,"slope":12.0,"place":"Stereo","dyn":-10.45,"spectral":false,"ext_sc":false},
    {"n":4,"on":true,"shape":"Bell","hz":113,"gain":0.0,"q":2.04,"slope":12.0,"place":"Stereo","dyn":5.18,"spectral":false,"ext_sc":false},
    {"n":5,"on":true,"shape":"Bell","hz":637,"gain":-1.87,"q":0.62,"slope":12.0,"place":"Stereo","dyn":1.28,"spectral":false,"ext_sc":false},
    {"n":6,"on":true,"shape":"High Shelf","hz":2356,"gain":-1.0,"q":0.2,"slope":9.4,"place":"Stereo","dyn":-1.0,"spectral":false,"ext_sc":false,"free":[8127,20000]}
  ]}
 },
 "presetsNote": "Полосы и числа взяты прямо из файлов заводских пресетов (Документы/FabFilter/Presets/Pro-Q 4). Описание «что делает» прочитано по этим полосам и по описанию автора пресета. Пунктир на схеме: куда полоса уходит при срабатывании динамики."
});
