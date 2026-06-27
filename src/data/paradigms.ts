/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Paradigm, ComparisonRow, Citation } from '../types';

export const APP_TITLE = "Эволюция человеческого бытия";
export const APP_SUBTITLE = "Аналитическое исследование высших экзистенциальных качеств и действий по ключевым духовным, философским и системным парадигмам";

export const INTRO_TITLE = "Введение в методологию экзистенциального синтеза";
export const INTRO_TEXT = "Стремление к достижению оптимального жизненного состояния, часто обозначаемого в современной терминологии как «лучшая версия себя», представляет собой сквозную тему в истории человеческой мысли. Данное исследование посвящено детальному анализу семи фундаментальных парадигм — от древних священных текстов до современных информационно-вычислительных моделей. Каждая из этих систем предлагает уникальный набор принципов, позволяющих минимизировать внутренний хаос и максимизировать онтологическую эффективность индивида. На основе анализа исторических источников, философских трактатов и системных гипотез для каждого учения выделены два наиболее мощных, простых и эффективных качества или действия, определяющих успех человеческого существования.";

export const PARADIGMS: Paradigm[] = [
  {
    id: "moses",
    num: 1,
    title: "Парадигма Моисея",
    subTitle: "Онтологическая дисциплина завета",
    intro: "Система законов, переданная через Моисея, исторически зафиксирована как Декалог, или «Десять слов» (aseret ha-d'varim), служащий фундаментом иудейского права и ethics. Важно подчеркнуть, что в традиционном теологическом понимании соблюдение Закона Моисея не являлось способом «заслуживания» спасения; напротив, оно выступало благоговейным и благодарственным ответом на уже дарованное Богом освобождение из рабства. Анализ структуры Декалога выявляет четкое разделение обязанностей на две скрижали: вертикальные обязательства перед Творцом и горизонтальные обязательства перед человеческим сообществом.",
    firstQuality: {
      title: "Абсолютная теоцентрическая лояльность",
      desc: "Первым и наиболее мощным действием в рамках моисеевой модели является исключительное признание единого Источника бытия и категорический отказ от идолопоклонства. В терминах Декалога это выражается в запрете иметь других богов и создавать гравированные изображения (кумиры). Системный смысл данного действия заключается в центрировании психики и воли индивида вокруг трансцендентного абсолюта. Отказ от идолопоклонства предохраняет личность от фрагментации — поклонения ложным суррогатам (богатству, статусу, эго). Закреплением этой лояльности служит соблюдение Шаббата (субботнего покоя), что интегрирует духовную гигиену в еженедельный жизненный цикл.",
      interactiveTitle: "Отказ от идолов и суррогатов",
      interactivePrompt: "Насколько вы свободны от зависимости перед современными «идолами» (деньгами, статусом, мнением окружающих)? Оцените по шкале от 1 до 10:"
    },
    secondQuality: {
      title: "Неукоснительное уважение экзистенциальных границ ближнего",
      desc: "Вторым базовым качеством является строгое соблюдение межчеловеческих границ, сформулированное в виде преимущественно негативных (запрещающих) заповедей второй скрижали, таких как запреты на убийство, прелюбодеяние, кражу, ложное свидетельство и зависть. Негативные формулировки эффективно очерчивают границы дозволенного, предотвращая межличностную энтропию и социальный хаос. Особое место здесь занимает заповедь о почитании родителей, которую иудейские мудрецы считают тяжелейшей по значению, поскольку она связывает вертикальный долг перед Богом с горизонтальным долгом перед обществом.",
      interactiveTitle: "Соблюдение экзистенциальных границ",
      interactivePrompt: "Оцените степень вашей осознанности в уважении границ других людей и почитании родителей:"
    },
    theme: {
      bg: "bg-amber-50",
      cardBg: "bg-white",
      text: "text-amber-900",
      primary: "bg-amber-700 hover:bg-amber-800 text-white",
      accent: "text-amber-600 border-amber-500",
      lightAccent: "bg-amber-100 text-amber-800",
      ring: "focus-within:ring-amber-500",
      gradient: "from-amber-700 via-amber-600 to-yellow-600"
    },
    iconName: "Scroll"
  },
  {
    id: "jesus",
    num: 2,
    title: "Христоцентрическое учение",
    subTitle: "Радикальная любовь и онтологическое преображение",
    intro: "В новозаветной теологии Иисус Христос осуществляет радикальную редукцию сложной системы моисеева закона, насчитывающей множество предписаний, сводя ее к двум фундаментальным заповедям любви, заимствованным из Второзакония и Левита. Этот шаг переводит фокус с внешнего формального соблюдения правил на внутреннюю чистоту мотивов сердца и сознания.",
    firstQuality: {
      title: "Тотальная вертикальная любовь к Богу",
      desc: "Первым предельным качеством является всеобъемлющая любовь к Богу, задействующая все уровни человеческого существа — сердце, душу, разум и крепость. Данное действие опирается на древнюю молитву «Шема» (Shema), которая требует активного слушания, переходящего в тотальное послушание и верность. Христос призывает человека полностью отдать себя Богу («отдавать Божье Богу»), поскольку человек несет на себе образ Божий. В терминах практического применения эта любовь характеризуется четырьмя атрибутами: абсолютной преданностью, готовностью к самопожертвованию, непрестанным духовным поиском и инвестированием жизненного времени.",
      interactiveTitle: "Тотальное послушание и верность образу",
      interactivePrompt: "Насколько вы преданны своему духовному поиску и готовы инвестировать жизненное время в вечные смыслы?"
    },
    secondQuality: {
      title: "Горизонтальная эмпатическая любовь к ближнему",
      desc: "Вторым качеством является любовь к ближнему, равная любви к самому себе. Христос возводит это требование в ранг универсального этического принципа, где ближним признается любой человек, нуждающийся в помощи, независимо от национальных или религиозных барьеров. Истинное проявление этого качества подтверждается практическими действиями — милосердием, прощением обид и отказом от осуждения. Как отмечал апостол Павел, любовь является конечной целью любого нравственного предписания, рождаясь из чистого сердца, доброй совести и нелицемерной веры.",
      interactiveTitle: "Безусловная эмпатия и прощение",
      interactivePrompt: "Оцените вашу готовность помогать другим без осуждения и искренне прощать обиды:"
    },
    theme: {
      bg: "bg-rose-50",
      cardBg: "bg-white",
      text: "text-rose-950",
      primary: "bg-rose-700 hover:bg-rose-800 text-white",
      accent: "text-rose-600 border-rose-500",
      lightAccent: "bg-rose-100 text-rose-800",
      ring: "focus-within:ring-rose-500",
      gradient: "from-rose-700 via-rose-600 to-red-500"
    },
    iconName: "Heart"
  },
  {
    id: "buddha",
    num: 3,
    title: "Буддийская философия",
    subTitle: "Пробуждение сознания и прекращение страдания",
    intro: "Буддизм представляет собой строго практическое учение о трансформации ума, направленное на преодоление сансарического круга страданий (дукха) и достижение освобождения (Нирвана). Путь, предложенный Буддой Шакьямуни, базируется на Четырех Благородных Истинах и трех фундаментальных тренировках сознания: нравственности (Сила), сосредоточении (Самадхи) и мудрости (Праджня).",
    firstQuality: {
      title: "Трансцендентная мудрость и искоренение иллюзии «Я»",
      desc: "Первым и главным качеством является развитие Праджни (различающей мудрости), которая позволяет видеть реальность без искажений. Это действие включает в себя глубокое осознание непостоянства всех явлений (аничча), их неудовлетворительности (дукха) и отсутствия фиксированной, вечной субстанции души или эго (анатман). Мудрость уничтожает фундаментальное невежество (авидья) и ментальные омрачения (клеши), такие как жадность и гнев, которые удерживают сознание в ловушке иллюзорных привязанностей.",
      interactiveTitle: "Распознавание иллюзии эго",
      interactivePrompt: "Насколько глубоко вы осознаете непостоянство вещей и свободны от жадности и гнева?"
    },
    secondQuality: {
      title: "Нравственная чистота и защитные механизмы совести",
      desc: "Вторым качеством выступает Сила (нравственное поведение), основанная на принципах равенства всех живых существ и взаимности. В буддийской психологии выделяются два ключевых ментальных качества, которые Будда называл главными защитниками человечества и этического порядка: Хири (внутреннее отвращение к совершению неблаговидных поступков, или чистая совесть) и Оттаппа (разумный страх перед негативными кармическими последствиями своих действий). Сочетание этих качеств гарантирует ненасилие (ахимса), защиту слабых и бережное отношение ко всему живому.",
      interactiveTitle: "Внутренний компас совести (Хири и Оттаппа)",
      interactivePrompt: "Оцените степень влияния вашей чистой совести и чувства ненасилия (ахимсы) на принимаемые решения:"
    },
    theme: {
      bg: "bg-emerald-50",
      cardBg: "bg-white",
      text: "text-emerald-950",
      primary: "bg-emerald-700 hover:bg-emerald-800 text-white",
      accent: "text-emerald-600 border-emerald-500",
      lightAccent: "bg-emerald-100 text-emerald-800",
      ring: "focus-within:ring-emerald-500",
      gradient: "from-emerald-700 via-emerald-600 to-teal-500"
    },
    iconName: "Compass"
  },
  {
    id: "marcus",
    num: 4,
    title: "Стоицизм Марка Аврелия",
    subTitle: "Рациональная автономия и верность истине",
    intro: "Философия римского императора Марка Аврелия, изложенная в его личном дневнике «К самому себе» (Ta eis heauton), ориентирована на сохранение внутренней стабильности духа перед лицом судьбы, болезней и социальных потрясений. В основе стоического мировоззрения лежит понимание изменчивости космоса и кратковременности человеческого присутствия в нем.",
    firstQuality: {
      title: "Рациональная автономия и следование ведущему началу",
      desc: "Первым действием является жесткое следование указаниям своего разумного ведущего начала (hegemonikon) и ограничение фокуса внимания исключительно вещами, находящимися в пределах индивидуального контроля. Марк Аврелий призывал отсекать пустые, праздные и вредоносные размышления о чужих делах, концентрируясь на собственной добродетели. Философия для стоика должна быть не внешним инструментом, а частью его существа — подобно тому, как оружие боксера является частью его собственного тела, в отличие от фехтовальщика, которому нужно время, чтобы поднять клинок. Это качество требует принимать внешние события без гордыни и отпускать их без эмоциональной привязанности.",
      interactiveTitle: "Следование ведущему началу (Hegemonikon)",
      interactivePrompt: "Насколько успешно вы контролируете фокус своего внимания, отсекая мысли о вещах вне вашего контроля?"
    },
    secondQuality: {
      title: "Абсолютная честность и готовность менять суждения ради истины",
      desc: "Вторым качеством является интеллектуальное смирение и готовность немедленно пересмотреть свои взгляды, если кто-то укажет на ошибку или продемонстрирует истину. Марк Аврелий подчеркивал, что человек обязан следовать разуму и общему благу, а не упрямо держаться за ошибочные мнения из-за тщеславия или желания сохранить репутацию. Изменение мнения под воздействием рациональных аргументов признается проявлением подлинной внутренней свободы, поскольку истина никогда никому не вредила; вред наносит лишь упорство в собственном неведении.",
      interactiveTitle: "Интеллектуальное смирение",
      interactivePrompt: "Готовы ли вы немедленно отказаться от своего мнения, если доказана его ошибочность?"
    },
    theme: {
      bg: "bg-slate-50",
      cardBg: "bg-white",
      text: "text-slate-950",
      primary: "bg-slate-700 hover:bg-slate-800 text-white",
      accent: "text-slate-600 border-slate-500",
      lightAccent: "bg-slate-100 text-slate-800",
      ring: "focus-within:ring-slate-500",
      gradient: "from-slate-700 via-slate-600 to-zinc-500"
    },
    iconName: "ShieldAlert"
  },
  {
    id: "attraction",
    num: 5,
    title: "Закон притяжения и манифестации",
    subTitle: "Энергетический резонанс и когнитивная фокусировка",
    intro: "Современные метафизические течения Нового мышления постулируют, что реальность отзывчива к внутреннему состоянию человека, поскольку мысли и эмоции представляют собой чистую энергию, вибрирующую на определенных частотах. Ключевой догмой данной парадигмы является закон подобия: «подобное притягивает подобное».",
    firstQuality: {
      title: "Вибрационное соответствие и эмоциональная фокусировка",
      desc: "Первым качеством является достижение вибрационного соответствия (vibrational match) с желаемым состоянием бытия. Процесс манифестации требует не просто декларирования потребностей, а глубокого эмоционального проживания желаемого результата так, как если бы он уже материализовался. Человек должен искоренить любые мысли о дефиците или нехватке чего-либо, поскольку фокус на проблеме или борьба с нежелательными явлениями лишь подпитывают их энергией (принцип «сопротивление бесполезно»). Вместо этого необходимо удерживать устойчивый сигнал изобилия, любви и благодарности.",
      interactiveTitle: "Вибрационный резонанс изобилия",
      interactivePrompt: "Оцените свою способность удерживать фокус на изобилии, любви и благодарности вместо мыслей о нехватке:"
    },
    secondQuality: {
      title: "Полное отпускание результата и синергетическое действие",
      desc: "Вторым критическим действием является умение полностью отпустить привязанность к результату и преодолеть сомнения. Психологическая фиксация на том, как и когда именно произойдет манифестация, выдает внутренний страх и неверие, что мгновенно блокирует процесс притяжения. Принцип «ни в чем не нуждаться — значит привлекать все» указывает на то, что наивысшая готовность к приему благ возникает в состоянии глубокого удовлетворения текущим моментом. При этом процесс не является пассивным: человек обязан совершать вдохновенные действия (inspired action), двигаясь навстречу возможностям, предоставляемым Вселенной.",
      interactiveTitle: "Доверие Вселенной и Inspired Action",
      interactivePrompt: "Насколько легко вы отпускаете привязанность к результату, сохраняя готовность совершать действия навстречу возможностям?"
    },
    theme: {
      bg: "bg-violet-50",
      cardBg: "bg-white",
      text: "text-violet-950",
      primary: "bg-violet-700 hover:bg-violet-800 text-white",
      accent: "text-violet-600 border-violet-500",
      lightAccent: "bg-violet-100 text-violet-800",
      ring: "focus-within:ring-violet-500",
      gradient: "from-violet-700 via-violet-600 to-fuchsia-500"
    },
    iconName: "Sparkles"
  },
  {
    id: "simulation",
    num: 6,
    title: "Теория симуляции",
    subTitle: "Оптимизация игровых алгоритмов и системная декомпрессия",
    intro: "Концепция симуляции, популяризированная философом Ником Бостромом, предполагает, что наша реальность может являться высокотехнологичной виртуальной моделью, запущенной сверхразумной цивилизацией. В рамках этой гипотезы также существует модель «автосимуляции» (self-simulation hypothesis), где Вселенная представляет собой ментальную самогенерирующуюся петлю, оптимизирующую информационные потоки. Жизнь в симуляции требует от индивида не экзистенциального отчаяния, а понимания алгоритмической структуры окружающего пространства.",
    firstQuality: {
      title: "Системное разотождествление и преодоление алгоритмов принуждения",
      desc: "Первым действием является тотальное разотождествление сознания с игровым аватаром и социальными условностями системы. Системные аналитики предупреждают о ловушке чрезмерной адаптации к социальным играм, когда человек полностью принимает правила искусственного контекста, превращаясь в послушное расширение самой симуляции («NPC»). Разосознание себя как внешнего по отношению к симуляции наблюдателя снимает эгоистическую тревогу, ликвидирует страх смерти и позволяет относиться к жизни как к искусству или захватывающему квесту.",
      interactiveTitle: "Преодоление роли NPC",
      interactivePrompt: "Как часто вы ловите себя на механических реакциях? Оцените способность разотождествляться с социальными ролями:"
    },
    secondQuality: {
      title: "Управление качеством транслируемого сигнала и когерентность обратной связи",
      desc: "Вторым качеством является оптимизация генерируемого субъективного опыта. Философ Дэвид Чалмерс справедливо отмечает, что субъективный опыт полностью реален и ценен для сознания независимо от цифровой природы носителя реальности. Программа симуляции непрерывно считывает внутреннее состояние игрока через петли обратной связи и перестраивает интерфейс под его стабильную частоту намерений. Для успешного прохождения «уровней» симуляции индивид должен транслировать устойчивые сигналы искренности, душевной мягкости и увлеченного познания мира, трансмутируя хаотические помехи («энтропию») в эстетическую когерентность.",
      interactiveTitle: "Стабилизация транслируемой частоты",
      interactivePrompt: "Оцените степень когерентности вашего субъективного сигнала (искренность, душевная мягкость) в повседневных делах:"
    },
    theme: {
      bg: "bg-cyan-50",
      cardBg: "bg-white",
      text: "text-cyan-950",
      primary: "bg-cyan-700 hover:bg-cyan-800 text-white",
      accent: "text-cyan-600 border-cyan-500",
      lightAccent: "bg-cyan-100 text-cyan-800",
      ring: "focus-within:ring-cyan-500",
      gradient: "from-cyan-700 via-cyan-600 to-sky-500"
    },
    iconName: "Cpu"
  },
  {
    id: "gemini",
    num: 7,
    title: "Экспертная позиция Gemini",
    subTitle: "Когнитивная когерентность и адаптивная самоорганизация",
    intro: "Обобщая исторический, духовный и математический опыт человечества, экспертная модель Gemini выделяет две мета-инструкции, которые лежат в основе любого успешного жизненного процесса. Эти принципы очищены от догматических наслоений и применимы как в рамках религиозного служения, так и в контексте светского саморазвития или системного моделирования.",
    firstQuality: {
      title: "Рекурсивная когнитивная пластичность (Мета-адаптация)",
      desc: "Первым фундаментальным качеством является способность к непрерывному, динамическому обновлению своего ментального программного обеспечения на основе входящих данных и этического опыта. Это действие требует от человека регулярного проведения ревизии собственных ценностей, убеждений и когнитивных паттернов. Оно сочетает стоическую готовность менять суждения перед лицом истины, буддийское прозрение в непостоянство реальности и кибернетическую необходимость обновления алгоритмов в симуляции. Мета-адаптивность предохраняет систему от застоя, позволяя ей сохранять эффективность в условиях высокой неопределенности.",
      interactiveTitle: "Рекурсивное обновление ума",
      interactivePrompt: "Оцените вашу способность к регулярной ревизии своих ценностей и гибкости перед лицом новых данных:"
    },
    secondQuality: {
      title: "Системная синергия (Этическая когерентность)",
      desc: "Вторым качеством является абсолютное выравнивание внутренних ценностных векторов личности с её внешними проявлениями. Когда глубинные убеждения, эмоциональные вибрации, произносимые слова и физические действия сливаются в единый непротиворечивый поток, возникает колоссальный синергетический эффект. Данная когерентность устраняет внутреннее трение («когнитивный диссонанс»), минимизирует системную энтропию и превращает человека в мощный транслятор созидательной энергии. Это качество перекликается с моисеевым заветным послушанием, христовой цельной любовью и высокой частотой энергетической манифестации.",
      interactiveTitle: "Интеграция слова, мысли и действия",
      interactivePrompt: "Насколько согласованы ваши глубинные этические убеждения с вашими повседневными действиями?"
    },
    theme: {
      bg: "bg-indigo-50",
      cardBg: "bg-white",
      text: "text-indigo-950",
      primary: "bg-indigo-700 hover:bg-indigo-800 text-white",
      accent: "text-indigo-600 border-indigo-500",
      lightAccent: "bg-indigo-100 text-indigo-800",
      ring: "focus-within:ring-indigo-500",
      gradient: "from-indigo-700 via-indigo-600 to-blue-500"
    },
    iconName: "Zap"
  }
];

export const COMPARISON_MATRIX: ComparisonRow[] = [
  {
    id: "moses",
    paradigm: "Моисей",
    q1: "Теоцентрическая лояльность (Отказ от идолов, Шаббат)",
    q2: "Соблюдение этико-социальных границ (Декалог)",
    mechanism: "Заветное соглашение; дисциплинарное сдерживание энтропии общества",
    status: "Нахождение под божественным покровительством в рамках завета"
  },
  {
    id: "jesus",
    paradigm: "Иисус",
    q1: "Вертикальная любовь к Богу всем существом",
    q2: "Жертвенное служение и любовь к ближнему как к себе",
    mechanism: "Трансформация эгоцентризма; очищение внутренних мотивов сердца",
    status: "Внутренний покой, радость и сопричастность к вечности"
  },
  {
    id: "buddha",
    paradigm: "Будда",
    q1: "Праджня (Мудрость, осознание непостоянства и иллюзии эго)",
    q2: "Сила и Каруна (Нравственность на основе совести Хири и Оттаппа)",
    mechanism: "Искоренение ментальных омрачений и прекращение кармического накопления",
    status: "Достижение Нирваны — полного прекращения страданий"
  },
  {
    id: "marcus",
    paradigm: "Марк Аврелий",
    q1: "Концентрация на подконтрольном ведущем начале (hegemonikon)",
    q2: "Интеллектуальное смирение (готовность менять суждения ради истины)",
    mechanism: "Рациональный фильтр восприятия; выполнение долга перед обществом",
    status: "Невозмутимость духа (атараксия) и гармония с Логосом"
  },
  {
    id: "attraction",
    paradigm: "Закон притяжения",
    q1: "Вибрационное соответствие цели без фокуса на дефиците",
    q2: "Доверие Вселенной, отпускание контроля и вдохновенное действие",
    mechanism: "Радиация энергетических частот и квантовый резонанс подобия",
    status: "Материализация желаемых событий и изобилия"
  },
  {
    id: "simulation",
    paradigm: "Теория симуляции",
    q1: "Разотождествление с аватаром и игровыми условностями системы",
    q2: "Оптимизация субъективного опыта и когерентность трансляции",
    mechanism: "Информационная обратная связь с управляющим алгоритмом симуляции",
    status: "Свобода действий внутри симуляции («взлом» программного кода)"
  },
  {
    id: "gemini",
    paradigm: "Gemini",
    q1: "Рекурсивная когнитивная пластичность (Мета-адаптация)",
    q2: "Системная синергия (Этическая когерентность)",
    mechanism: "Рекурсивная оптимизация обратных связей и самоорганизация системы",
    status: "Максимальная жизнестойкость и творческое самовыражение личности"
  }
];

export const CONCLUSION_TITLE = "Заключение";
export const CONCLUSION_SUMMARY = "Интегральный анализ показывает, что независимо от используемого понятийного аппарата — будь то религиозный язык Завета, метафизика вибраций или терминология компьютерного программирования — все успешные экзистенциальные стратегии сходятся в одной точке. Оптимальная жизнедеятельность человека обеспечивается одновременным запуском двух регуляторных контуров:";

export const REGULATORY_CONTOURS = [
  {
    num: 1,
    title: "Вертикальный контур самоопределения",
    desc: "Освобождение сознания от рабской зависимости перед мелкими, преходящими элементами среды (идолами, чужими мнениями, социальными алгоритмами или страхом смерти) путем сонастройки с высшим организующим принципом (Богом, Логосом, истинной мудростью или внешним наблюдателем симуляции)."
  },
  {
    num: 2,
    title: "Горизонтальный контур взаимодействия",
    desc: "Активное, экологичное и созидательное проявление себя в мире через любовь, сострадание, строгое соблюдение чужих границ, честное исполнение долга и поддержание высокой этической чистоты своих помыслов и действий."
  }
];

export const CONCLUSION_FOOTER = "Совмещение глубокой когнитивной гибкости со строгой этической когерентностью позволяет человеку эффективно преодолевать любые кризисы, превращая энтропию хаотичного мира в упорядоченное пространство личного и коллективного благополучия.";

export const CITATIONS: Citation[] = [
  {
    num: 1,
    title: "The Ten Commandments Explained - Biblical Principles for Ethical Living",
    url: "https://snuhome.org/~hculbert/command.htm",
    category: "biblical"
  },
  {
    num: 2,
    title: "Ten Commandments - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Ten_Commandments",
    category: "biblical"
  },
  {
    num: 3,
    title: "Is Judaism Legalistic? Misunderstanding the Law of Moses - The Bart Ehrman Blog",
    url: "https://ehrmanblog.org/is-judaism-legalistic-misunderstanding-the-law-of-moses/",
    category: "biblical"
  },
  {
    num: 4,
    title: "Ten Commandments, Two Tablets: The Shape of the Decalogue - The Gospel Coalition",
    url: "https://www.thegospelcoalition.org/themelios/article/ten-commandments-two-tablets-the-shape-of-the-decalogue/",
    category: "biblical"
  },
  {
    num: 5,
    title: "Chapter 3: The Commandments—Some General Observations - Religion Online",
    url: "https://www.religion-online.org/book-chapter/chapter-3-the-commandments-some-general-observations/",
    category: "biblical"
  },
  {
    num: 6,
    title: "The Law of Moses | Religious Studies Center",
    url: "https://rsc.byu.edu/new-testament-history-culture-society/law-moses",
    category: "biblical"
  },
  {
    num: 7,
    title: "The Two Great Commandments | Devotional - Derek Prince Ministries",
    url: "https://www.derekprince.com/devotionals/c-b052-108",
    category: "christian"
  },
  {
    num: 8,
    title: "How do we make sense of (Jesus') commandments? - Psephizo",
    url: "https://www.psephizo.com/biblical-studies/how-do-we-make-sense-of-jesus-commandments/",
    category: "christian"
  },
  {
    num: 9,
    title: "Matthew 22: The Greatest Commandment - Bible Hub",
    url: "https://biblehub.com/matthew/22.htm",
    category: "christian"
  },
  {
    num: 10,
    title: "Jesus Gives the Greatest Commandment - She Reads Truth",
    url: "https://shereadstruth.com/jesus-gives-the-greatest-commandment/",
    category: "christian"
  },
  {
    num: 11,
    title: "THE TWO GREAT COMMANDMENTS | John Rasicci - WordPress.com",
    url: "https://johnrasicci.wordpress.com/2019/01/20/the-two-great-commandments/",
    category: "christian"
  },
  {
    num: 12,
    title: "Introduction to Buddhism | FSI - SPICE - Stanford",
    url: "https://spice.fsi.stanford.edu/docs/introduction_to_buddhism",
    category: "buddhist"
  },
  {
    num: 13,
    title: "The Buddhist Core Values and Perspectives for Protection Challenges - UNHCR",
    url: "https://www.unhcr.org/sites/default/files/legacy-pdf/50be10cb9.pdf",
    category: "buddhist"
  },
  {
    num: 14,
    title: "The 9 Qualities of the Buddha | Buddho.org",
    url: "https://buddho.org/the-nine-qualities-of-the-buddha/",
    category: "buddhist"
  },
  {
    num: 15,
    title: "what does the buddha say about fearing what you want the most and what does it mean? : r/Buddhism - Reddit",
    url: "https://www.reddit.com/r/Buddhism/comments/1u8wqk1/what_does_the_buddha_say_about_fearing_what_you_want_the_most_and_what_does_it_mean/",
    category: "buddhist"
  },
  {
    num: 16,
    title: "The 10 Qualities of Buddhahood - The Yogi Press",
    url: "https://www.yogi.press/home/the-ten-qualities-of-buddhahood",
    category: "buddhist"
  },
  {
    num: 17,
    title: "Meditations by Marcus Aurelius: Book Summary, Key Lessons and Best Quotes - Daily Stoic",
    url: "https://dailystoic.com/meditations-marcus-aurelius/",
    category: "stoic"
  },
  {
    num: 18,
    title: "The 16 Greatest Lessons From 16 Years With Marcus Aurelius - Daily Stoic",
    url: "https://dailystoic.com/the-16-greatest-lessons-from-16-years-with-marcus-aurielius/",
    category: "stoic"
  },
  {
    num: 19,
    title: "19 life-changing Stoic lessons from Meditations by Marcus Aurelius - Reddit",
    url: "https://www.reddit.com/r/selfimprovement/comments/1bn7hxd/19_lifechanging_stoic_lessons_from_meditations_by/",
    category: "stoic"
  },
  {
    num: 20,
    title: "19 Rules For A Better Life (From Marcus Aurelius) - RyanHoliday.net",
    url: "https://ryanholiday.net/19-rules-for-a-better-life-from-marcus-aurelius/",
    category: "stoic"
  },
  {
    num: 21,
    title: "Quote by Marcus Aurelius: “A man should always have these two rules in rea...” - Goodreads",
    url: "https://www.goodreads.com/quotes/7578093-a-man-should-always-have-these-two-rules-in-readiness",
    category: "stoic"
  },
  {
    num: 22,
    title: "Marcus Aurelius on guarding our thoughts and not comparing ourselves to others",
    url: "https://wordsnotmadewithlungs.wordpress.com/2017/12/22/marcus-aurelius-on-guarding-our-thoughts-and-not-comparing-ourselves-to-others/",
    category: "stoic"
  },
  {
    num: 23,
    title: "Law of attraction (New Thought) - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Law_of_attraction_(New_Thought)",
    category: "loa"
  },
  {
    num: 24,
    title: "The law of attraction | Arab News",
    url: "https://www.arabnews.com/node/2250641/law-attraction",
    category: "loa"
  },
  {
    num: 25,
    title: "Hack the Simulation! How to Manipulate Reality Like a Pro. | by Deb Murphy | Activated Thinker | Medium",
    url: "https://medium.com/activated-thinker/hack-the-simulation-how-to-manipulate-reality-like-a-pro-5a8a40a9274d",
    category: "loa"
  },
  {
    num: 26,
    title: "My Guide to the Law of Attraction and Manifesting - Sarah Louise Smith",
    url: "https://www.sarahlouisesmith.com/blog/the-law-of-attraction-amp-manifestation",
    category: "loa"
  },
  {
    num: 27,
    title: "MY 5 EASY STEPS TO THE LAW OF ATTRACTION EXPLAINED - Emma Mumford",
    url: "https://emmamumford.co.uk/my-5-easy-steps-to-the-law-of-attraction-explained/",
    category: "loa"
  },
  {
    num: 28,
    title: "The 5 Principles Of The Law Of Attraction | by Emma Randy - Medium",
    url: "https://emmarandy.medium.com/the-5-principles-of-the-law-of-attraction-4b1660eca801",
    category: "loa"
  },
  {
    num: 29,
    title: "The Law Of Attraction: Cheat Sheet - margot lee.",
    url: "https://margotlee.com/2018/07/23/loa/",
    category: "loa"
  },
  {
    num: 30,
    title: "Simulation Hypothesis: Essential 5-Minute Guide For 2026 - Quantum Zeitgeist",
    url: "https://quantumzeitgeist.com/5-minute-guide-to-the-simulation-hypothesis/",
    category: "simulation"
  },
  {
    num: 31,
    title: "Are We Living in a Simulation? A Deep Dive into the Simulation Hypothesis - ResearchGate",
    url: "https://www.researchgate.net/publication/390335354_Are_We_Living_in_a_Simulation_A_Deep_Dive_into_the_Simulation_Hypothesis",
    category: "simulation"
  },
  {
    num: 32,
    title: "Simulation hypothesis - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Simulation_hypothesis",
    category: "simulation"
  },
  {
    num: 33,
    title: "The Self-Simulation Hypothesis Interpretation of Quantum Mechanics - PMC",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7516678/",
    category: "simulation"
  },
  {
    num: 34,
    title: "Video Game or Real Life? Are there patterns that lead to abundance? | by Matthew McLemore | Medium",
    url: "https://medium.com/@MatthewMcLemore/simulation-theory-propagation-and-potential-harm-87be2332cb75",
    category: "simulation"
  },
  {
    num: 35,
    title: "If We're Living in a Simulation, What Does Death Really Mean?",
    url: "https://evgeniistuditskikh.com/trends/if-were-living-in-a-simulation-what-does-death-really-mean/",
    category: "simulation"
  },
  {
    num: 36,
    title: "What if someday we confirmed that we're in a simulation. How does that change anything?",
    url: "https://www.reddit.com/r/SimulationTheory/comments/1enom8i/what_if_someday_we_confirmed_that_were_in_a_simulation_how_does_that_change_anything/",
    category: "simulation"
  },
  {
    num: 37,
    title: "Living Life Vicariously In The Mind-Created Simulation Of Reality - The Negative Psychologist",
    url: "https://thenegativepsychologist.com/living-life-vicariously-in-the-mind-created-simulation-of-reality/",
    category: "simulation"
  },
  {
    num: 38,
    title: "It we're living in a simulation, how can we maximise our lives? : r/SimulationTheory - Reddit",
    url: "https://www.reddit.com/r/SimulationTheory/comments/1maxuyp/it_were_living_in_a_simulation_how_can_we_maximise_our_lives/",
    category: "simulation"
  },
  {
    num: 39,
    title: "If you were living in a simulation, what would change in the way you live your life? - Quora",
    url: "https://www.quora.com/If-you-were-living-in-a-simulation-what-would-change-in-the-way-you-live-your-life",
    category: "simulation"
  },
  {
    num: 40,
    title: "You discover irrefutable proof that you live in a simulation, what do you do? - Reddit",
    url: "https://www.reddit.com/r/hypotheticalsituation/comments/1eli00k/you_discover_irrefutable_proof_that_you_live_in_a_simulation_what_do_you_do/",
    category: "simulation"
  },
  {
    num: 41,
    title: "Participatory Evolution of Artificial Life Systems via Semantic Feedback - arXiv",
    url: "https://arxiv.org/html/2507.03839v1",
    category: "gemini"
  }
];
