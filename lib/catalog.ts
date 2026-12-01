export type Locale = 'es' | 'en';
export type I18n = Record<Locale, string>;
export type Item = { id:string; category:string; name:I18n; details:I18n; price:number; tags:string[] };
export const local = (es:string, en:string):I18n => ({es,en});
export const catalog: Item[] = [
  {
    "id": "peppe",
    "category": "pizza",
    "name": {
      "es": "Peppe Picante",
      "en": "Peppe Heat"
    },
    "details": {
      "es": "Pepperoni artesanal, miel picante y albahaca",
      "en": "Cup pepperoni, hot honey and basil"
    },
    "price": 1850,
    "tags": [
      "spicy",
      "special"
    ]
  },
  {
    "id": "marga",
    "category": "pizza",
    "name": {
      "es": "Marga de Barrio",
      "en": "Neighborhood Margherita"
    },
    "details": {
      "es": "Tomate San Marzano, fior di latte y albahaca",
      "en": "San Marzano tomatoes, fior di latte and basil"
    },
    "price": 1450,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "trufa",
    "category": "pizza",
    "name": {
      "es": "Trufa Traviesa",
      "en": "Truffle Trouble"
    },
    "details": {
      "es": "Hongos asados, mozzarella y aceite de trufa",
      "en": "Roasted mushrooms, mozzarella and truffle oil"
    },
    "price": 1980,
    "tags": [
      "vegetarian",
      "special"
    ]
  },
  {
    "id": "cuatro",
    "category": "pizza",
    "name": {
      "es": "Cuatro Quesos",
      "en": "Four-Cheese Bianca"
    },
    "details": {
      "es": "Mozzarella, provolone, parmesano y gorgonzola",
      "en": "Mozzarella, provolone, parmesan and gorgonzola"
    },
    "price": 1800,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "brisket",
    "category": "pizza",
    "name": {
      "es": "Brisket Ahumado",
      "en": "Smoked Brisket"
    },
    "details": {
      "es": "Brisket, cebolla morada y barbacoa",
      "en": "Brisket, red onion and barbecue sauce"
    },
    "price": 2200,
    "tags": [
      "special"
    ]
  },
  {
    "id": "huerta",
    "category": "pizza",
    "name": {
      "es": "La Huerta Rebelde",
      "en": "Rebel Garden"
    },
    "details": {
      "es": "Berenjena, morrón, aceitunas y pesto vegano",
      "en": "Eggplant, bell pepper, olives and vegan pesto"
    },
    "price": 1720,
    "tags": [
      "vegan",
      "vegetarian"
    ]
  },
  {
    "id": "pina",
    "category": "pizza",
    "name": {
      "es": "Piña Brava",
      "en": "Pineapple Inferno"
    },
    "details": {
      "es": "Ananá asado, jalapeño y panceta",
      "en": "Grilled pineapple, jalapeño and bacon"
    },
    "price": 1820,
    "tags": [
      "spicy"
    ]
  },
  {
    "id": "pesto",
    "category": "pizza",
    "name": {
      "es": "Pesto y Burrata",
      "en": "Pesto & Burrata"
    },
    "details": {
      "es": "Pesto de albahaca, burrata y tomates cherry",
      "en": "Basil pesto, burrata and cherry tomatoes"
    },
    "price": 2040,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "fugazza",
    "category": "pizza",
    "name": {
      "es": "Fugazzita",
      "en": "Onion & Provolone"
    },
    "details": {
      "es": "Cebollas doradas, provolone y orégano",
      "en": "Golden onions, provolone and oregano"
    },
    "price": 1630,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "chorizo",
    "category": "pizza",
    "name": {
      "es": "Chori de Leña",
      "en": "Wood-Fired Chorizo"
    },
    "details": {
      "es": "Chorizo, morrones y chimichurri",
      "en": "Chorizo, bell peppers and chimichurri"
    },
    "price": 1920,
    "tags": []
  },
  {
    "id": "mortadela",
    "category": "pizza",
    "name": {
      "es": "Mortadela Pistacho",
      "en": "Mortadella & Pistachio"
    },
    "details": {
      "es": "Mortadela, pistachos y crema de ricota",
      "en": "Mortadella, pistachios and whipped ricotta"
    },
    "price": 2110,
    "tags": []
  },
  {
    "id": "marinara",
    "category": "pizza",
    "name": {
      "es": "Marinara Ajo Loco",
      "en": "Garlic Lover's Marinara"
    },
    "details": {
      "es": "Tomate, ajo, orégano y aceite de oliva",
      "en": "Tomato, garlic, oregano and olive oil"
    },
    "price": 1400,
    "tags": [
      "vegan",
      "vegetarian"
    ]
  },
  {
    "id": "knots",
    "category": "side",
    "name": {
      "es": "Nudos de Ajo",
      "en": "Roasted Garlic Knots"
    },
    "details": {
      "es": "Masa madre, ajo asado y perejil",
      "en": "Sourdough, roasted garlic and parsley"
    },
    "price": 580,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "fries",
    "category": "side",
    "name": {
      "es": "Papas Trufadas",
      "en": "Truffle Parmesan Fries"
    },
    "details": {
      "es": "Papas doradas, trufa y parmesano",
      "en": "Golden fries, truffle and parmesan"
    },
    "price": 650,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "sticks",
    "category": "side",
    "name": {
      "es": "Bastones de Mozzarella",
      "en": "Crispy Mozzarella Sticks"
    },
    "details": {
      "es": "Mozzarella crocante con salsa de tomate",
      "en": "Crispy mozzarella with tomato dip"
    },
    "price": 640,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "wings",
    "category": "side",
    "name": {
      "es": "Alitas al Horno",
      "en": "Wood-Fired Wings"
    },
    "details": {
      "es": "Alitas con ají y limón",
      "en": "Chili-lime chicken wings"
    },
    "price": 850,
    "tags": [
      "spicy"
    ]
  },
  {
    "id": "caesar",
    "category": "side",
    "name": {
      "es": "César Crocante",
      "en": "Caesar Crunch Salad"
    },
    "details": {
      "es": "Romana, parmesano y crutones",
      "en": "Romaine, parmesan and croutons"
    },
    "price": 690,
    "tags": []
  },
  {
    "id": "orange",
    "category": "drink",
    "name": {
      "es": "Soda de Naranja Sanguina",
      "en": "Blood Orange Soda"
    },
    "details": {
      "es": "Naranja sanguina y burbujas",
      "en": "Blood orange and sparkling water"
    },
    "price": 420,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "cola",
    "category": "drink",
    "name": {
      "es": "Cola Clásica",
      "en": "Classic Cola"
    },
    "details": {
      "es": "Cola dulce y bien fría",
      "en": "Sweet cola served chilled"
    },
    "price": 350,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "lemon",
    "category": "drink",
    "name": {
      "es": "Limón Siciliano",
      "en": "Sicilian Lemon Fizz"
    },
    "details": {
      "es": "Limón, azúcar de caña y soda",
      "en": "Lemon, cane sugar and soda"
    },
    "price": 420,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "root",
    "category": "drink",
    "name": {
      "es": "Soda de Raíz",
      "en": "Craft Root Beer"
    },
    "details": {
      "es": "Soda especiada con vainilla",
      "en": "Spiced vanilla root beer"
    },
    "price": 450,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "peach",
    "category": "drink",
    "name": {
      "es": "Té Frío de Durazno",
      "en": "Iced Peach Tea"
    },
    "details": {
      "es": "Té negro frío y durazno",
      "en": "Chilled black tea and peach"
    },
    "price": 410,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "water",
    "category": "drink",
    "name": {
      "es": "Agua con Gas",
      "en": "Sparkling Mineral Water"
    },
    "details": {
      "es": "Agua mineral gasificada",
      "en": "Sparkling mineral water"
    },
    "price": 290,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "calzone",
    "category": "dessert",
    "name": {
      "es": "Mini Calzones de Avellana",
      "en": "Hazelnut Calzone Bites"
    },
    "details": {
      "es": "Masa horneada con chocolate y avellanas",
      "en": "Baked dough with chocolate and hazelnuts"
    },
    "price": 690,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "tiramisu",
    "category": "dessert",
    "name": {
      "es": "Tiramisú de la Casa",
      "en": "House Tiramisu"
    },
    "details": {
      "es": "Café, cacao y mascarpone",
      "en": "Coffee, cocoa and mascarpone"
    },
    "price": 730,
    "tags": [
      "vegetarian"
    ]
  },
  {
    "id": "honey",
    "category": "dip",
    "name": {
      "es": "Miel Picante",
      "en": "Hot Honey"
    },
    "details": {
      "es": "Miel infusionada con ají",
      "en": "Chili-infused honey"
    },
    "price": 200,
    "tags": [
      "spicy",
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "aioli",
    "category": "dip",
    "name": {
      "es": "Alioli de Ajo Asado",
      "en": "Roasted Garlic Aioli"
    },
    "details": {
      "es": "Ajo asado y limón",
      "en": "Roasted garlic and lemon"
    },
    "price": 190,
    "tags": [
      "vegetarian",
      "gf"
    ]
  },
  {
    "id": "tomato",
    "category": "dip",
    "name": {
      "es": "Salsa Marinara",
      "en": "Marinara Dip"
    },
    "details": {
      "es": "Tomate San Marzano y orégano",
      "en": "San Marzano tomato and oregano"
    },
    "price": 180,
    "tags": [
      "vegan",
      "vegetarian",
      "gf"
    ]
  }
];
export const categories = {all:local('Todo','All'), pizza:local('Pizzas','Signature pizzas'), lab:local('Armá tu pizza','Build your own'), side:local('Acompañamientos','Sides & knots'), drink:local('Bebidas','Sodas & drinks'), dessert:local('Postres','Desserts'), dip:local('Salsas','Dips & sauces')};
export const tags = {vegetarian:local('Vegetariano','Vegetarian'),vegan:local('Vegano','Vegan'),gf:local('Sin gluten','Gluten-free'),spicy:local('Picante','Spicy'),special:local('Especial de la casa','Chef’s special')};
export const options = {
 size:{personal:local('Personal · 10″','Personal · 10″'),large:local('Grande · 14″','Large · 14″'),party:local('Fiesta · 18″','Party · 18″')},
 crust:{classic:local('Masa madre','Sourdough'),gf:local('Masa sin gluten','Gluten-free crust'),stuffed:local('Borde relleno','Stuffed crust')},
 sauce:{red:local('Tomate San Marzano','San Marzano tomato'),white:local('Alfredo','Alfredo'),pesto:local('Pesto','Basil pesto'),bbq:local('Barbacoa','BBQ')},
 cheese:{mozzarella:local('Mozzarella','Mozzarella'),provolone:local('Provolone','Provolone'),vegan:local('Queso vegano','Vegan cheese'),none:local('Sin queso','No cheese')},
 topping:{pepperoni:local('Pepperoni','Pepperoni'),bacon:local('Panceta','Bacon'),mushrooms:local('Hongos','Mushrooms'),basil:local('Albahaca','Basil'),jalapeno:local('Jalapeño','Jalapeño'),onions:local('Cebolla morada','Red onion'),olives:local('Aceitunas negras','Black olives'),tomatoes:local('Tomates cherry','Cherry tomatoes'),peppers:local('Morrón asado','Roasted bell pepper'),pineapple:local('Ananá grillado','Grilled pineapple'),prosciutto:local('Jamón crudo','Prosciutto'),arugula:local('Rúcula','Arugula'),feta:local('Queso feta','Feta'),corn:local('Choclo asado','Roasted corn')},
 drink:{regular:local('Clásica','Regular'),large:local('Grande','Large')},ice:{yes:local('Con hielo','With ice'),no:local('Sin hielo','No ice')}
};
export const bundles = [
 {id:'duo', name:local('Dúo de Barrio','Neighborhood Duo'), pizza:1, side:1, drink:2, price:3150},
 {id:'family', name:local('Mesa Familiar','Family Table'), pizza:2, side:2, drink:4, price:6200},
 {id:'game', name:local('La Previa','Game Night'), pizza:3, side:2, drink:4, price:7800}
];
export const stores=[
 {id:'centro', name:local('Centro','Downtown'),address:'126 Dough St, Brooklyn, NY',zips:['11201','11205','11217']},
 {id:'oeste', name:local('Oeste','Westside'),address:'72 Oven Ave, Brooklyn, NY',zips:['11215','11218','11232']},
 {id:'rio', name:local('Costanera','Waterfront'),address:'49 Crust Pier, Brooklyn, NY',zips:['11211','11222','11249']}
];
export const promos = [{code:'BUENAMASA15',percent:15,gift:null},{code:'SODAGRATIS',percent:0,gift:'orange'},{code:'NUDOSGRATIS',percent:0,gift:'knots'}];
export const reviewTags = {crust:local('La mejor masa','Best crust'),delivery:local('Entrega rápida','Fast delivery'),vegan:local('Opciones veganas','Vegan options')};
export const reviewSeed = [
 {id:'demo-mica',author:'Mica R.',rating:5,tag:'crust',body:local('El borde tiene ese crocante que hace que no dejes ni una miga.','The crust has the kind of crunch that leaves no crumbs behind.')},
 {id:'demo-jules',author:'Jules P.',rating:5,tag:'vegan',body:local('La Huerta Rebelde vino cargada de verduras y el pesto estaba buenísimo.','The Rebel Garden was packed with vegetables, and the pesto was excellent.')},
 {id:'demo-nico',author:'Nico T.',rating:5,tag:'delivery',body:local('Llegó caliente al entretiempo. Los nudos de ajo duraron dos minutos.','It arrived hot at halftime. The garlic knots lasted two minutes.')},
 {id:'demo-ana',author:'Ana M.',rating:5,tag:'crust',body:local('Pedimos una Fugazzita y otra con miel picante. La próxima repetimos las dos.','We ordered a Fugazzita and one with hot honey. Next time we’re getting both again.')}
];
export const money = (cents:number, locale:Locale) => new Intl.NumberFormat(locale==='es'?'es-US':'en-US',{style:'currency',currency:'USD'}).format(cents/100);

