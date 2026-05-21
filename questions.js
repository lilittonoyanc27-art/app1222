const QUESTION_BANK = [
  {
    topic: "presente",
    question: "Ես խոսում եմ իսպաներեն։",
    prompt: "Ընտրիր ճիշտ թարգմանությունը Presente ժամանակով։",
    options: ["Hablo español.", "Hablaba español.", "He hablado español.", "Hablé español."],
    answer: 0,
    explanation: "Presente. Yo + hablar = hablo։ Նշանակում է՝ ես խոսում եմ։"
  },
  {
    topic: "presente",
    question: "Գայանեն ապրում է Երևանում։",
    prompt: "Ընտրիր ճիշտ ներկա ժամանակը։",
    options: ["Gayane vivía en Ereván.", "Gayane vive en Ereván.", "Gayane ha vivido en Ereván.", "Gayane vivió en Ereván."],
    answer: 1,
    explanation: "Presente. Ella vive = նա ապրում է։"
  },
  {
    topic: "presente",
    question: "Գոռը սովորում է իսպաներեն։",
    prompt: "Ո՞րն է ճիշտ տարբերակը։",
    options: ["Gor estudia español.", "Gor estudiaba español.", "Gor ha estudiado español.", "Gor estudió español."],
    answer: 0,
    explanation: "Presente. Estudiar բայը՝ él/ella estudia։"
  },
  {
    topic: "presente",
    question: "Մենք գնում ենք դպրոց։",
    prompt: "Ընտրիր Presente ձևը։",
    options: ["Íbamos a la escuela.", "Hemos ido a la escuela.", "Vamos a la escuela.", "Fuimos a la escuela."],
    answer: 2,
    explanation: "Presente. Nosotros vamos = մենք գնում ենք։"
  },
  {
    topic: "perfecto",
    question: "Ես կերել եմ։",
    prompt: "Ընտրիր Pretérito Perfecto ձևը։",
    options: ["Comía.", "He comido.", "Como.", "Comí."],
    answer: 1,
    explanation: "Pretérito Perfecto = haber + participio. Yo he + comido = he comido։"
  },
  {
    topic: "perfecto",
    question: "Գոռը գնել է գիրք։",
    prompt: "Ընտրիր ճիշտ ձևը։",
    options: ["Gor ha comprado un libro.", "Gor compraba un libro.", "Gor compra un libro.", "Gor compró un libro."],
    answer: 0,
    explanation: "Él ha comprado = նա գնել է։ Սա Perfecto է։"
  },
  {
    topic: "perfecto",
    question: "Մենք տեսել ենք այս ֆիլմը։",
    prompt: "Ընտրիր Pretérito Perfecto։",
    options: ["Veíamos esta película.", "Vemos esta película.", "Hemos visto esta película.", "Vimos esta película."],
    answer: 2,
    explanation: "Nosotros hemos visto = մենք տեսել ենք։ Visto-ը ver բայի participio-ն է։"
  },
  {
    topic: "perfecto",
    question: "Դու արդեն արել ես տնայինը։",
    prompt: "Ընտրիր ճիշտ իսպաներենը։",
    options: ["Ya hacías la tarea.", "Ya has hecho la tarea.", "Ya haces la tarea.", "Ya hiciste la tarea."],
    answer: 1,
    explanation: "Has hecho = դու արել ես։ Hecho-ը hacer բայի անկանոն participio-ն է։"
  },
  {
    topic: "imperfecto",
    question: "Երբ փոքր էի, շատ էի խաղում։",
    prompt: "Ընտրիր Pretérito Imperfecto։",
    options: ["Cuando era pequeño, jugaba mucho.", "Cuando fui pequeño, jugué mucho.", "Cuando he sido pequeño, he jugado mucho.", "Cuando soy pequeño, juego mucho."],
    answer: 0,
    explanation: "Imperfecto օգտագործվում է անցյալի նկարագրության և սովորության համար՝ era, jugaba։"
  },
  {
    topic: "imperfecto",
    question: "Գայանեն ամեն օր կարդում էր։",
    prompt: "Ընտրիր ճիշտ ձևը։",
    options: ["Gayane lee todos los días.", "Gayane ha leído todos los días.", "Gayane leía todos los días.", "Gayane leyó todos los días."],
    answer: 2,
    explanation: "Leía = կարդում էր / կարդում էի։ Ամեն օր անցյալում՝ Imperfecto։"
  },
  {
    topic: "imperfecto",
    question: "Մենք ապրում էինք Մադրիդում։",
    prompt: "Ընտրիր Imperfecto ձևը։",
    options: ["Vivimos en Madrid.", "Hemos vivido en Madrid.", "Vivíamos en Madrid.", "Viviremos en Madrid."],
    answer: 2,
    explanation: "Nosotros vivíamos = մենք ապրում էինք։"
  },
  {
    topic: "imperfecto",
    question: "Ժամը ութն էր և անձրև էր գալիս։",
    prompt: "Ո՞րն է ճիշտ տարբերակը։",
    options: ["Eran las ocho y llovía.", "Fueron las ocho y llovió.", "Son las ocho y llueve.", "Han sido las ocho y ha llovido."],
    answer: 0,
    explanation: "Ժամը և եղանակի նկարագրությունը անցյալում հաճախ Imperfecto-ով են՝ eran, llovía։"
  },
  {
    topic: "presente",
    question: "Դու հասկանում ես բացատրությունը։",
    prompt: "Ընտրիր ներկա ժամանակը։",
    options: ["Entendías la explicación.", "Has entendido la explicación.", "Entiendes la explicación.", "Entendiste la explicación."],
    answer: 2,
    explanation: "Tú entiendes = դու հասկանում ես։"
  },
  {
    topic: "perfecto",
    question: "Նրանք եկել են այսօր։",
    prompt: "Ընտրիր Pretérito Perfecto։",
    options: ["Han venido hoy.", "Venían hoy.", "Vienen hoy.", "Vinieron hoy."],
    answer: 0,
    explanation: "Ellos han venido = նրանք եկել են։ Venido-ը venir բայի participio-ն է։"
  },
  {
    topic: "imperfecto",
    question: "Նա միշտ ուշանում էր։",
    prompt: "Ընտրիր Imperfecto։",
    options: ["Siempre llega tarde.", "Siempre ha llegado tarde.", "Siempre llegaba tarde.", "Siempre llegó tarde."],
    answer: 2,
    explanation: "Siempre + անցյալի սովորություն = Imperfecto։ Llegaba = ուշանում էր։"
  },
  {
    topic: "perfecto",
    question: "Ես արդեն գրել եմ նամակը։",
    prompt: "Ընտրիր ճիշտ Perfecto։",
    options: ["Ya escribía la carta.", "Ya he escrito la carta.", "Ya escribo la carta.", "Ya escribí la carta."],
    answer: 1,
    explanation: "He escrito = ես գրել եմ։ Escrito-ը escribir բայի անկանոն participio-ն է։"
  }
];
