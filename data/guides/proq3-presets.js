/* СОБРАНО СКРИПТОМ Рабочие материалы/скрипты/make_proq3_presets_js.py из заводских пресетов Pro-Q 3 и Pro-Q 4. Не править руками. */
window.FF.addGuide('proq3', {
 "presets": [
  {"folder":"Drums","name":"Kick Fixer","what":"Срезы ниже 21 Гц и выше 10.6 кГц. Гул 143 Гц вырезан на 9 дБ, но на ударе вырез почти уходит. Удар 50 Гц растёт на громком. Середина 580 Гц тише, щелчок 3.2 кГц выше и на пиках прижимается.","use":"сэмпл кика гудит, а удара мало","q4":"в папке Drums, полосы те же"},
  {"folder":"Drums","name":"Snare Salvage","what":"Тело 208 Гц выше, коробка 490 Гц ниже. Верх от 2 кГц в хвосте опущен на 5 дБ, а на ударе раскрывается до +6 дБ: атака яркая, хвост темнее.","use":"снейр или клэп звучит картонно, хвост шипит","q4":"в папке Drums, полосы те же"},
  {"folder":"Drums","name":"Drumbus - Mud Control and Magic","what":"Девять полос, Mid и Side отдельно. Гул около 400 Гц вырезан на 4–6 дБ и открывается на ударах, низ 80 Гц и атака 3 кГц растут на громком. Полка на весь диапазон прижимает всю группу на громком до 8 дБ. Верх 6.5 кГц чуть выше, на пиках тише.","use":"группа барабанов мутная и плоская","q4":"в папке Drums, полосы те же"},
  {"folder":"Mix","name":"Full Range Compression","what":"Две полки перекрывают весь диапазон: в тишине звук на 2 дБ громче, на громком до 7 дБ тише. Работает как компрессор на все частоты сразу, скорость Pro-Q 3 подбирает сам.","use":"нужна лёгкая общая компрессия прямо в эквалайзере","q4":"в папке Drums, но полосы другие"},
  {"folder":"Mix","name":"Mix General Purpose Balancing 2","what":"Семь полос для группы или мастера. Вырезы 3 кГц и 160 Гц (Mid и Side отдельно) на громком возвращаются. Середина 520 Гц, верх от 12 кГц и низ 80 Гц (левый и правый отдельно) подняты и на громком прижимаются. Включён Auto Gain.","use":"группа или микс просят мягкой общей балансировки","q4":"в папке Mixbus, полосы те же"},
  {"folder":"Stereo","name":"Cut Low Side","what":"Срез 100 Гц, 24 дБ/окт только в Side: низ ниже 100 Гц уходит с краёв стерео и остаётся в центре.","use":"на группе синтов, пэдах или мастере низ размазан по стерео","q4":"в папке Utility, полосы те же"}
 ],
 "presetBands": {
  "Drums/Kick Fixer": {"mode":"Zero Latency","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":21,"gain":0.0,"q":0.97,"slope":12,"place":"Stereo"},
    {"n":2,"on":true,"shape":"Bell","hz":143,"gain":-9.27,"q":1.0,"slope":12,"place":"Stereo","dyn":6.79},
    {"n":3,"on":true,"shape":"Bell","hz":50,"gain":0.14,"q":1.19,"slope":12,"place":"Stereo","dyn":5.74},
    {"n":4,"on":true,"shape":"Bell","hz":579,"gain":-3.82,"q":1.0,"slope":12,"place":"Stereo"},
    {"n":5,"on":true,"shape":"Bell","hz":3221,"gain":2.62,"q":0.97,"slope":12,"place":"Stereo","dyn":-3.1},
    {"n":6,"on":true,"shape":"High Cut","hz":10574,"gain":0.0,"q":1.26,"slope":18,"place":"Stereo"}
  ]},
  "Drums/Snare Salvage": {"mode":"Natural Phase","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":208,"gain":4.36,"q":1.03,"slope":12,"place":"Stereo","dyn":-2.63},
    {"n":2,"on":true,"shape":"High Shelf","hz":2035,"gain":-5.41,"q":0.36,"slope":12,"place":"Stereo","dyn":11.68},
    {"n":3,"on":true,"shape":"Bell","hz":490,"gain":-5.03,"q":1.26,"slope":12,"place":"Stereo","dyn":2.65}
  ]},
  "Drums/Drumbus - Mud Control and Magic": {"mode":"Natural Phase","auto_gain":false,"range":30,"bands":[
    {"n":1,"on":true,"shape":"High Shelf","hz":20,"gain":0.0,"q":1.0,"slope":12,"place":"Stereo","dyn":-8.0},
    {"n":2,"on":true,"shape":"Bell","hz":80,"gain":0.0,"q":0.2,"slope":12,"place":"Stereo","dyn":4.0},
    {"n":3,"on":true,"shape":"Bell","hz":3000,"gain":0.0,"q":0.5,"slope":12,"place":"Stereo","dyn":4.0},
    {"n":4,"on":true,"shape":"Bell","hz":409,"gain":-4.0,"q":0.53,"slope":12,"place":"Side","dyn":8.0},
    {"n":5,"on":true,"shape":"Bell","hz":4191,"gain":0.21,"q":1.0,"slope":12,"place":"Stereo"},
    {"n":6,"on":true,"shape":"Bell","hz":6500,"gain":1.0,"q":1.0,"slope":12,"place":"Side","dyn":-6.0},
    {"n":7,"on":true,"shape":"Bell","hz":409,"gain":-6.0,"q":0.56,"slope":12,"place":"Mid","dyn":9.0},
    {"n":8,"on":true,"shape":"Low Shelf","hz":17461,"gain":-1.0,"q":1.0,"slope":12,"place":"Side","dyn":3.0},
    {"n":9,"on":true,"shape":"Bell","hz":6500,"gain":1.0,"q":0.5,"slope":12,"place":"Mid","dyn":-3.0}
  ]},
  "Mix/Full Range Compression": {"mode":"Zero Latency","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Shelf","hz":30000,"gain":1.0,"q":0.5,"slope":12,"place":"Stereo","dyn":-4.5},
    {"n":2,"on":true,"shape":"High Shelf","hz":10,"gain":1.0,"q":0.5,"slope":12,"place":"Stereo","dyn":-4.5}
  ]},
  "Mix/Mix General Purpose Balancing 2": {"mode":"Natural Phase","auto_gain":true,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Bell","hz":2970,"gain":-2.75,"q":0.75,"slope":12,"place":"Stereo","dyn":3.25},
    {"n":2,"on":true,"shape":"Bell","hz":160,"gain":-3.0,"q":1.0,"slope":24,"place":"Mid","dyn":3.2},
    {"n":3,"on":true,"shape":"Bell","hz":160,"gain":-3.0,"q":1.0,"slope":24,"place":"Side","dyn":3.2},
    {"n":6,"on":true,"shape":"Bell","hz":520,"gain":2.0,"q":0.5,"slope":12,"place":"Stereo","dyn":-3.0},
    {"n":7,"on":true,"shape":"High Shelf","hz":12000,"gain":2.5,"q":0.1,"slope":12,"place":"Stereo","dyn":-3.25},
    {"n":8,"on":true,"shape":"Low Shelf","hz":80,"gain":2.5,"q":0.3,"slope":30,"place":"Left","dyn":-3.75},
    {"n":9,"on":true,"shape":"Low Shelf","hz":80,"gain":2.5,"q":0.3,"slope":30,"place":"Right","dyn":-3.75}
  ]},
  "Stereo/Cut Low Side": {"mode":"Zero Latency","auto_gain":false,"range":12,"bands":[
    {"n":1,"on":true,"shape":"Low Cut","hz":100,"gain":0.0,"q":1.0,"slope":24,"place":"Side"}
  ]}
 },
 "presetsCount": 87,
 "presetsNote": "86 из 87 заводских пресетов Pro-Q 3 есть в Pro-Q 4 под теми же именами, нет только пресета «Drums» из корневой папки. У 82 полосы совпадают до цифры (сверено по файлам пресетов), отличаются: Ac Guitar - Mud Removal 2 (Unlinked Stereo), Full Range Compression, Flat 7 Bands, Front Flat 7 Bands. Поэтому здесь только те, что не разобраны на странице Pro-Q 4: пресеты EDM, Bass Balancer, Mix de-clutter, Mix Mud Removal 200Hz, Mix Deharsh 4kHz и Subgroup Sorcery смотри там. Папки в Pro-Q 4 другие: EDM разошлась по Drums и Synth, Instruments по Bass и Guitar, Mix стала Mixbus, Stereo и простые формы лежат в Utility. Мануал Pro-Q 4: из-за обновлённой обработки старый пресет может звучать чуть иначе. Пунктир на схеме: куда полоса уходит при срабатывании динамики."
});
