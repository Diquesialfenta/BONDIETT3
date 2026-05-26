export interface MenuItem {
  name: string;
  price: number;
  description?: string;
  badge?: string; // 'nuevo', 'popular', 'light', etc.
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const CAFE_INFO = {
  name: "La Bondiett",
  slogan: "Un espacio para bajar el ritmo",
  address: "Francisco Bolognesi 108 – Yanahuara, Arequipa",
  schedule: {
    weekdays: "Lun – Sáb | 8:30 am - 9:30 pm",
    sunday: "Dom | 8:30 am - 2:00 pm",
  },
  whatsapp: "https://wa.me/51999999999?text=Hola%20La%20Bondiett%2C%20me%20gustar%C3%ADa%20consultar%20por%20una%20mesa%20o%20hacer%20un%20pedido.",
  instagram: "https://instagram.com/labondiett",
  mapsLink: "https://maps.google.com/?q=Francisco+Bolognesi+108+Yanahuara+Arequipa",
};

export const INSTAGRAM_POSTS = [
  {
    id: 1,
    imageUrl: "https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2Fcb9239a1c3f14eebbbb1325b82698e3e?format=webp&width=800&height=1200",
    caption: "Creamos el menú ejecutivo pensado para disfrutar sin apuro: platos variados, saludables y llenos de sabor, en un espacio cálido que se siente como un pequeño respiro en medio del día 🧡\n\nDisponible de lunes a viernes, de 12 a 3 pm.",
  },
  {
    id: 2,
    imageUrl: "https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2F4726b8d689d246809bb148a2e52c3c43?format=webp&width=800&height=1200",
    caption: "En La Bondiett tenemos tu matcha favorito 💚 preparado con los mejores insumos, cremoso, intenso y en su punto perfecto… listo para convertirse en la bebida de la temporada. ✨\n\n¿Ya probaste el tuyo? 🍵",
  },
  {
    id: 3,
    imageUrl: "https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2F941942f099914bf4a1632fe62b9f291a?format=webp&width=800&height=1200",
    caption: "Fresco, intenso y con el punto exacto de limón 🍋✨\n\nNuestro ceviche en La Bondiett es de esos que se disfrutan sin apuro, con buena compañía y terraza de fondo.\n\n¿Team clásico o con su toque especial? 🐟💛",
  },
  {
    id: 4,
    imageUrl: "https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2F249098e7d5f541b792a350ebaa0d49d4?format=webp&width=800&height=1200",
    caption: "Desayunos que abrazan la mañana, almuerzos que te salvan el día, bebidas que se vuelven tu antojo y cenas para cerrar perfecto ✨\n\nEn La Bondiett te atendemos en cualquier momento del día… siempre listos para recibirte 🤍",
  },
  {
    id: 5,
    imageUrl: "https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2Ff77d3536d067481fbf3ee60a5b8b5836?format=webp&width=800&height=1200",
    caption: "En La Bondiett la variedad de bebidas es otro nivel ✨\n\nDesde cafés intensos y matchas cremosos, hasta frappés, iced coffees y opciones refrescantes para cualquier hora del día 🤍",
  },
  {
    id: 6,
    imageUrl: "https://cdn.builder.io/api/v1/image/assets%2F537a145eb94d4e72aab7a454ec58f775%2Fe7a4ad004c5e48ba958d9e627149b37f?format=webp&width=800&height=1200",
    caption: "¿Pollo a la plancha o lomo? 🍽️✨\n\nEn La Bondiett sabemos que las mejores decisiones se toman frente a un buen plato.\n\nTeam ligero 🐔 o team antojo 🥩…\n\nSea cual sea, aquí te esperamos para que lo disfrutes como se debe.\n\nSea cual sea tu mood, aquí siempre hay una bebida perfecta esperándote. 🍵☕🥤",
  },
];

export const MENU_DATA: MenuCategory[] = [
  {
    id: "tostones",
    name: "Tostones",
    icon: "Wheat",
    items: [
      {
        name: "Tostadas de pollo",
        price: 20.00,
        description: "Tostadas de masa madre rellenas de pollo deshilachado de la casa con mayonesa, apio, durazno y arúgula fresca."
      },
      {
        name: "Revuelto y palta",
        price: 18.00,
        description: "Rebanadas crujientes de pan de masa madre frotadas con aceite de oliva, coronadas con huevos revueltos cremosos y palta fresca laminada."
      },
      {
        name: "La green day",
        price: 17.00,
        description: "Deliciosas tostadas de masa madre con palta triturada sazonada, pesto artesanal de albahaca y ricota de la casa."
      },
      {
        name: "Trucha Ahumada",
        price: 22.00,
        description: "Fina lámina de trucha curada sobre una base sedosa de queso crema artesanal con eneldo y pan de masa madre perfectamente tostado.",
        badge: "nuevo"
      }
    ]
  },
  {
    id: "sandwiches",
    name: "Sándwiches & Croissants",
    icon: "Sandwich",
    items: [
      {
        name: "Sándwich harley quinn",
        price: 18.00,
        description: "Elegante pan focaccia de la casa artesanal, huevos, queso americano derretido, un toque de tabasco, mantequilla premium y tocino ahumado crujiente."
      },
      {
        name: "Emparedado milanés",
        price: 19.00,
        description: "Pan focaccia con milanesa de pollo súper crujiente hecha al momento, mayonesa casera y ensalada coleslaw fresca."
      },
      {
        name: "La genovesa",
        price: 17.00,
        description: "Sándwich en pan de focaccia, untado con pesto de albahaca fresca y ricota, jamón selecto, mortadela y un toque de tomates confitados."
      },
      {
        name: "El campeón del mundo",
        price: 20.00,
        description: "Sándwich de chicharrón tradicional al estilo peruano, dulce camote frito y sarza criolla refrescante con cebolla y limón."
      },
      {
        name: "Croissant de pollo",
        price: 20.00,
        description: "Croissant de pura mantequilla relleno con nuestra deliciosa mezcla de pollo deshuesado, mayonesa artesanal, apio, durazno y arúgula."
      },
      {
        name: "Croissant de pistacho",
        price: 16.00,
        description: "Croissant crujiente relleno y cubierto con una intensa y sedosa crema pastelera de pistachos seleccionados.",
        badge: "popular"
      },
      {
        name: "Croissant de jamón y queso",
        price: 15.00,
        description: "Croissant clásico caliente relleno con jamón inglés y abundante queso derretido."
      },
      {
        name: "Croissant de manjar",
        price: 13.00,
        description: "Croissant horneado relleno de manjar blanco tradicional cremoso."
      },
      {
        name: "Croissant de fudge",
        price: 13.00,
        description: "Croissant con una generosa inyección de fudge de chocolate belga de la casa."
      },
      {
        name: "Croissant de mantequilla",
        price: 11.00,
        description: "Croissant clásico simple, súper hojaldrado, ideal para saborear con tu café caliente."
      }
    ]
  },
  {
    id: "dulce",
    name: "Bowl y Dulce",
    icon: "Dessert",
    items: [
      {
        name: "Panqueques de mango & yogurt",
        price: 17.00,
        description: "Panqueques esponjosos acompañados de compota dulce de mango fresco, yogurt natural cremoso, miel de maracuyá y hojitas de menta fresca."
      },
      {
        name: "Panqueques de frutos rojos",
        price: 18.00,
        description: "Columna de panqueques dorados cubiertos con una reducción artesanal de frutos rojos y coulis de la casa."
      },
      {
        name: "Bowl la bondiett",
        price: 16.00,
        description: "Base refrescante y nutritiva de smoothie de beterraga y frutos rojos, coronada con granola crocante de la casa, fresas dulces, arándanos frescos y yogurt griego.",
        badge: "firma"
      },
      {
        name: "Tostada Francesa",
        price: 19.00,
        description: "Dos rebanadas gruesas de pan artesanal doradas en mantequilla avellanada, acompañadas con fresas frescas, arándanos, crema batida de la casa y un toque aromático de canela."
      }
    ]
  },
  {
    id: "compartir",
    name: "Para Compartir",
    icon: "Users",
    items: [
      {
        name: "Tapitas de guacamole y langostino",
        price: 23.00,
        description: "Base de crujientes tapitas de masa madre, generoso guacamole sazonado, langostinos grillados al ajillo y tomates cherry confitados."
      },
      {
        name: "Tapita piurana",
        price: 24.00,
        description: "Original combinación de tapitas de torta de choclo dulce piurano cubiertas con tierno calamar acevichado súper refrescante."
      },
      {
        name: "Club Sándwich",
        price: 25.00,
        description: "Triple capa de pan artesanal tostado relleno con pollo desmenuzado, jamón premium, queso edam derretido, huevo frito, tocino, tomate y lechuga. Acompañado de crujientes papas rústicas con sal de mar."
      }
    ]
  },
  {
    id: "fondos",
    name: "Platos de Fondo",
    icon: "Utensils",
    items: [
      {
        name: "Pepper steaks",
        price: 39.00,
        description: "Medallón de lomo premium bañado en una reducción cremosa de pimienta negra ahumada y especias finas. Acompañado con sabrosos bastones de papa frita y ensalada de lechuga fresca."
      },
      {
        name: "Ceviche",
        price: 34.00,
        description: "Nuestra versión innovadora: Pasta artesanal infusionada con tinta de calamar, selección de mariscos frescos del día en una sedosa emulsión cítrica de vino blanco y puré de ajo rostizado.",
        badge: "nuevo"
      },
      {
        name: "Lomo saltado",
        price: 39.00,
        description: "Lomo fino de res premium, salteado al wok a fuego vivo con cebolla roja, tomates jugosos, ají amarillo y especias. Acompañado de papas artesanales fritas al momento y arroz blanco graneado."
      },
      {
        name: "Milanesa & Fettuccine al Pesto",
        price: 30.00,
        description: "Pechuga de pollo empanizada súper crujiente, cubierta con una salsa de pomodoro rústico italiano, gratinada con abundante queso mozzarella y queso parmesano. Servido sobre pasta artesanal fettuccine bañada en nuestro cremoso pesto de albahaca."
      },
      {
        name: "Lasaña Napolitana",
        price: 30.00,
        description: "Capas de pasta fresca al huevo intercaladas con un rico ragú de res cocido lentamente a fuego lento, jamón artesanal, queso mozzarella fundido de hilado largo y nuestra salsa pomodoro de tomates maduros."
      },
      {
        name: "Alitas bbq",
        price: 28.00,
        description: "Alitas crocantes y jugosas bañadas en nuestra salsa BBQ artesanal ahumada secreta, servidas con una porción generosa de bastones de papa rústica crujiente."
      }
    ]
  },
  {
    id: "ligeras",
    name: "Opción Ligera & Ensalada",
    icon: "Salad",
    items: [
      {
        name: "Medallón Balance",
        price: 35.00,
        description: "Corte magro de lomo fino sellado al grill con un toque mínimo de sal marina y hierbas aromáticas. Acompañado de una pequeña porción de arroz y ensalada fresca mixta de la estación."
      },
      {
        name: "Pollo al Grill & Vegetales",
        price: 30.00,
        description: "Filete de pechuga tierna y magra marinado en cítricos y romero silvestre, sellado perfectamente al grill. Acompañado de arroz y vegetales de la estación al vapor."
      },
      {
        name: "Ensalada de Trucha y Mango",
        price: 19.00,
        description: "Cama crujiente de verdes frescos seleccionados con finas láminas de trucha ahumada curada artesanalmente, notas dulces de cubitos de mango maduro y un ligero aderezo de cítricos y miel de la casa.",
        badge: "nuevo"
      }
    ]
  },
  {
    id: "postres",
    name: "Postres",
    icon: "Cake",
    items: [
      {
        name: "Torta la bondiett",
        price: 12.00,
        description: "Nuestra creación de autor, un bizcocho esponjoso con texturas cremosas e ingredientes secretos de temporada.",
        badge: "nuevo"
      },
      {
        name: "Crocante la bondiett",
        price: 15.00,
        description: "Una crujiente base con manzanas caramelizadas, frutos secos tostados y un toque de canela ideal para comer templado.",
        badge: "nuevo"
      },
      {
        name: "Cheesecake de frutos rojos",
        price: 15.00,
        description: "Clásico cheesecake cremoso de estilo neoyorquino cubierto de una salsa espesa artesanal de fresas, frambuesas y arándanos."
      },
      {
        name: "Torta de chocolate",
        price: 12.00,
        description: "Pastel húmedo de chocolate con capas alternas de fudge artesanal de cacao orgánico peruano."
      },
      {
        name: "Torta de zanahoria",
        price: 12.00,
        description: "Esponjosa torta de zanahoria con nueces crujientes, especias invernales y un glaseado suave de queso crema."
      },
      {
        name: "Pasbrie (Paris)",
        price: 15.00,
        description: "Postre tradicional inspirado en el sofisticado París-Brest, relleno de una rica crema praliné de avellanas.",
        badge: "nuevo"
      },
      {
        name: "Torta red velvet",
        price: 12.00,
        description: "Bizcocho aterciopelado color carmín con un suave relleno de crema de queso."
      },
      {
        name: "Glaseado de chocolate",
        price: 15.00,
        description: "Bocado dulce cubierto en un espejo brillante de chocolate negro y mousse de cacao.",
        badge: "nuevo"
      },
      {
        name: "Gaseado y hierba luisa",
        price: 15.00,
        description: "Delicado dulce con notas cítricas e infusión refrescante de hierba luisa de nuestro jardín.",
        badge: "nuevo"
      }
    ]
  },
  {
    id: "bebidas",
    name: "Cafetería & Matcha",
    icon: "Coffee",
    items: [
      {
        name: "Espresso",
        price: 8.00,
        description: "Extracción simple concentrada de nuestros granos de especialidad con perfil achocolatado intenso."
      },
      {
        name: "Americano",
        price: 10.00,
        description: "Espresso doble suavizado con agua caliente a la temperatura perfecta para destacar sus sutiles notas ácidas."
      },
      {
        name: "Flat White",
        price: 12.00,
        description: "Originario de Australia, combinación balanceada de espresso doble con una capa delgada de leche micro-texturizada."
      },
      {
        name: "Capuccino",
        price: 12.00,
        description: "Espresso, leche caliente y una abundante capa de espuma de leche aterciopelada espolvoreada con cacao."
      },
      {
        name: "Latte",
        price: 12.00,
        description: "Textura sedosa de leche caliente vertida delicadamente sobre un shot denso de café espresso de especialidad."
      },
      {
        name: "Caramel Latte",
        price: 16.00,
        description: "Nuestro latte clásico endulzado con caramelo salado artesanal preparado en cocina por nuestros pasteleros."
      },
      {
        name: "Mocaccino",
        price: 15.00,
        description: "Bebida equilibrada de espresso, leche texturizada y salsa espesa de chocolate de origen local."
      },
      {
        name: "Matcha Latte (Caliente)",
        price: 15.00,
        description: "Té verde matcha Orgánico de grado ceremonial de Uji, Japón, batido tradicionalmente y combinado con leche sedosa."
      },
      {
        name: "Berries Matcha Latte (Caliente)",
        price: 17.00,
        description: "Matcha latte ceremonial vertido sobre una compota y pulpa dulce de frutos del bosque seleccionados."
      },
      {
        name: "Mango Matcha Latte (Caliente)",
        price: 17.00,
        description: "Fusión tropical de matcha ceremonial caliente con un puré dulce de mango de estación."
      },
      {
        name: "Piña Matcha Latte (Caliente)",
        price: 17.00,
        description: "Matcha latte ceremonial con un sutil jarabe aromático de piña dorada."
      }
    ]
  },
  {
    id: "frias",
    name: "Refrescos & Cocteles Fríos",
    icon: "GlassWater",
    items: [
      {
        name: "Iced Coffee",
        price: 14.00,
        description: "Café de prensa fría servido sobre abundante hielo cristalino para un refresco limpio y enérgico."
      },
      {
        name: "Iced Capuccino / Latte",
        price: 15.00,
        description: "Nuestras bebidas lácteas favoritas batidas en frío y servidas sobre rocas de hielo."
      },
      {
        name: "Berries Cold Brew",
        price: 15.00,
        description: "Extracción en frío de 18 horas impregnada con una reducción dulce de frutos rojos."
      },
      {
        name: "Piña Cold Brew",
        price: 14.00,
        description: "Cold brew refrescante infusionado con sutiles aceites y pulpa dulce de piña selvática."
      },
      {
        name: "Coco Cold Brew",
        price: 15.00,
        description: "Nuestra bebida veraniega por excelencia: cold brew mezclado con refrescante agua de coco orgánica y hielo."
      },
      {
        name: "Iced Matcha Latte",
        price: 15.00,
        description: "Matcha ceremonial de grado premium helado con leche batida, vertido sobre cubitos de hielo.",
        badge: "nuevo"
      },
      {
        name: "Iced Berries Matcha Latte",
        price: 17.00,
        description: "Matcha frío sobre una corona de coulis de fresas y moras caseras."
      },
      {
        name: "Matcha Spritz",
        price: 17.00,
        description: "Matcha ceremonial mezclado con agua tónica premium, hielo y una rodaja de limón sutil.",
        badge: "nuevo"
      },
      {
        name: "Berries Matcha Spritz",
        price: 17.00,
        description: "Matcha spritz dulce con un toque de jarabe de frutos rojos de la casa.",
        badge: "nuevo"
      },
      {
        name: "Smoothie mango",
        price: 18.00,
        description: "Combinación cremosa de pulpa de mango, yogurt búlgaro, un toque de hierba buena fresca y un chorrito de leche."
      },
      {
        name: "Berry Blast (Antioxidante)",
        price: 18.00,
        description: "Mix concentrado de arándanos frescos, fresas de Yanahuara, base de yogurt griego, miel de abeja andina y leche entera."
      },
      {
        name: "Limonada clásica",
        price: 9.00,
        description: "Refrescante zumo de limones recién exprimidos con jarabe de goma casero y hielo picado."
      },
      {
        name: "Jugos Sencillos (Piña / Papaya / Mango)",
        price: 13.00,
        description: "Jugos 100% de pura pulpa de fruta natural de la estación licuados al minuto, sin endulzantes artificiales (S/ 13.00 a S/ 14.00)."
      },
      {
        name: "Green Detox",
        price: 15.00,
        description: "Batido súper energizante y revitalizante de espinaca baby fresca, piña, pepino, zumo de limón, endulzado de manera orgánica y natural."
      }
    ]
  },
  {
    id: "cocteles",
    name: "Coctelería Clásica & de Autor",
    icon: "Wine",
    items: [
      {
        name: "Tinto de Verano (Built)",
        price: 23.00,
        description: "Vino tinto joven servido con jugo fresco de cítricos, gaseosa blanca, abundante hielo y una rodaja de naranja."
      },
      {
        name: "Mojito clásico / maracuyá / fresa",
        price: 23.00,
        description: "Ron blanco macerado con menta fresca, limón sutil, jarabe de goma y un chorro de soda (versión clásica o frutada)."
      },
      {
        name: "Cuba libre (Built)",
        price: 21.00,
        description: "Ron añejo premium, bebida refrescante de cola y rodajas abundantes de limón fresco.",
        badge: "nuevo"
      },
      {
        name: "Carajillo (Shaking)",
        price: 24.00,
        description: "La combinación española ideal: espresso recién extraído y licor de hierbas aromáticas Licor 43, agitado con hielo."
      },
      {
        name: "Expresso martini",
        price: 24.00,
        description: "Espresso doble súper concentrado de especialidad, vodka premium, licor de café y una pizca de jarabe de vainilla dulce.",
        badge: "nuevo"
      },
      {
        name: "Pisco sour clásico (Shaking)",
        price: 23.00,
        description: "Nuestra bebida bandera: Pisco quebranta peruano, jarabe de goma, zumo fresco de limón sutil y clara de huevo batida con amargo de Angostura."
      },
      {
        name: "Pisco sour maracuyá / fresa",
        price: 23.00,
        description: "Refrescante reversión de pisco sour mezclado con pulpa ácida de maracuyá o fresas licuadas de Yanahuara."
      },
      {
        name: "Aperol Spritz",
        price: 24.00,
        description: "Copa globo con Aperol amargo, espumante Prosecco italiano seco, agua con gas helada y una fresca rodaja aromática de naranja."
      },
      {
        name: "Tinto Bondiett (Firma de la Casa)",
        price: 25.00,
        description: "Cóctel de autor formulado con vino tinto de la casa, jarabe de frutos de estación macerados y un toque secreto aromático."
      },
      {
        name: "Amor Pasión Fusión",
        price: 25.00,
        description: "Refrescante trago largo preparado con pulpas cítricas andinas y un destilado aromático ideal para las tardes calurosas."
      },
      {
        name: "Éxtasis (Bebida de Autor)",
        price: 27.00,
        description: "Mezcla de sabores herbales con destilados nacionales, que te invita a relajar y bajar el ritmo lentamente.",
        badge: "nuevo"
      },
      {
        name: "Sangría Bondiett (Por copa / jarra)",
        price: 16.00,
        description: "Sangría casera macerada con frutas frescas locales, canela y licor de naranja (Copa: S/ 16.00 | Jarra: S/ 35.00).",
        badge: "nuevo"
      }
    ]
  },
  {
    id: "almuerzos",
    name: "Almuerzos Completos",
    icon: "Soup",
    items: [
      {
        name: "Saltado de pollo",
        price: 25.00,
        description: "Trozos jugosos de pechuga de pollo salteados al wok con cebolla, tomate, ají amarillo y especias. (Incluye bebida del día + postre casero de cortesía)."
      },
      {
        name: "Lasagna napoltana",
        price: 26.00,
        description: "Nuestra deliciosa lasagna caliente con salsa boloñesa y abundante queso gratinado. (Incluye bebida del día + postre casero de cortesía)."
      },
      {
        name: "Milanesa de pollo",
        price: 26.00,
        description: "Pechuga de pollo empanizada súper crujiente servida con guarnición fresca del día. (Incluye bebida del día + postre casero de cortesía)."
      },
      {
        name: "Bisteck con tallarines verdes",
        price: 25.00,
        description: "Filete de carne sellado a la plancha servido sobre generosa pasta spaghetti en crema de espinaca, albahaca y queso. (Incluye bebida del día + postre casero de cortesía)."
      },
      {
        name: "Pollo al grill",
        price: 25.00,
        description: "Filete de pechuga magra sellado a la parrilla, aromático y tierno. (Incluye de manera integral bebida de la casa + postre casero)."
      }
    ]
  }
];
