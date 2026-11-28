"use strict";

const STORAGE_KEY = "mesa-mes-v1";
const TINTI_STORE_NAME = "Tinti Superatacado";
const FONSECA_STORE_NAME = "Supermercado Fonseca";
const FONSECA_PRICE_DATE = "2026-11-27";
const SOLAR_STORE_NAME = "Solar Supermercados";
const SOLAR_PRICE_DATE = "2026-11-27";
const SOLAR_FLYER_VALID_UNTIL = "2026-11-29";
const SOLAR_FLYER_URL = "https://solarsupermercados.com.br/wp-content/uploads/2026/11/BLACK-FRIDAY-27-A-29-NOV.pdf";
const PIERIM_STORE_NAME = "Supermercado Pierim";
const PIERIM_PRICE_DATE = "2026-11-27";
const PIERIM_PROMO_VALID_UNTIL = "2026-11-30";
const GRICKI_STORE_NAME = "Supermercados Gricki";
const GRICKI_PRICE_DATE = "2026-11-27";
const GRICKI_FLYER_VALID_UNTIL = "2026-11-27";
const GRICKI_FLYER_URL = "https://www.supermercadosgricki.com.br/wp-content/uploads/2026/11/offer_sexta_black.pdf";
const TINTI_OCR_CACHE_KEY = "mesa-mes-tinti-ocr-v1";
const TESSERACT_SCRIPT_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
const TESSERACT_WORKER_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js";
const TESSERACT_CORE_URL = "https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1";
const PORTUGUESE_DATA_URL = "https://tessdata.projectnaptha.com/4.0.0_best";
const INITIAL_ITEMS = [
  { id: "beef", name: "Carne bovina", type: "Alimentação", category: "Carnes", unit: "kg", base: 6, reference: "dieese-sp" },
  { id: "milk", name: "Leite", type: "Alimentação", category: "Laticínios", unit: "litro", base: 7.5, reference: "dieese-sp" },
  { id: "beans", name: "Feijão", type: "Alimentação", category: "Grãos e cereais", unit: "kg", base: 4.5, reference: "dieese-sp" },
  { id: "rice", name: "Arroz", type: "Alimentação", category: "Grãos e cereais", unit: "kg", base: 3, reference: "dieese-sp" },
  { id: "wheat-flour", name: "Farinha de trigo", type: "Alimentação", category: "Grãos e cereais", unit: "kg", base: 1.5, reference: "dieese-sp" },
  { id: "potato", name: "Batata", type: "Alimentação", category: "Hortifruti", unit: "kg", base: 6, reference: "dieese-sp" },
  { id: "tomato", name: "Tomate", type: "Alimentação", category: "Hortifruti", unit: "kg", base: 9, reference: "dieese-sp" },
  { id: "bread", name: "Pão francês", type: "Alimentação", category: "Padaria", unit: "kg", base: 6, reference: "dieese-sp" },
  { id: "coffee", name: "Café em pó", type: "Alimentação", category: "Bebidas", unit: "kg", base: 0.6, reference: "dieese-sp" },
  { id: "banana", name: "Banana", type: "Alimentação", category: "Hortifruti", unit: "unidade", base: 90, reference: "dieese-sp" },
  { id: "sugar", name: "Açúcar", type: "Alimentação", category: "Mercearia", unit: "kg", base: 3, reference: "dieese-sp" },
  { id: "oil", name: "Óleo", type: "Alimentação", category: "Óleos e gorduras", unit: "litro", base: 0.9, reference: "dieese-sp" },
  { id: "butter", name: "Manteiga", type: "Alimentação", category: "Laticínios", unit: "kg", base: 0.75, reference: "dieese-sp" },
  { id: "pasta", name: "Macarrão", type: "Alimentação", category: "Grãos e cereais", unit: "kg", base: 1.5, reference: "complemento" },
  { id: "chicken", name: "Frango", type: "Alimentação", category: "Carnes", unit: "kg", base: 2, reference: "complemento" },
  { id: "eggs", name: "Ovos", type: "Alimentação", category: "Proteínas", unit: "dúzia", base: 1, reference: "complemento" },
  { id: "vegetables", name: "Outros legumes e verduras", type: "Alimentação", category: "Hortifruti", unit: "kg", base: 6, reference: "complemento" },
  { id: "fruit", name: "Outras frutas", type: "Alimentação", category: "Hortifruti", unit: "kg", base: 5, reference: "complemento" },
  { id: "soap", name: "Sabonete", type: "Higiene", category: "Higiene pessoal", unit: "unidade", base: 4 },
  { id: "toothpaste", name: "Creme dental", type: "Higiene", category: "Higiene pessoal", unit: "unidade", base: 1 },
  { id: "detergent", name: "Detergente", type: "Limpeza", category: "Limpeza da casa", unit: "unidade", base: 2 }
];
const INITIAL_FONSECA_OFFERS = {
  rice: [
    {
      id: "fonseca-rice-tipo1-5kg-2026-11-27",
      price: "4.18",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Fonseca",
      size: "5 kg",
      detail: "Arroz Branco Fonseca Tipo 1 · pacote 5 kg · anunciado por R$ 20,90",
      url: "https://www.supermercadosfonseca.com.br/produto/11763/arroz-branco-fonseca-tipo-1-5kg"
    }
  ],
  beans: [
    {
      id: "fonseca-beans-carioca-2kg-2026-11-27",
      price: "9.45",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Fonseca",
      size: "2 kg",
      detail: "Feijão carioca Fonseca · pacote 2 kg · anunciado por R$ 18,90",
      url: "https://www.supermercadosfonseca.com.br/produto/11831/feijao-carioca-fonseca-2kg"
    }
  ],
  chicken: [
    {
      id: "fonseca-chicken-coxa-sadia-1kg-2026-11-27",
      price: "15.98",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Sadia",
      size: "1 kg",
      detail: "Coxa de frango Sadia congelada · pacote 1 kg · anunciado por R$ 15,98",
      url: "https://www.supermercadosfonseca.com.br/produto/95/coxa-de-frango-sadia-congelada-1kg"
    },
    {
      id: "fonseca-chicken-filezinho-sadia-1kg-2026-11-27",
      price: "23.90",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Sadia",
      size: "1 kg",
      detail: "Filezinho de peito de frango Sadia · bandeja 1 kg · anunciado por R$ 23,90",
      url: "https://www.supermercadosfonseca.com.br/produto/2685/filezinho-de-peito-de-frango-sadia-bandeja-de-1kg"
    },
    {
      id: "fonseca-chicken-passarinho-seara-1kg-2026-11-27",
      price: "21.49",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Seara",
      size: "1 kg",
      detail: "Frango a passarinho Seara · pacote 1 kg · anunciado por R$ 21,49",
      url: "https://www.supermercadosfonseca.com.br/produto/2534/frango-a-pass-seara-pa-1kg"
    }
  ],
  eggs: [
    {
      id: "fonseca-eggs-naturegg-10-2026-11-27",
      price: "17.39",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Naturegg",
      size: "10 unidades",
      detail: "Ovos Naturegg vermelhos grandes caipiras · embalagem com 10 · anunciado por R$ 14,49",
      url: "https://www.supermercadosfonseca.com.br/produto/5028/ovos-naturegg-vermelho-grande-caipira-10-und"
    },
    {
      id: "fonseca-eggs-caipira-20-2026-11-27",
      price: "16.74",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Naturegg",
      size: "20 unidades",
      detail: "Ovo caipira Naturegg · embalagem com 20 · anunciado por R$ 27,90",
      url: "https://www.supermercadosfonseca.com.br/produto/5577/ovo-caipira-naturegg-c20-un"
    }
  ],
  vegetables: [
    {
      id: "fonseca-vegetables-potato-1kg-2026-11-27",
      price: "4.78",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "",
      size: "1 kg",
      detail: "Batata · embalagem 1 kg · anunciado por R$ 4,78",
      url: "https://www.supermercadosfonseca.com.br/produto/11645/batata-1kg"
    },
    {
      id: "fonseca-vegetables-tomato-500g-2026-11-27",
      price: "21.98",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "",
      size: "500 g",
      detail: "Tomate · embalagem 500 g por R$ 10,99 (R$ 21,98/kg)",
      url: "https://www.supermercadosfonseca.com.br/produto/11891/tomate-500g"
    },
    {
      id: "fonseca-vegetables-tomate-grape-500g-2026-11-27",
      price: "44.98",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "",
      size: "500 g",
      detail: "Tomate grape · bandeja 500 g · anunciado por R$ 22,49",
      url: "https://www.supermercadosfonseca.com.br/produto/737/tomate-grape-500g"
    },
    {
      id: "fonseca-vegetables-tomate-grape-kiara-180g-2026-11-27",
      price: "49.94",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Kiara",
      size: "180 g",
      detail: "Tomate grape vermelho Kiara · embalagem 180 g · anunciado por R$ 8,99",
      url: "https://www.supermercadosfonseca.com.br/produto/7254/tomate-grape-vermelho-kiara-180g"
    }
  ],
  fruit: [
    {
      id: "fonseca-fruit-laranja-pera-1kg-2026-11-27",
      price: "3.19",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "",
      size: "1 kg",
      detail: "Laranja pera · 1 kg · anunciado por R$ 3,19/kg",
      url: "https://www.supermercadosfonseca.com.br/produto/11625/laranja-pera-1kg"
    },
    {
      id: "fonseca-fruit-uva-tompson-500g-2026-11-27",
      price: "25.96",
      store: FONSECA_STORE_NAME,
      date: FONSECA_PRICE_DATE,
      validUntil: FONSECA_PRICE_DATE,
      sourceType: "fonseca-online",
      brand: "Tompson",
      size: "500 g",
      detail: "Uva branca sem semente Tompson · embalagem 500 g · anunciado por R$ 12,98",
      url: "https://www.supermercadosfonseca.com.br/produto/7480/uva-branca-ssemente-tompson-500gr"
    }
  ]
};
function solarFlyerOffer(id, price, detail, metadata = {}) {
  return {
    id,
    price: String(price),
    store: `${SOLAR_STORE_NAME} · São José do Rio Pardo, SP`,
    date: SOLAR_PRICE_DATE,
    validUntil: SOLAR_FLYER_VALID_UNTIL,
    sourceType: "solar-flyer",
    brand: metadata.brand || "",
    size: metadata.size || "",
    priceUnit: metadata.priceUnit,
    detail,
    url: SOLAR_FLYER_URL
  };
}
const INITIAL_SOLAR_OFFERS = {
  rice: [
    solarFlyerOffer(
      "solar-rice-madrinha-5kg-2026-11-27",
      "3.998",
      "Arroz tipo 1 Madrinha · pacote 5 kg por R$ 19,99 (R$ 4,00/kg)",
      { brand: "Madrinha", size: "5 kg" }
    )
  ],
  beans: [
    solarFlyerOffer(
      "solar-beans-da-cesta-2kg-2026-11-27",
      "6.245",
      "Feijão carioca Da Cesta · pacote 2 kg por R$ 12,49 (R$ 6,25/kg)",
      { brand: "Da Cesta", size: "2 kg" }
    )
  ],
  pasta: [
    solarFlyerOffer(
      "solar-pasta-dona-benta-500g-2026-11-27",
      "3.98",
      "Macarrão sêmola Dona Benta · pacote 500 g por R$ 1,99 (R$ 3,98/kg)",
      { brand: "Dona Benta", size: "500 g" }
    ),
    solarFlyerOffer(
      "solar-pasta-petybon-lasanha-200g-2026-11-27",
      "17.45",
      "Massa para lasanha Petybon · pacote 200 g por R$ 3,49 (R$ 17,45/kg)",
      { brand: "Petybon", size: "200 g" }
    )
  ],
  chicken: [
    solarFlyerOffer(
      "solar-chicken-coxa-sobrecoxa-2026-11-27",
      "7.89",
      "Coxa com sobrecoxa de frango · preço anunciado por kg",
      { size: "kg" }
    ),
    solarFlyerOffer(
      "solar-chicken-file-2026-11-27",
      "19.99",
      "Filé de frango em bife · preço anunciado por kg",
      { size: "kg" }
    )
  ],
  vegetables: [
    solarFlyerOffer(
      "solar-vegetables-carrot-2026-11-27",
      "1.69",
      "Cenoura graúda · preço anunciado por kg",
      { size: "kg" }
    ),
    solarFlyerOffer(
      "solar-vegetables-tomato-2026-11-27",
      "8.99",
      "Tomate · preço anunciado por kg",
      { size: "kg" }
    )
  ],
  fruit: [
    solarFlyerOffer(
      "solar-fruit-watermelon-2026-11-27",
      "1.99",
      "Melancia · preço anunciado por kg",
      { size: "kg" }
    ),
    solarFlyerOffer(
      "solar-fruit-banana-nanica-2026-11-27",
      "3.99",
      "Banana nanica · preço anunciado por kg",
      { size: "kg", priceUnit: "kg" }
    ),
    solarFlyerOffer(
      "solar-fruit-papaya-2026-11-27",
      "4.39",
      "Mamão papaya · preço anunciado por kg",
      { size: "kg" }
    ),
    solarFlyerOffer(
      "solar-fruit-apple-national-2026-11-27",
      "3.79",
      "Maçã nacional · preço anunciado por kg",
      { size: "kg" }
    )
  ],
  detergent: [
    solarFlyerOffer(
      "solar-detergent-limpol-500ml-2026-11-27",
      "2.19",
      "Lava-louças Limpol · frasco 500 ml · anunciado por R$ 2,19",
      { brand: "Limpol", size: "500 ml" }
    )
  ],
  soap: [
    solarFlyerOffer(
      "solar-soap-dove-90g-2026-11-27",
      "3.49",
      "Sabonete Dove · unidade de 90 g · anunciado por R$ 3,49",
      { brand: "Dove", size: "90 g" }
    )
  ]
};
function pierimOnlineOffer(id, price, detail, sku, metadata = {}) {
  return {
    id,
    price: String(price),
    store: `${PIERIM_STORE_NAME} · São José do Rio Pardo, SP`,
    date: PIERIM_PRICE_DATE,
    validUntil: metadata.validUntil || PIERIM_PRICE_DATE,
    sourceType: "pierim-online",
    brand: metadata.brand || "",
    size: metadata.size || "",
    priceUnit: metadata.priceUnit,
    detail,
    url: `https://saojose.pierimonline.com.br/product?sku=${sku}`
  };
}
const INITIAL_PIERIM_OFFERS = {
  rice: [
    pierimOnlineOffer(
      "pierim-rice-kometudo-tipo1-5kg-2026-11-27",
      "5.80",
      "Arroz Kometudo tipo 1 · pacote 5 kg por R$ 29,00 (R$ 5,80/kg)",
      "198110",
      { brand: "Kometudo", size: "5 kg" }
    )
  ],
  beans: [
    pierimOnlineOffer(
      "pierim-beans-carioca-2kg-2026-11-27",
      "7.945",
      "Feijão carioca Pierim · pacote 2 kg por R$ 15,89 (R$ 7,95/kg); preço normal R$ 19,17 · promoção indicada no site",
      "173933",
      { brand: "Pierim", size: "2 kg", validUntil: PIERIM_PROMO_VALID_UNTIL }
    )
  ],
  pasta: [
    pierimOnlineOffer(
      "pierim-pasta-galo-fideos-500g-2026-11-27",
      "7.46",
      "Macarrão Galo Fideos · pacote 500 g por R$ 3,73 (R$ 7,46/kg)",
      "917490",
      { brand: "Galo", size: "500 g" }
    )
  ],
  chicken: [
    pierimOnlineOffer(
      "pierim-chicken-passarinho-seara-1kg-2026-11-27",
      "18.31",
      "Frango a passarinho Seara · pacote 1 kg por R$ 18,31",
      "1027478",
      { brand: "Seara", size: "1 kg" }
    )
  ],
  eggs: [
    pierimOnlineOffer(
      "pierim-eggs-coag-dozen-2026-11-27",
      "8.20",
      "Ovos brancos COAG grandes · dúzia por R$ 8,20",
      "1022386",
      { brand: "COAG", size: "12 unidades" }
    )
  ],
  milk: [
    pierimOnlineOffer(
      "pierim-milk-amanhecer-1l-2026-11-27",
      "5.24",
      "Leite integral Amanhecer · embalagem de 1 litro por R$ 5,24",
      "1028655",
      { brand: "Amanhecer", size: "1 litro" }
    )
  ],
  vegetables: [
    pierimOnlineOffer(
      "pierim-vegetables-carrot-2026-11-27",
      "4.31",
      "Cenoura · preço anunciado por kg",
      "1854",
      { size: "kg" }
    ),
    pierimOnlineOffer(
      "pierim-vegetables-tomato-2026-11-27",
      "21.05",
      "Tomate a granel · preço anunciado por kg",
      "2806",
      { size: "kg" }
    )
  ],
  fruit: [
    pierimOnlineOffer(
      "pierim-fruit-banana-nanica-2026-11-27",
      "5.82",
      "Banana nanica · preço anunciado por kg",
      "1229",
      { size: "kg", priceUnit: "kg" }
    ),
    pierimOnlineOffer(
      "pierim-fruit-apple-gala-2026-11-27",
      "9.71",
      "Maçã Gala · preço anunciado por kg",
      "925",
      { size: "kg" }
    ),
    pierimOnlineOffer(
      "pierim-fruit-papaya-2026-11-27",
      "7.87",
      "Mamão papaya · preço anunciado por kg",
      "3070",
      { size: "kg" }
    ),
    pierimOnlineOffer(
      "pierim-fruit-watermelon-2026-11-27",
      "4.74",
      "Melancia · preço anunciado por kg",
      "2905",
      { size: "kg" }
    )
  ],
  oil: [
    pierimOnlineOffer(
      "pierim-oil-abc-900ml-2026-11-27",
      "8.70",
      "Óleo de soja ABC · frasco 900 ml por R$ 7,83 (R$ 8,70/litro)",
      "279833",
      { brand: "ABC", size: "900 ml" }
    )
  ],
  soap: [
    pierimOnlineOffer(
      "pierim-soap-palmolive-85g-2026-11-27",
      "3.45",
      "Sabonete Palmolive · unidade de 85 g por R$ 3,45",
      "1029959",
      { brand: "Palmolive", size: "85 g" }
    )
  ],
  toothpaste: [
    pierimOnlineOffer(
      "pierim-toothpaste-oralb-70g-2026-11-27",
      "3.73",
      "Creme dental Oral-B 4 em 1 · tubo de 70 g por R$ 3,73",
      "1010778",
      { brand: "Oral-B", size: "70 g" }
    )
  ],
  detergent: [
    pierimOnlineOffer(
      "pierim-detergent-rajj-500ml-2026-11-27",
      "2.65",
      "Lava-louças Rajja · frasco de 500 ml por R$ 2,65",
      "1029576",
      { brand: "Rajja", size: "500 ml" }
    )
  ]
};
function grickiFlyerOffer(id, price, detail, metadata = {}) {
  return {
    id,
    price: String(price),
    store: `${GRICKI_STORE_NAME} · Vargem Grande do Sul, SP`,
    date: GRICKI_PRICE_DATE,
    validUntil: GRICKI_FLYER_VALID_UNTIL,
    sourceType: "gricki-flyer",
    brand: metadata.brand || "",
    size: metadata.size || "",
    detail,
    url: GRICKI_FLYER_URL
  };
}
const INITIAL_GRICKI_OFFERS = {
  beef: [
    grickiFlyerOffer(
      "gricki-beef-coxao-mole-kg-2026-11-27",
      "42.90",
      "Carne bovina coxão mole · preço anunciado por R$ 42,90/kg",
      { size: "kg" }
    )
  ],
  chicken: [
    grickiFlyerOffer(
      "gricki-chicken-coxa-sobrecoxa-sadia-1kg-2026-11-27",
      "8.99",
      "Coxa e sobrecoxa Sadia congeladas · pacote de 1 kg por R$ 8,99",
      { brand: "Sadia", size: "1 kg" }
    )
  ],
  tomato: [
    grickiFlyerOffer(
      "gricki-tomato-kg-2026-11-27",
      "9.98",
      "Tomate · preço anunciado por R$ 9,98/kg",
      { size: "kg" }
    )
  ]
};
const INITIAL_OFFERS = structuredClone(INITIAL_FONSECA_OFFERS);
Object.entries(INITIAL_SOLAR_OFFERS).forEach(([itemId, offers]) => {
  INITIAL_OFFERS[itemId] = [...(INITIAL_OFFERS[itemId] || []), ...structuredClone(offers)];
});
Object.entries(INITIAL_PIERIM_OFFERS).forEach(([itemId, offers]) => {
  INITIAL_OFFERS[itemId] = [...(INITIAL_OFFERS[itemId] || []), ...structuredClone(offers)];
});
Object.entries(INITIAL_GRICKI_OFFERS).forEach(([itemId, offers]) => {
  INITIAL_OFFERS[itemId] = [...(INITIAL_OFFERS[itemId] || []), ...structuredClone(offers)];
});
const OFFER_ITEM_MOVES = {
  "fonseca-vegetables-potato-1kg-2026-11-27": { from: "vegetables", to: "potato", size: "1 kg" },
  "fonseca-vegetables-tomato-500g-2026-11-27": { from: "vegetables", to: "tomato", size: "500 g" },
  "fonseca-vegetables-tomate-grape-500g-2026-11-27": { from: "vegetables", to: "tomato", size: "500 g" },
  "fonseca-vegetables-tomate-grape-kiara-180g-2026-11-27": { from: "vegetables", to: "tomato", brand: "Kiara", size: "180 g" },
  "solar-vegetables-tomato-2026-11-27": { from: "vegetables", to: "tomato", size: "kg" },
  "pierim-vegetables-tomato-2026-11-27": { from: "vegetables", to: "tomato", size: "kg" },
  "solar-fruit-banana-nanica-2026-11-27": { from: "fruit", to: "banana", size: "kg", priceUnit: "kg" },
  "pierim-fruit-banana-nanica-2026-11-27": { from: "fruit", to: "banana", size: "kg", priceUnit: "kg" }
};
function moveKnownOffersToSpecificItems(offersByItem) {
  Object.entries(OFFER_ITEM_MOVES).forEach(([offerId, move]) => {
    const sourceOffers = Array.isArray(offersByItem[move.from]) ? offersByItem[move.from] : [];
    const movedOffer = sourceOffers.find((offer) => offer && offer.id === offerId);
    if (!movedOffer) return;

    offersByItem[move.from] = sourceOffers.filter((offer) => !offer || offer.id !== offerId);
    const destinationOffers = Array.isArray(offersByItem[move.to]) ? offersByItem[move.to] : [];
    if (!destinationOffers.some((offer) => offer && offer.id === offerId)) {
      destinationOffers.push({
        ...movedOffer,
        brand: movedOffer.brand || move.brand || "",
        size: movedOffer.size || move.size || "",
        priceUnit: movedOffer.priceUnit || move.priceUnit
      });
    }
    offersByItem[move.to] = destinationOffers;
  });
}
moveKnownOffersToSpecificItems(INITIAL_OFFERS);
const INITIAL_OFFER_IDS = new Set(
  Object.values(INITIAL_OFFERS).flatMap((offers) => offers.map((offer) => offer.id))
);
const cloudConfig = window.MESA_MES_CONFIG || {};
let cloudClient = null;
let cloudSession = null;
let cloudOffers = [];
const MAP_CENTRE = { latitude: -21.7118854, longitude: -46.8284162 };
const MAP_REFERENCES = [
  { name: "Supermercado Fonseca", city: "São José do Rio Pardo, SP", address: "Rua Marechal Deodoro", category: "Supermercado", latitude: -21.594429, longitude: -46.8870239, osmType: "way", osmId: 684675123, source: "OpenStreetMap" },
  { name: "Supermercado (sem nome no cadastro)", city: "São José do Rio Pardo, SP", address: "Rua dos Paulistas", category: "Supermercado", latitude: -21.5910435, longitude: -46.8990352, osmType: "way", osmId: 823571441, source: "OpenStreetMap" },
  { name: "Supermercado (sem nome no cadastro)", city: "Vargem Grande do Sul, SP", address: "Avenida Expressa Antônio Bolonha", category: "Supermercado", latitude: -21.8323037, longitude: -46.9016449, osmType: "way", osmId: 1304015943, source: "OpenStreetMap" },
  { name: "Mercado São Roque", city: "Águas da Prata, SP", address: "Rua Capitão João Urias", category: "Supermercado", latitude: -21.8361625, longitude: -46.7434071, osmType: "way", osmId: 478206743, source: "OpenStreetMap" },
  { name: "Supermercado Nossa Senhora Aparecida", city: "Casa Branca, SP", address: "Rua Altino Arantes", category: "Supermercado", latitude: -21.7798036, longitude: -47.078617, osmType: "node", osmId: 6486964292, source: "OpenStreetMap" },
  { name: "Avenida Brasil", city: "Caconde, SP", address: "Avenida Brasil", category: "Supermercado", latitude: -21.5369791, longitude: -46.6457552, osmType: "way", osmId: 1285980896, source: "OpenStreetMap" },
  { name: "Supermercado (sem nome no cadastro)", city: "São João da Boa Vista, SP", address: "Rua Antônio Torres", category: "Supermercado", latitude: -21.9535061, longitude: -46.7956642, osmType: "node", osmId: 4394724635, source: "OpenStreetMap" },
  { name: "Val Supermercado", city: "Caconde, SP", address: "Avenida da Liberdade", category: "Supermercado", latitude: -21.5357382, longitude: -46.6416014, osmType: "way", osmId: 1281160694, source: "OpenStreetMap" },
  { name: "Supermercado Pierim Loja 04", city: "Casa Branca, SP", address: "Praça Barão do Rio Pardo", category: "Supermercado", latitude: -21.7707441, longitude: -47.0886978, osmType: "node", osmId: 11060809535, source: "OpenStreetMap" },
  { name: "Sempre Vale", city: "São João da Boa Vista, SP", address: "Rua Padre Donizetti Tavares de Lima", category: "Supermercado", latitude: -21.9640166, longitude: -46.7927923, osmType: "way", osmId: 416128459, source: "OpenStreetMap" },
  { name: "Supermercado Bretas", city: "Poços de Caldas, MG", address: "Rua Barão do Campo Místico", category: "Supermercado", latitude: -21.7906664, longitude: -46.5672494, osmType: "way", osmId: 1390547813, source: "OpenStreetMap" },
  { name: "San Michel Supermercado", city: "Poços de Caldas, MG", address: "Rua Correia Neto", category: "Supermercado", latitude: -21.791394, longitude: -46.5634217, osmType: "node", osmId: 1665859535, source: "OpenStreetMap" },
  { name: "Supermercado Sanjoanense", city: "São João da Boa Vista, SP", address: "Rua Ademar de Barros", category: "Supermercado", latitude: -21.9737014, longitude: -46.7946477, osmType: "node", osmId: 3018196872, source: "OpenStreetMap" },
  { name: "Empório São Benedito", city: "São João da Boa Vista, SP", address: "Rua Capitão José Alexandre", category: "Supermercado", latitude: -21.9745599, longitude: -46.8030133, osmType: "node", osmId: 3805939379, source: "OpenStreetMap" },
  { name: "FortMix", city: "São João da Boa Vista, SP", address: "Avenida Doutor Oscar Pirajá Martins", category: "Supermercado", latitude: -21.9742255, longitude: -46.783391, osmType: "way", osmId: 682790712, source: "OpenStreetMap" },
  { name: "Supervitória", city: "São João da Boa Vista, SP", address: "Avenida Doutor Durval Nicolau", category: "Supermercado", latitude: -21.9722961, longitude: -46.7749431, osmType: "node", osmId: 14223633958, source: "OpenStreetMap" },
  { name: "Fonseca Supermercados", city: "São João da Boa Vista, SP", address: "Rua Hélio Correa da Fonseca", category: "Supermercado", latitude: -21.9772855, longitude: -46.7996157, osmType: "way", osmId: 1582462173, source: "OpenStreetMap" },
  { name: "Supermercado Pelaquim", city: "São João da Boa Vista, SP", address: "Rua Catorze de Julho", category: "Supermercado", latitude: -21.9771516, longitude: -46.7956512, osmType: "node", osmId: 3018408071, source: "OpenStreetMap" },
  { name: "Spasso Sabores", city: "São João da Boa Vista, SP", address: "Avenida Doutor Durval Nicolau", category: "Supermercado", latitude: -21.9732656, longitude: -46.7672308, osmType: "node", osmId: 11923725149, source: "OpenStreetMap" },
  { name: "Supermercado Forte Mix", city: "São João da Boa Vista, SP", address: "Rua Coronel José Procópio", category: "Supermercado", latitude: -21.9808715, longitude: -46.7965063, osmType: "way", osmId: 669451666, source: "OpenStreetMap" },
  { name: "Supermercado Corso", city: "São João da Boa Vista, SP", address: "Rua Eduardo Lopes Castilho, 495", category: "Supermercado", latitude: -21.9805985, longitude: -46.784198, osmType: "way", osmId: 623276545, source: "OpenStreetMap" },
  { name: "Supermercado São Rafael", city: "São João da Boa Vista, SP", address: "Rua Monsenhor João Ramalho", category: "Supermercado", latitude: -21.9835177, longitude: -46.776979, osmType: "node", osmId: 11775547470, source: "OpenStreetMap" },
  { name: "Sempre Vale Supermercados", city: "São João da Boa Vista, SP", address: "Rua Henrique Cabral de Vasconcelos", category: "Supermercado", latitude: -21.9938434, longitude: -46.7819122, osmType: "way", osmId: 545364050, source: "OpenStreetMap" },
  { name: "Supermercado Marajó", city: "São Sebastião da Grama, SP", address: "Rua Capitão Joaquim Rabêlo de Andrade, 188", category: "Supermercado", latitude: -21.7101114, longitude: -46.824152, source: "Google Maps" },
  { name: "Sempre Mais Supermercados", city: "São Sebastião da Grama, SP", address: "Rua Paraná, 341", category: "Supermercado", latitude: -21.7104211, longitude: -46.8288186, source: "Google Maps" },
  { name: "Ideal Supermercados - Loja 02", city: "São Sebastião da Grama, SP", address: "Rua Capitão Gabriel, 265", category: "Supermercado", latitude: -21.7094364, longitude: -46.8211212, source: "Google Maps" },
  { name: "Supermercado Popular", city: "São Sebastião da Grama, SP", address: "Rua Nicolau Peres, 85", category: "Supermercado", latitude: -21.7112575, longitude: -46.8337921, source: "Google Maps" },
  { name: "Ideal Supermercados - Loja 01", city: "São Sebastião da Grama, SP", address: "Rua Abud Abraão Felix, 533", category: "Supermercado", latitude: -21.712629, longitude: -46.8263396, source: "Google Maps" },
  { name: "Supermercado Gramense - Loja 2", city: "São Sebastião da Grama, SP", address: "Rua Nicolau Peres", category: "Supermercado", latitude: -21.7100618, longitude: -46.8356487, source: "Google Maps" },
  { name: "Supermercados Gricki - Loja 13", city: "Vargem Grande do Sul, SP", address: "Av. Antônio Bolonha, 1155 - Centro", category: "Supermercado", latitude: -21.8322659, longitude: -46.9042193, source: "Site oficial" },
  { name: "Mercearia Vitória", city: "São Sebastião da Grama, SP", address: "Amâncio Unias da Cruz, 300", category: "Mercearia", latitude: -21.7119851, longitude: -46.8302404, source: "Google Maps" },
  { name: "Merceria 2B", city: "São Sebastião da Grama, SP", address: "Rua Gabriel Ferreira de Andrade, 855", category: "Mercearia", latitude: -21.7065783, longitude: -46.8287003, source: "Google Maps" },
  { name: "Frutaria e Mercearia Santa Rita", city: "São Sebastião da Grama, SP", address: "Rua José Elias de Paiva, 31", category: "Hortifruti e mercearia", latitude: -21.7117309, longitude: -46.8216561, source: "Google Maps" },
];

const defaultState = {
  members: [35],
  income: "",
  classProfile: "",
  foodBenefit: "",
  mealBenefit: "",
  cashBudget: "",
  quantities: {},
  hiddenOfferIds: [],
  offers: structuredClone(INITIAL_OFFERS),
  fonsecaSnapshotLoaded: true,
  solarSnapshotLoaded: true,
  pierimSnapshotLoaded: true,
  grickiSnapshotLoaded: true
};

let state = loadState();
const membersNode = document.querySelector("#members");
const shoppingNode = document.querySelector("#shopping-list");
const moneyFields = ["income", "food-benefit", "meal-benefit", "cash-budget"];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return structuredClone(defaultState);
    const loaded = {
      ...structuredClone(defaultState),
      ...saved,
      members: Array.isArray(saved.members) && saved.members.length
        ? saved.members.map(validAge)
        : [...defaultState.members],
      quantities: saved.quantities && typeof saved.quantities === "object" ? saved.quantities : {},
      hiddenOfferIds: Array.isArray(saved.hiddenOfferIds) ? saved.hiddenOfferIds.filter((id) => typeof id === "string") : [],
      offers: saved.offers && typeof saved.offers === "object" ? saved.offers : {}
    };
    if (saved.fonsecaSnapshotLoaded !== true) {
      mergeInitialOffers(loaded, INITIAL_FONSECA_OFFERS);
      loaded.fonsecaSnapshotLoaded = true;
    }
    if (saved.solarSnapshotLoaded !== true) {
      mergeInitialOffers(loaded, INITIAL_SOLAR_OFFERS);
      loaded.solarSnapshotLoaded = true;
    }
    if (saved.pierimSnapshotLoaded !== true) {
      mergeInitialOffers(loaded, INITIAL_PIERIM_OFFERS);
      loaded.pierimSnapshotLoaded = true;
    }
    if (saved.grickiSnapshotLoaded !== true) {
      mergeInitialOffers(loaded, INITIAL_GRICKI_OFFERS);
      loaded.grickiSnapshotLoaded = true;
    }
    moveKnownOffersToSpecificItems(loaded.offers);
    return loaded;
  } catch (error) {
    console.warn("Não foi possível carregar os dados locais.", error);
    return structuredClone(defaultState);
  }
}

function mergeInitialOffers(loaded, snapshots) {
  Object.entries(snapshots).forEach(([itemId, seededOffers]) => {
    const existing = Array.isArray(loaded.offers[itemId]) ? loaded.offers[itemId] : [];
    const existingIds = new Set(existing.map((offer) => offer && offer.id));
    loaded.offers[itemId] = [
      ...existing,
      ...seededOffers.filter((offer) => !existingIds.has(offer.id))
    ];
  });
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Não foi possível salvar neste navegador.", error);
    setStoreStatus("O navegador não conseguiu salvar as alterações. Verifique o espaço disponível.", true);
  }
}

function validAge(value) {
  const age = Number(value);
  return Number.isFinite(age) ? Math.min(120, Math.max(0, Math.round(age))) : 0;
}

function readMoney(value) {
  const amount = parseLocalizedNumber(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : 0;
}

function parseLocalizedNumber(value) {
  const normalized = String(value).trim().replace(/\s/g, "").replace(/\.(?=.*[,])/g, "").replace(",", ".");
  return normalized ? Number(normalized) : 0;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function formatQuantity(value) {
  return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(value);
}

function adultEquivalent() {
  return state.members.reduce((sum, age) => {
    if (age <= 11) return sum + 0.55;
    if (age <= 17) return sum + 0.8;
    if (age < 60) return sum + 1;
    return sum + 0.9;
  }, 0);
}

function quantityFor(item) {
  const defaultQuantity = item.base * adultEquivalent();
  const savedQuantity = parseLocalizedNumber(state.quantities[item.id]);
  return Number.isFinite(savedQuantity) && savedQuantity >= 0 ? savedQuantity : defaultQuantity;
}

function isExpiredOffer(offer) {
  return Boolean(offer.validUntil && offer.validUntil < localToday());
}

function isTintiFlyerOffer(offer) {
  return offer.sourceType === "tinti-flyer"
    || (typeof offer.url === "string" && offer.url.startsWith("https://www.tintisuperatacado.com.br/ofertas/"));
}

function isHistoricalOffer(offer) {
  return isTintiFlyerOffer(offer)
    || offer.sourceType === "fonseca-online"
    || offer.sourceType === "solar-flyer"
    || offer.sourceType === "pierim-online"
    || offer.sourceType === "gricki-flyer";
}

function offersFor(item) {
  const hidden = new Set(state.hiddenOfferIds || []);
  const offers = new Map();
  const localOffers = state.offers[item.id];
  if (Array.isArray(localOffers)) {
    localOffers.forEach((offer) => {
      if (offer && !hidden.has(offer.id)) offers.set(offer.id, offer);
    });
  }
  cloudOffers.forEach((offer) => {
    if (offer.itemId === item.id && !hidden.has(offer.id)) offers.set(offer.id, offer);
  });
  return [...offers.values()].filter((offer) => offer && typeof offer === "object"
    && readMoney(offer.price) > 0
    && typeof offer.store === "string"
    && typeof offer.date === "string"
    && (!isExpiredOffer(offer) || isHistoricalOffer(offer)));
}

function currentOffersFor(item) {
  return offersFor(item).filter((offer) => !isExpiredOffer(offer));
}

function priceUnitForOffer(offer, item) {
  return offer.priceUnit || item.unit;
}

function isCloudConfigured() {
  if (typeof cloudConfig.supabaseUrl !== "string" || typeof cloudConfig.supabaseAnonKey !== "string"
    || !cloudConfig.supabaseUrl || !cloudConfig.supabaseAnonKey) return false;
  try {
    return new URL(cloudConfig.supabaseUrl).protocol === "https:";
  } catch {
    return false;
  }
}

function setCloudStatus(message, isError = false) {
  const status = document.querySelector("#cloud-status");
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function updateCloudControls() {
  const configured = Boolean(cloudClient);
  const loggedIn = Boolean(cloudSession);
  document.querySelector("#cloud-email").disabled = loggedIn;
  document.querySelector("#cloud-password").disabled = loggedIn;
  document.querySelector("#cloud-login").hidden = loggedIn || !configured;
  document.querySelector("#cloud-logout").hidden = !loggedIn;
  document.querySelector("#cloud-refresh").disabled = !configured;
  document.querySelector("#cloud-sync-local").disabled = !configured || !loggedIn;
}

function cloudOfferFromRow(row) {
  return {
    id: row.id,
    itemId: row.item_id,
    price: String(row.price),
    store: row.store,
    date: row.offer_date,
    validUntil: row.valid_until || "",
    sourceType: row.source_type || "manual",
    brand: row.brand || "",
    size: row.size || "",
    priceUnit: row.price_unit,
    detail: row.detail || "",
    url: row.source_url || ""
  };
}

function cloudRowForOffer(itemId, offer) {
  const item = INITIAL_ITEMS.find((entry) => entry.id === itemId);
  return {
    id: String(offer.id),
    item_id: itemId,
    price: readMoney(offer.price),
    store: offer.store.trim(),
    offer_date: offer.date,
    valid_until: offer.validUntil || null,
    source_type: offer.sourceType || "manual",
    brand: offer.brand || null,
    size: offer.size || null,
    price_unit: offer.priceUnit || (item && item.unit) || "unidade",
    detail: offer.detail || null,
    source_url: isHttpUrl(offer.url) ? offer.url : null
  };
}

async function loadCloudOffers() {
  if (!cloudClient) throw new Error("O banco compartilhado não está configurado.");
  const pageSize = 500;
  const records = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await cloudClient
      .from("offer_records")
      .select("id,item_id,price,store,offer_date,valid_until,source_type,brand,size,price_unit,detail,source_url")
      .order("offer_date", { ascending: false })
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    records.push(...data);
    if (data.length < pageSize) break;
  }
  cloudOffers = records.map(cloudOfferFromRow);
  renderShoppingList();
  updateSummary();
  setCloudStatus(`${cloudOffers.length} oferta(s) pública(s) carregada(s) do banco compartilhado.`);
}

async function publishOfferToCloud(itemId, offer) {
  if (!cloudClient) return;
  if (!cloudSession) {
    setCloudStatus("Oferta salva neste navegador. Entre como administrador para compartilhá-la.");
    return;
  }
  try {
    const { error } = await cloudClient
      .from("offer_records")
      .upsert(cloudRowForOffer(itemId, offer), { onConflict: "id", ignoreDuplicates: true });
    if (error) {
      setCloudStatus(`A oferta ficou salva neste navegador, mas não foi publicada: ${error.message}`, true);
      return;
    }
    try {
      await loadCloudOffers();
      setCloudStatus("Oferta publicada no banco compartilhado.");
    } catch (error) {
      setCloudStatus(`Oferta publicada, mas a atualização da lista falhou: ${error.message}`, true);
    }
  } catch (error) {
    setCloudStatus(`A oferta ficou salva neste navegador, mas não foi publicada: ${error.message}`, true);
  }
}

async function publishLocalOffersToCloud() {
  if (!cloudClient || !cloudSession) {
    setCloudStatus("Entre com a conta administradora antes de publicar ofertas.", true);
    return;
  }
  if (!window.confirm("As ofertas e os links de fonte deste aparelho serão publicados para consulta pública. Dados familiares não serão enviados. Continuar?")) return;
  const hidden = new Set(state.hiddenOfferIds || []);
  const records = new Map();
  INITIAL_ITEMS.forEach((item) => {
    const localOffers = [
      ...(INITIAL_OFFERS[item.id] || []),
      ...(Array.isArray(state.offers[item.id]) ? state.offers[item.id] : [])
    ];
    localOffers.forEach((offer) => {
      if (offer && typeof offer.id === "string" && offer.id
        && typeof offer.store === "string" && offer.store.trim()
        && typeof offer.date === "string" && readMoney(offer.price) > 0
        && !hidden.has(offer.id)) {
        records.set(offer.id, cloudRowForOffer(item.id, offer));
      }
    });
  });
  if (!records.size) {
    setCloudStatus("Não há ofertas locais para publicar.");
    return;
  }
  try {
    const { error } = await cloudClient
      .from("offer_records")
      .upsert([...records.values()], { onConflict: "id", ignoreDuplicates: true });
    if (error) {
      setCloudStatus(`Não foi possível publicar as ofertas: ${error.message}`, true);
      return;
    }
    try {
      await loadCloudOffers();
      setCloudStatus(`${records.size} oferta(s) enviada(s); registros que já existiam foram mantidos.`);
    } catch (error) {
      setCloudStatus(`Ofertas enviadas, mas a atualização da lista falhou: ${error.message}`, true);
    }
  } catch (error) {
    setCloudStatus(`Não foi possível publicar as ofertas: ${error.message}`, true);
  }
}

function offersComparableToItem(item) {
  return currentOffersFor(item)
    .filter((offer) => priceUnitForOffer(offer, item) === item.unit);
}

function bestOffer(item) {
  return offersComparableToItem(item)
    .sort((a, b) => readMoney(a.price) - readMoney(b.price))[0] || null;
}

function renderMembers() {
  membersNode.replaceChildren();
  state.members.forEach((age, index) => {
    const row = document.createElement("div");
    row.className = "member-row";
    const number = document.createElement("span");
    number.className = "member-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const label = document.createElement("label");
    label.htmlFor = `member-age-${index}`;
    label.textContent = `Pessoa ${index + 1}`;
    const input = document.createElement("input");
    input.id = `member-age-${index}`;
    input.type = "number";
    input.min = "0";
    input.max = "120";
    input.step = "1";
    input.inputMode = "numeric";
    input.value = String(age);
    input.setAttribute("aria-label", `Idade da pessoa ${index + 1}`);
    input.addEventListener("change", () => {
      const ageValue = Number(input.value);
      if (!input.value.trim() || !Number.isInteger(ageValue) || ageValue < 0 || ageValue > 120) {
        input.setCustomValidity("Informe uma idade inteira entre 0 e 120 anos.");
        input.reportValidity();
        input.value = String(state.members[index]);
        return;
      }
      input.setCustomValidity("");
      state.members[index] = validAge(input.value);
      state.quantities = {};
      updateAndSave();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-member";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remover pessoa ${index + 1}`);
    remove.disabled = state.members.length === 1;
    remove.addEventListener("click", () => {
      state.members.splice(index, 1);
      state.quantities = {};
      updateAndSave();
    });
    row.append(number, label, input, remove);
    membersNode.append(row);
  });
}

function makeQuantityInput(item, quantity) {
  const input = document.createElement("input");
  input.type = "text";
  input.inputMode = "decimal";
  input.value = formatQuantity(quantity);
  input.setAttribute("aria-label", `Quantidade mensal: ${item.name}`);
  input.addEventListener("change", () => {
    const newQuantity = parseLocalizedNumber(input.value);
    if (!input.value.trim() || !Number.isFinite(newQuantity) || newQuantity < 0) {
      input.setCustomValidity("Informe uma quantidade igual ou maior que zero.");
      input.reportValidity();
      input.value = formatQuantity(quantityFor(item));
      return;
    }
    input.setCustomValidity("");
    state.quantities[item.id] = newQuantity;
    input.value = formatQuantity(state.quantities[item.id]);
    updateAndSave();
  });
  return input;
}

function renderShoppingList() {
  shoppingNode.replaceChildren();
  INITIAL_ITEMS.forEach((item) => {
    const offer = bestOffer(item);
    const currentOffers = currentOffersFor(item);
    const displayOffer = offer || currentOffers
      .slice()
      .sort((a, b) => readMoney(a.price) - readMoney(b.price))[0] || null;
    const quantity = quantityFor(item);
    const price = displayOffer ? readMoney(displayOffer.price) : 0;
    const total = price * quantity;
    const row = document.createElement("tr");
    const typeCell = document.createElement("td");
    typeCell.textContent = item.type;
    const categoryCell = document.createElement("td");
    categoryCell.textContent = item.category;
    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;
    const brandCell = document.createElement("td");
    brandCell.textContent = displayOffer?.brand || item.brand || "";
    const sizeCell = document.createElement("td");
    sizeCell.textContent = displayOffer?.size || item.size || "";
    const quantityCell = document.createElement("td");
    quantityCell.append(makeQuantityInput(item, quantity));
    const priceCell = document.createElement("td");
    priceCell.textContent = displayOffer ? formatCurrency(price) : "";
    if (displayOffer) {
      const unit = document.createElement("small");
      unit.textContent = `por ${priceUnitForOffer(displayOffer, item)}`;
      priceCell.append(unit);
    }
    const storeCell = document.createElement("td");
    storeCell.textContent = displayOffer
      ? `${displayOffer.store} · ${formatDate(displayOffer.date)}`
      : offersFor(item).some(isExpiredOffer)
        ? "Sem preço vigente"
        : "";
    const totalCell = document.createElement("td");
    totalCell.className = "row-total";
    totalCell.textContent = offer ? formatCurrency(total) : "";
    const observationCell = document.createElement("td");
    if (offer) {
      observationCell.textContent = item.reference === "complemento"
        ? `Complemento à cesta DIEESE SP. ${displayOffer.detail || ""}`.trim()
        : displayOffer.detail || "";
    } else if (displayOffer) {
      observationCell.textContent = `Preço encontrado por ${priceUnitForOffer(displayOffer, item)}; a referência mensal está em ${item.unit}. Total não calculado.`;
    } else if (offersFor(item).some(isExpiredOffer)) {
      observationCell.textContent = "Não encontrado com preço vigente; há cotação histórica.";
    } else {
      observationCell.textContent = item.reference === "complemento"
        ? "Não encontrado; complemento à cesta de referência."
        : "Não encontrado";
    }
    const actionCell = document.createElement("td");
    const addOffer = document.createElement("button");
    addOffer.type = "button";
    addOffer.className = "button button-outline";
    addOffer.textContent = "Registrar";
    addOffer.setAttribute("aria-label", `Registrar oferta de ${item.name}`);
    addOffer.addEventListener("click", () => openOfferDialog(item.id));
    const searchOffer = document.createElement("a");
    searchOffer.className = "table-search-link";
    searchOffer.href = productSearchUrl(item.name);
    searchOffer.target = "_blank";
    searchOffer.rel = "noopener noreferrer";
    searchOffer.textContent = "Pesquisar";
    searchOffer.setAttribute("aria-label", `Pesquisar ofertas de ${item.name}`);
    actionCell.append(searchOffer, addOffer);
    row.append(
      typeCell,
      categoryCell,
      nameCell,
      brandCell,
      sizeCell,
      quantityCell,
      priceCell,
      storeCell,
      totalCell,
      observationCell,
      actionCell
    );
    shoppingNode.append(row);
  });
  renderOfferComparisons();
  renderPriceMatrix();
}

function priceMatrixColumns() {
  const knownStores = MAP_REFERENCES.map((place) => ({
    label: place.name,
    detail: place.city,
    aliases: [place.name, `${place.name} ${place.city}`]
  }));
  const columns = [
    { label: TINTI_STORE_NAME, detail: "São José do Rio Pardo, SP", aliases: [TINTI_STORE_NAME] },
    { label: SOLAR_STORE_NAME, detail: "São José do Rio Pardo, SP", aliases: [SOLAR_STORE_NAME] },
    { label: PIERIM_STORE_NAME, detail: "São José do Rio Pardo, SP", aliases: [PIERIM_STORE_NAME] },
    ...knownStores
  ];
  const existing = new Set(columns.flatMap((column) => column.aliases)
    .map((alias) => alias.toLocaleLowerCase("pt-BR")));
  INITIAL_ITEMS.forEach((item) => {
    offersFor(item).forEach((offer) => {
      const key = offer.store.toLocaleLowerCase("pt-BR");
      const alreadyListed = [...existing].some((alias) => key === alias || key.startsWith(`${alias} ·`));
      if (!alreadyListed) {
        columns.push({ label: offer.store, detail: "", aliases: [offer.store] });
        existing.add(key);
      }
    });
  });
  return columns;
}

function quoteForStore(item, column) {
  const aliases = column.aliases.map((value) => value.toLocaleLowerCase("pt-BR"));
  const storeOffers = offersFor(item)
    .filter((offer) => {
      const store = offer.store.toLocaleLowerCase("pt-BR").trim();
      return aliases.some((alias) => store === alias || store.startsWith(`${alias} ·`));
    });
  const comparableOffers = storeOffers
    .filter((offer) => priceUnitForOffer(offer, item) === item.unit);
  return (comparableOffers.length ? comparableOffers : storeOffers)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date) || readMoney(a.price) - readMoney(b.price))[0] || null;
}

function renderPriceMatrix() {
  const head = document.querySelector("#price-matrix-head");
  const body = document.querySelector("#price-matrix-body");
  if (!head || !body) return;
  const columns = priceMatrixColumns();
  const headerRow = document.createElement("tr");
  ["Item", "Sugestão / mês"].forEach((label) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = label;
    headerRow.append(cell);
  });
  columns.forEach((column) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = column.label;
    if (column.detail) {
      const detail = document.createElement("small");
      detail.textContent = column.detail;
      cell.append(detail);
    }
    headerRow.append(cell);
  });
  head.replaceChildren(headerRow);
  body.replaceChildren();

  INITIAL_ITEMS.forEach((item) => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;
    const quantityCell = document.createElement("td");
    quantityCell.textContent = `${formatQuantity(quantityFor(item))} ${item.unit}`;
    row.append(nameCell, quantityCell);
    columns.forEach((column) => {
      const cell = document.createElement("td");
      const offer = quoteForStore(item, column);
      if (offer) {
        const price = document.createElement("span");
        price.textContent = `${formatCurrency(readMoney(offer.price))} / ${priceUnitForOffer(offer, item)}`;
        if (isExpiredOffer(offer)) price.className = "expired-price";
        cell.append(price);
        const quoteDate = document.createElement("small");
        quoteDate.textContent = isExpiredOffer(offer)
          && ["fonseca-online", "pierim-online"].includes(offer.sourceType)
          ? `Preço online de ${formatDate(offer.date)} · válido até ${formatDate(offer.validUntil)}`
          : isExpiredOffer(offer)
            ? `Encarte vencido em ${formatDate(offer.validUntil)}`
          : offer.validUntil
            ? `Válido até ${formatDate(offer.validUntil)}`
            : `${formatDate(offer.date)} · validade não identificada`;
        if (isExpiredOffer(offer)) quoteDate.className = "expired-quote-date";
        cell.append(quoteDate);
        if (offer.detail) {
          const detail = document.createElement("small");
          detail.textContent = offer.detail;
          cell.append(detail);
        }
        if (isHttpUrl(offer.url)) {
          const source = document.createElement("a");
          source.href = offer.url;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          source.textContent = "Fonte ↗";
          cell.append(source);
        }
      }
      row.append(cell);
    });
    body.append(row);
  });
}

function formatDate(date) {
  if (!date) return "data não informada";
  const parsedDate = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsedDate.getTime()) ? date : parsedDate.toLocaleDateString("pt-BR");
}

function renderOfferComparisons() {
  const container = document.querySelector("#offer-comparison");
  container.replaceChildren();
  const hasOffers = INITIAL_ITEMS.some((item) => offersFor(item).length > 0);
  if (!hasOffers) {
    const empty = document.createElement("p");
    empty.className = "offer-empty";
    empty.textContent = "As ofertas que você registrar aparecerão aqui, organizadas por produto e com a menor cotação em destaque.";
    container.append(empty);
    return;
  }
  INITIAL_ITEMS.forEach((item) => {
    const offers = offersFor(item).slice().sort((a, b) => readMoney(a.price) - readMoney(b.price));
    if (!offers.length) return;
    const lowestCurrentByUnit = new Map();
    currentOffersFor(item).forEach((offer) => {
      const unit = priceUnitForOffer(offer, item);
      const lowest = lowestCurrentByUnit.get(unit);
      if (!lowest || readMoney(offer.price) < readMoney(lowest.price)) {
        lowestCurrentByUnit.set(unit, offer);
      }
    });
    const card = document.createElement("section");
    card.className = "offer-item";
    const heading = document.createElement("div");
    heading.className = "offer-item-heading";
    const itemName = document.createElement("strong");
    itemName.textContent = item.name;
    const count = document.createElement("span");
    count.textContent = `${offers.length} ${offers.length === 1 ? "cotação" : "cotações"} · unidade: ${item.unit}`;
    heading.append(itemName, count);
    card.append(heading);
    offers.forEach((offer) => {
      const entry = document.createElement("div");
      entry.className = "offer-entry";
      const main = document.createElement("div");
      main.className = "offer-entry-main";
      const price = document.createElement("strong");
      price.textContent = `${formatCurrency(readMoney(offer.price))} / ${priceUnitForOffer(offer, item)}`;
      const store = document.createElement("span");
      store.textContent = offer.store;
      const date = document.createElement("small");
      date.textContent = formatDate(offer.date);
      main.append(price, store, date);
      if (offer.detail) {
        const detail = document.createElement("small");
        detail.textContent = offer.detail;
        main.append(detail);
      }
      if (isExpiredOffer(offer)) {
        entry.classList.add("offer-entry-expired");
        const expired = document.createElement("span");
        expired.className = "expired-offer-tag";
        expired.textContent = ["fonseca-online", "pierim-online"].includes(offer.sourceType)
          ? `Preço online de ${formatDate(offer.date)} · validade encerrada · histórico`
          : `Encarte vencido em ${formatDate(offer.validUntil)} · histórico`;
        main.append(expired);
      }
      const lowestCurrentOffer = lowestCurrentByUnit.get(priceUnitForOffer(offer, item));
      if (lowestCurrentOffer && offer.id === lowestCurrentOffer.id) {
        const lowest = document.createElement("span");
        lowest.className = "lowest-tag";
        lowest.textContent = "Menor vigente";
        main.append(lowest);
      }
      entry.append(main);
      if (isHttpUrl(offer.url)) {
        const source = document.createElement("a");
        source.href = offer.url;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = "Abrir fonte ↗";
        entry.append(source);
      }
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "offer-delete";
      remove.textContent = "Ocultar";
      remove.setAttribute("aria-label", `Ocultar cotação de ${item.name} em ${offer.store} neste navegador`);
      remove.addEventListener("click", () => {
        state.hiddenOfferIds = [...new Set([...(state.hiddenOfferIds || []), offer.id])];
        state.offers[item.id] = (state.offers[item.id] || []).filter((entryOffer) => entryOffer.id !== offer.id);
        updateAndSave();
        if (cloudOffers.some((cloudOffer) => cloudOffer.id === offer.id)) {
          setCloudStatus("Oferta ocultada somente neste navegador; o registro público permanece no banco.");
        }
      });
      entry.append(remove);
      card.append(entry);
    });
    container.append(card);
  });
}

function updateSummary() {
  const cash = readMoney(document.querySelector("#cash-budget").value);
  const foodBenefit = readMoney(document.querySelector("#food-benefit").value);
  const mealBenefit = readMoney(document.querySelector("#meal-benefit").value);
  const income = readMoney(document.querySelector("#income").value);
  const available = cash + foodBenefit;
  let total = 0;
  let pricedItems = 0;
  INITIAL_ITEMS.forEach((item) => {
    const offer = bestOffer(item);
    if (offer) {
      total += readMoney(offer.price) * quantityFor(item);
      pricedItems += 1;
    }
  });
  document.querySelector("#adult-equivalent").textContent = formatQuantity(adultEquivalent());
  document.querySelector("#available-budget").textContent = formatCurrency(available);
  document.querySelector("#meal-budget").textContent = formatCurrency(mealBenefit);
  document.querySelector("#known-total").textContent = formatCurrency(total);
  document.querySelector("#known-caption").textContent = pricedItems
    ? `${pricedItems} de ${INITIAL_ITEMS.length} itens com preço informado`
    : "Nenhum preço informado ainda";
  document.querySelector("#budget-share").textContent = income > 0
    ? `${((available / income) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`
    : "—";
  const callout = document.querySelector("#budget-callout");
  callout.classList.toggle("over-budget", pricedItems > 0 && total > available && available > 0);
  if (!pricedItems) {
    callout.textContent = "Adicione preços observados, loja e data na lista para comparar o custo estimado com sua verba.";
  } else if (available === 0) {
    callout.textContent = `Total parcial dos itens com preço registrado: ${formatCurrency(total)}. Informe a verba disponível para comparar.`;
  } else if (total > available) {
    callout.textContent = `Atenção: os itens cotados somam ${formatCurrency(total)}, acima da verba de mercado em ${formatCurrency(total - available)}. Este total é parcial; há ${INITIAL_ITEMS.length - pricedItems} itens sem preço.`;
  } else {
    callout.textContent = `Os itens com preço registrado somam ${formatCurrency(total)}. Restam ${formatCurrency(available - total)} da verba informada. Este total é parcial e não inclui itens sem cotação.`;
  }
  const mealNote = mealBenefit > 0
    ? ` O vale-refeição informado (${formatCurrency(mealBenefit)}) foi mantido separado.`
    : "";
  if (pricedItems) callout.textContent += mealNote;
}

function updateAndSave() {
  renderMembers();
  renderShoppingList();
  updateSummary();
  saveState();
}

function initializeFields() {
  document.querySelector("#income").value = state.income;
  document.querySelector("#class-profile").value = state.classProfile;
  document.querySelector("#food-benefit").value = state.foodBenefit;
  document.querySelector("#meal-benefit").value = state.mealBenefit;
  document.querySelector("#cash-budget").value = state.cashBudget;
  moneyFields.forEach((id) => {
    document.querySelector(`#${id}`).addEventListener("change", (event) => {
      const rawValue = event.target.value.trim();
      const amount = parseLocalizedNumber(rawValue);
      if (rawValue && (!Number.isFinite(amount) || amount < 0)) {
        event.target.setCustomValidity("Digite um valor igual ou maior que zero, usando vírgula nos centavos.");
        event.target.reportValidity();
        event.target.setAttribute("aria-invalid", "true");
        return;
      }
      event.target.setCustomValidity("");
      event.target.removeAttribute("aria-invalid");
      const stateKey = id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      state[stateKey] = event.target.value;
      updateAndSave();
    });
  });
  document.querySelector("#class-profile").addEventListener("change", (event) => {
    state.classProfile = event.target.value;
    document.querySelector("#class-note").textContent = event.target.value
      ? `Classe ${event.target.value} autodeclarada. A renda entra apenas na comparação da verba; a classe não altera as quantidades automaticamente.`
      : "A classe não é deduzida da renda. A renda entra apenas na comparação da verba; a classe autodeclarada não altera as quantidades automaticamente.";
    saveState();
  });
  if (state.classProfile) {
    document.querySelector("#class-note").textContent = `Classe ${state.classProfile} autodeclarada. A renda entra apenas na comparação da verba; a classe não altera as quantidades automaticamente.`;
  }
}

document.querySelector("#add-member").addEventListener("click", () => {
  state.members.push(30);
  state.quantities = {};
  updateAndSave();
});

document.querySelector("#reset-quantities").addEventListener("click", () => {
  state.quantities = {};
  updateAndSave();
});

const clearDialog = document.querySelector("#confirm-clear");
document.querySelector("#clear-data").addEventListener("click", () => clearDialog.showModal());
document.querySelector("#confirm-clear-button").addEventListener("click", () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Não foi possível apagar os dados locais.", error);
    setStoreStatus("O navegador não permitiu apagar os dados salvos. Tente novamente nas configurações do navegador.", true);
    return;
  }
  state = structuredClone(defaultState);
  moneyFields.forEach((id) => { document.querySelector(`#${id}`).value = ""; });
  document.querySelector("#class-profile").value = "";
  document.querySelector("#class-note").textContent = "A classe não é deduzida da renda. A renda entra apenas na comparação da verba; a classe autodeclarada não altera as quantidades automaticamente.";
  document.querySelector("#latitude").value = "";
  document.querySelector("#longitude").value = "";
  document.querySelector("#store-results").replaceChildren();
  setStoreStatus("Seus dados locais foram apagados. A localização não estava salva.");
  renderMembers();
  renderShoppingList();
  updateSummary();
});

const offerDialog = document.querySelector("#offer-dialog");
const offerForm = document.querySelector("#offer-form");
const offerProduct = document.querySelector("#offer-product");
const offerDate = document.querySelector("#offer-date");

function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

let tintiFlyers = [];

function setTintiStatus(message, isError = false) {
  const status = document.querySelector("#tinti-status");
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TESSERACT_SCRIPT_URL;
    script.onload = () => window.Tesseract
      ? resolve(window.Tesseract)
      : reject(new Error("A biblioteca de OCR foi carregada, mas não ficou disponível."));
    script.onerror = () => {
      script.remove();
      reject(new Error("Não foi possível baixar a biblioteca de OCR gratuita."));
    };
    document.head.append(script);
  });
}

function normalizeText(value) {
  return String(value).toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseFlyerValidity(text, publishedAt) {
  const lines = String(text).split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const relevantText = lines.filter((line) => /valid|oferta/i.test(normalizeText(line))).join(" ");
  const normalized = normalizeText(relevantText);
  const normalizedAll = normalizeText(text);
  const months = {
    janeiro: 1, fevereiro: 2, marco: 3, abril: 4, maio: 5, junho: 6,
    julho: 7, agosto: 8, setembro: 9, outubro: 10, novembro: 11, dezembro: 12
  };
  const datePattern = /((?:\d{1,2}\s*(?:,|e|a|ate|-)\s*)*\d{1,2})\s+de\s+(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?:\s+de\s+(\d{4}))?/i;
  const dateMatch = normalized.match(datePattern);
  if (dateMatch) {
    const dayNumbers = dateMatch[1].match(/\d{1,2}/g).map(Number);
    const month = months[dateMatch[2]];
    const publishedParts = publishedAt.split("-").map(Number);
    let year = Number(dateMatch[3]) || publishedParts[0];
    if (!dateMatch[3] && month < publishedParts[1] - 6) year += 1;
    const lastDay = dayNumbers[dayNumbers.length - 1];
    const validUntil = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
    return { validUntil, validity: `Validade identificada no encarte: até ${formatDate(validUntil)}.` };
  }

  const weekdays = [
    ["domingo", 0], ["segunda", 1], ["terca", 2], ["quarta", 3],
    ["quinta", 4], ["sexta", 5], ["sabado", 6]
  ];
  const foundWeekdays = weekdays.filter(([name]) => new RegExp(`\\b${name}\\b`).test(normalizedAll));
  if (normalized && foundWeekdays.length >= 2) {
    const date = new Date(`${publishedAt}T12:00:00`);
    const dates = foundWeekdays.map(([, weekday]) => {
      const offset = (weekday - date.getDay() + 7) % 7;
      const result = new Date(date);
      result.setDate(result.getDate() + offset);
      return result;
    }).sort((a, b) => a - b);
    const last = dates[dates.length - 1];
    const validUntil = `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, "0")}-${String(last.getDate()).padStart(2, "0")}`;
    return { validUntil, validity: `Validade estimada pelos dias da semana no encarte: até ${formatDate(validUntil)}; confira a imagem.` };
  }
  return { validUntil: "", validity: "Validade não identificada pelo OCR; confira no encarte." };
}

function parseOcrPrice(value) {
  const normalized = String(value).replace(/[^\d,.]/g, "");
  if (!/^(?:\d{1,3}(?:\.\d{3})+|\d+)[,.]\d{2}$/.test(normalized)) return 0;
  const price = parseLocalizedNumber(normalized);
  return Number.isFinite(price) && price > 0 && price < 10000 ? price : 0;
}

function suggestItemId(productName) {
  const product = normalizeText(productName);
  const hints = {
    rice: ["arroz"],
    beans: ["feijao"],
    pasta: ["macarrao", "massa"],
    chicken: ["frango"],
    eggs: ["ovo"],
    milk: ["leite"],
    vegetables: ["tomate", "batata", "cebola", "alface", "cenoura", "abobrinha", "alho", "repolho", "chuchu"],
    fruit: ["banana", "maca", "laranja", "uva", "pera", "mamao", "melancia", "manga", "limao"],
    oil: ["oleo"],
    soap: ["sabonete"],
    toothpaste: ["creme dental", "pasta dental"],
    detergent: ["detergente"]
  };
  const matches = Object.entries(hints)
    .filter(([, terms]) => terms.some((term) => product.includes(term)));
  return matches.length === 1 ? matches[0][0] : "";
}

function extractCandidateSize(productName) {
  const match = String(productName).match(/\b\d+(?:[,.]\d+)?\s?(?:kg|g|ml|l|unidades|unid(?:ades)?|un|dúzia|dz)\b/i);
  return match ? match[0].replace(/\s+/g, " ").trim() : "";
}

function extractPriceCandidates(words) {
  const validWords = Array.isArray(words) ? words.filter((word) => word && word.text && word.bbox) : [];
  const priceWords = validWords.filter((word) => parseOcrPrice(word.text) > 0
    && Number.isFinite(word.confidence) && word.confidence >= 30);
  const candidates = [];
  priceWords.forEach((priceWord) => {
    const centerX = (priceWord.bbox.x0 + priceWord.bbox.x1) / 2;
    const centerY = (priceWord.bbox.y0 + priceWord.bbox.y1) / 2;
    const labelWords = validWords
      .filter((word) => {
        if (word === priceWord || parseOcrPrice(word.text) > 0 || !/[a-zá-ú]/i.test(word.text)) return false;
        const wordY = (word.bbox.y0 + word.bbox.y1) / 2;
        return wordY >= centerY + 15 && wordY <= centerY + 105 && word.confidence >= 20;
      });
    const rows = [];
    labelWords.sort((a, b) => a.bbox.y0 - b.bbox.y0).forEach((word) => {
      const wordY = (word.bbox.y0 + word.bbox.y1) / 2;
      let row = rows.find((candidate) => Math.abs(candidate.centerY - wordY) < 18);
      if (!row) {
        row = { centerY: wordY, words: [] };
        rows.push(row);
      }
      row.words.push(word);
      row.centerY = row.words.reduce((sum, entry) => sum + (entry.bbox.y0 + entry.bbox.y1) / 2, 0) / row.words.length;
    });
    const productRow = rows.sort((a, b) => {
      const score = (row) => row.words.reduce((sum, word) => sum + (word.text.match(/[a-zá-ú]/gi) || []).length, 0);
      return score(b) - score(a);
    })[0];
    const rowWords = productRow ? productRow.words.slice().sort((a, b) => a.bbox.x0 - b.bbox.x0) : [];
    const clusters = [];
    rowWords.forEach((word) => {
      const cluster = clusters[clusters.length - 1];
      if (!cluster || word.bbox.x0 - cluster.right > 45) {
        clusters.push({ words: [word], right: word.bbox.x1 });
      } else {
        cluster.words.push(word);
        cluster.right = Math.max(cluster.right, word.bbox.x1);
      }
    });
    const productCluster = clusters
      .map((cluster) => ({
        ...cluster,
        centerX: (cluster.words[0].bbox.x0 + cluster.right) / 2,
        text: cluster.words.map((word) => word.text).join(" ").trim()
      }))
      .sort((a, b) => Math.abs(a.centerX - centerX) - Math.abs(b.centerX - centerX))[0];
    const product = productCluster ? productCluster.text : "";
    const confidence = Number.isFinite(priceWord.confidence) ? Math.round(priceWord.confidence) : 0;
    candidates.push({
      product,
      brand: "",
      size: extractCandidateSize(product),
      price: parseOcrPrice(priceWord.text),
      confidence,
      suggestedItemId: confidence >= 75 ? suggestItemId(product) : ""
    });
  });
  const seen = new Set();
  return candidates.filter((candidate) => {
    const key = `${candidate.price}:${normalizeText(candidate.product)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 40);
}

function renderTintiResults() {
  const flyersNode = document.querySelector("#tinti-flyers");
  const candidatesNode = document.querySelector("#tinti-candidates");
  flyersNode.replaceChildren();
  candidatesNode.replaceChildren();
  const candidates = [];

  tintiFlyers.forEach((flyer) => {
    const card = document.createElement("details");
    card.className = "tinti-flyer";
    const summary = document.createElement("summary");
    summary.textContent = `Encarte de ${formatDate(flyer.publishedAt)}${flyer.expired ? " · expirado" : ""}${flyer.error ? " · falha na leitura" : ""}`;
    const image = document.createElement("img");
    image.src = flyer.imageUrl;
    image.alt = `Encarte oficial do Tinti publicado em ${formatDate(flyer.publishedAt)}`;
    image.loading = "lazy";
    const validity = document.createElement("p");
    validity.textContent = flyer.error || flyer.validity;
    if (flyer.expired) validity.textContent += " Os preços podem ser adicionados como histórico, mas não entram no orçamento vigente.";
    const source = document.createElement("a");
    source.href = flyer.sourceUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "Abrir encarte original ↗";
    card.append(summary, image, validity, source);
    flyersNode.append(card);
    flyer.candidates.forEach((candidate) => candidates.push({ flyer, candidate }));
  });

  if (!tintiFlyers.length) return;
  if (!candidates.length) {
    const empty = document.createElement("p");
    empty.className = "offer-empty";
    const hasExpiredPrices = tintiFlyers.some((flyer) => flyer.expired && flyer.candidates.length);
    empty.textContent = hasExpiredPrices
      ? "Nenhum preço foi identificado nos encartes listados."
      : tintiFlyers.some((flyer) => flyer.error)
        ? "Um ou mais encartes não puderam ser lidos. Tente atualizar novamente; nenhum preço foi preenchido para os arquivos com falha."
        : "O OCR não identificou valores em formato legível nesses encartes. Confira as imagens originais; nenhum preço foi preenchido.";
    candidatesNode.append(empty);
    return;
  }

  const tableWrap = document.createElement("div");
  tableWrap.className = "table-wrap tinti-results-table-wrap";
  const table = document.createElement("table");
  table.className = "tinti-extraction-table";
  const head = document.createElement("thead");
  const headerRow = document.createElement("tr");
  ["Item / descrição", "Marca", "Tamanho", "Valor", "Data do arquivo", "Validade", "Confiança OCR", "Fonte e ação"]
    .forEach((label) => {
      const cell = document.createElement("th");
      cell.textContent = label;
      headerRow.append(cell);
    });
  head.append(headerRow);
  const body = document.createElement("tbody");

  candidates.forEach(({ flyer, candidate }) => {
    const row = document.createElement("tr");
    if (flyer.expired) row.className = "tinti-expired-candidate";
    const values = [
      candidate.product || "",
      candidate.brand || "",
      candidate.size || "",
      formatCurrency(candidate.price),
      formatDate(flyer.publishedAt),
      flyer.validUntil ? formatDate(flyer.validUntil) : "",
      `${candidate.confidence}%${candidate.confidence < 70 ? " · baixa" : ""}`
    ];
    values.forEach((value, index) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      if (index === 3) cell.className = "tinti-candidate-price";
      if (index === 6) cell.className = "tinti-candidate-confidence";
      row.append(cell);
    });
    const sourceCell = document.createElement("td");
    const source = document.createElement("a");
    source.href = flyer.sourceUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "Abrir encarte ↗";
    const select = document.createElement("select");
    select.setAttribute("aria-label", `Produto da família para o candidato ${formatCurrency(candidate.price)}`);
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Associar ao item da lista…";
    select.append(placeholder);
    INITIAL_ITEMS.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.name} (${item.unit})`;
      select.append(option);
    });
    select.value = candidate.suggestedItemId;
    const add = document.createElement("button");
    add.type = "button";
    add.className = "button button-outline tinti-add-candidate";
    add.textContent = flyer.expired ? "Adicionar ao histórico" : "Conferir e comparar";
    add.addEventListener("click", () => confirmTintiCandidate(flyer, candidate, select.value, add));
    const actions = document.createElement("div");
    actions.className = "tinti-candidate-actions";
    actions.append(source, select, add);
    sourceCell.replaceChildren(actions);
    row.append(sourceCell);
    body.append(row);
  });
  table.append(head, body);
  tableWrap.append(table);
  candidatesNode.append(tableWrap);
}

function summarizeTintiFlyers(flyers) {
  const expired = flyers.filter((flyer) => flyer.expired).length;
  const unknownValidity = flyers.filter((flyer) => !flyer.error && !flyer.validUntil).length;
  const candidates = flyers.reduce((sum, flyer) => sum + flyer.candidates.length, 0);
  return { candidates, expired, unknownValidity };
}

function loadTintiOcrCache(offers) {
  const signature = offers.map((offer) => offer.filename).join("\n");
  try {
    const saved = JSON.parse(localStorage.getItem(TINTI_OCR_CACHE_KEY));
    if (saved && saved.signature === signature && Array.isArray(saved.flyers)) {
      return saved.flyers.map((flyer) => ({
        ...flyer,
        candidates: flyer.candidates.map((candidate) => ({
          ...candidate,
          brand: candidate.brand || "",
          size: candidate.size || extractCandidateSize(candidate.product)
        })),
        expired: Boolean(flyer.validUntil && flyer.validUntil < localToday())
      }));
    }
  } catch (error) {
    console.warn("Não foi possível ler o cache local do OCR do Tinti.", error);
  }
  return null;
}

function saveTintiOcrCache(offers, flyers) {
  const signature = offers.map((offer) => offer.filename).join("\n");
  try {
    localStorage.setItem(TINTI_OCR_CACHE_KEY, JSON.stringify({ signature, flyers }));
  } catch (error) {
    console.warn("Não foi possível guardar o cache local do OCR do Tinti.", error);
  }
}

function confirmTintiCandidate(flyer, candidate, itemId, button) {
  const item = INITIAL_ITEMS.find((entry) => entry.id === itemId);
  if (!item) {
    setTintiStatus("Associe o valor reconhecido a um item da lista antes de continuar.", true);
    return;
  }
  const message = [
    `OCR detectou “${candidate.product || "produto não identificado"}” por ${formatCurrency(candidate.price)}.`,
    `Você associou esse candidato a ${item.name} (${item.unit}).`,
    flyer.validity,
    flyer.expired
      ? "Este encarte está vencido. A cotação será guardada como histórico e não será usada no orçamento de compras vigente."
      : "Confira a imagem original: produto, tamanho/embalagem, preço por unidade e validade precisam corresponder.",
    flyer.expired ? "Adicionar esta cotação histórica?" : "Adicionar a cotação ao comparativo?"
  ].join("\n\n");
  if (!window.confirm(message)) return;

  const existingOffers = offersFor(item);
  if (existingOffers.some((offer) => offer.url === flyer.sourceUrl && readMoney(offer.price) === candidate.price)) {
    setTintiStatus("Esse candidato já foi adicionado à comparação.", false);
    button.disabled = true;
    button.textContent = "Já adicionado";
    return;
  }
  const offer = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    price: String(candidate.price),
    store: TINTI_STORE_NAME,
    date: flyer.publishedAt,
    validUntil: flyer.validUntil,
    sourceType: "tinti-flyer",
    brand: candidate.brand || "",
    size: candidate.size || "",
    priceUnit: item.unit,
    url: flyer.sourceUrl
  };
  state.offers[item.id] = [...(state.offers[item.id] || []), offer];
  updateAndSave();
  void publishOfferToCloud(item.id, offer).catch((error) => {
    setCloudStatus(`A oferta foi salva neste navegador, mas não foi publicada: ${error.message}`, true);
  });
  button.disabled = true;
  button.textContent = "Adicionado";
  setTintiStatus(flyer.expired
    ? `Cotação de ${item.name} adicionada ao histórico do Tinti.`
    : `Cotação de ${item.name} adicionada com referência ao encarte oficial.`, false);
}

async function searchTintiPrices() {
  const button = document.querySelector("#search-tinti-prices");
  button.disabled = true;
  tintiFlyers = [];
  renderTintiResults();
  setTintiStatus("Consultando os encartes oficiais do Tinti…");
  let worker;
  try {
    const response = await fetch("/api/tinti/offers", { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `A consulta respondeu com código ${response.status}.`);
    if (!Array.isArray(payload.offers)) throw new Error("A lista de encartes veio em formato inesperado.");
    if (!payload.offers.length) {
      setTintiStatus("O site oficial não listou encartes disponíveis no momento. Consulte as ofertas oficiais para verificar novas publicações.");
      return;
    }
    const cached = loadTintiOcrCache(payload.offers);
    if (cached) {
      tintiFlyers = cached;
      renderTintiResults();
      const summary = summarizeTintiFlyers(cached);
      setTintiStatus(`${cached.length} encarte(s) consultado(s); ${summary.candidates} candidato(s) de preço para revisão, ${summary.expired} encarte(s) vencido(s) marcado(s) como histórico, ${summary.unknownValidity} sem validade lida. OCR reutilizado do cache local; confira a fonte antes de confirmar.`);
      return;
    }

    setTintiStatus(`Encontrados ${payload.offers.length} encarte(s) no site oficial. Baixando o OCR gratuito em português para verificar a validade…`);
    const tesseract = await loadTesseract();
    let currentFlyer = 0;
    worker = await tesseract.createWorker("por", 1, {
      workerPath: TESSERACT_WORKER_URL,
      corePath: TESSERACT_CORE_URL,
      langPath: PORTUGUESE_DATA_URL,
      logger: (progress) => {
        if (progress.status === "recognizing text") {
          setTintiStatus(`Lendo encarte ${currentFlyer} de ${payload.offers.length}: ${Math.round(progress.progress * 100)}%`);
        }
      }
    });
    const processed = [];
    for (const offer of payload.offers) {
      currentFlyer += 1;
      setTintiStatus(`Lendo encarte ${currentFlyer} de ${payload.offers.length}…`);
      try {
        const imageResponse = await fetch(offer.imageUrl, { cache: "no-store" });
        if (!imageResponse.ok) {
          const errorPayload = await imageResponse.json().catch(() => ({}));
          throw new Error(errorPayload.error || `O encarte respondeu com código ${imageResponse.status}.`);
        }
        const result = await worker.recognize(await imageResponse.blob());
        const validity = parseFlyerValidity(result.data.text, offer.publishedAt);
        processed.push({
          ...offer,
          ...validity,
          expired: Boolean(validity.validUntil && validity.validUntil < localToday()),
          candidates: extractPriceCandidates(result.data.words)
        });
      } catch (error) {
        console.error(`Não foi possível ler o encarte ${offer.filename}.`, error);
        processed.push({
          ...offer,
          validity: `Falha ao carregar ou ler este encarte: ${error.message || "erro desconhecido"}.`,
          validUntil: "",
          expired: false,
          error: "Encarte indisponível para leitura automática.",
          candidates: []
        });
      }
    }
    tintiFlyers = processed;
    saveTintiOcrCache(payload.offers, processed);
    renderTintiResults();
    const summary = summarizeTintiFlyers(processed);
    const failed = processed.filter((flyer) => flyer.error).length;
    setTintiStatus(`${processed.length} encarte(s) consultado(s); ${summary.candidates} candidato(s) de preço para revisão, ${summary.expired} encarte(s) vencido(s) marcado(s) como histórico, ${summary.unknownValidity} sem validade lida, ${failed} falha(s) de leitura. Revise imagem, produto, unidade e validade antes de confirmar.`);
  } catch (error) {
    console.error("Falha ao buscar e ler os encartes do Tinti.", error);
    const message = error instanceof TypeError && location.protocol === "file:"
      ? "Abra a aplicação pelo serviço local: execute py -3 local_server.py na pasta Compras."
      : `Não foi possível consultar os preços do Tinti: ${error.message || "erro de rede"}.`;
    setTintiStatus(message, true);
  } finally {
    if (worker) await worker.terminate();
    button.disabled = false;
  }
}

document.querySelector("#search-tinti-prices").addEventListener("click", searchTintiPrices);

function openOfferDialog(itemId, store = "", url = "") {
  offerProduct.replaceChildren();
  if (!itemId) {
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Selecione um produto";
    placeholder.selected = true;
    offerProduct.append(placeholder);
  }
  INITIAL_ITEMS.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.name} (${item.unit})`;
    offerProduct.append(option);
  });
  offerProduct.value = itemId || "";
  offerDate.value = localToday();
  document.querySelector("#offer-brand").value = "";
  document.querySelector("#offer-size").value = "";
  document.querySelector("#offer-price").value = "";
  document.querySelector("#offer-store").value = store;
  document.querySelector("#offer-url").value = url;
  document.querySelector("#offer-error").textContent = "";
  offerDialog.showModal();
  (itemId ? document.querySelector("#offer-price") : offerProduct).focus();
}

document.querySelector("#cancel-offer").addEventListener("click", () => offerDialog.close());
offerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const price = parseLocalizedNumber(document.querySelector("#offer-price").value);
  const brand = document.querySelector("#offer-brand").value.trim();
  const size = document.querySelector("#offer-size").value.trim();
  const store = document.querySelector("#offer-store").value.trim();
  const date = offerDate.value;
  const rawUrl = document.querySelector("#offer-url").value.trim();
  const error = document.querySelector("#offer-error");
  if (!offerProduct.value || !Number.isFinite(price) || price <= 0 || !store || !date) {
    error.textContent = "Selecione um produto e informe um preço maior que zero, a loja ou origem e a data.";
    return;
  }
  if (date > localToday()) {
    error.textContent = "A data da cotação não pode estar no futuro.";
    return;
  }
  let url = "";
  if (rawUrl) {
    try {
      const parsedUrl = new URL(rawUrl);
      if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
        throw new Error("URL não segura");
      }
      url = parsedUrl.href;
    } catch {
      error.textContent = "Informe um link válido começando com http:// ou https://.";
      return;
    }
  }
  const itemId = offerProduct.value;
  const item = INITIAL_ITEMS.find((entry) => entry.id === itemId);
  if (!item) {
    error.textContent = "Selecione um item válido da lista.";
    return;
  }
  const offers = offersFor({ id: itemId });
  const offer = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    price: String(price),
    store,
    date,
    sourceType: "manual",
    brand,
    size,
    priceUnit: item.unit,
    url
  };
  state.offers[itemId] = [...(state.offers[itemId] || []), offer];
  offerDialog.close();
  updateAndSave();
  void publishOfferToCloud(itemId, offer).catch((publishError) => {
    setCloudStatus(`A oferta foi salva neste navegador, mas não foi publicada: ${publishError.message}`, true);
  });
});

function setStoreStatus(message, isError = false) {
  const status = document.querySelector("#store-status");
  status.textContent = message;
  status.classList.toggle("error", isError);
}

document.querySelector("#locate-me").addEventListener("click", () => {
  if (!navigator.geolocation) {
    setStoreStatus("Este navegador não oferece geolocalização. Você pode digitar as coordenadas manualmente.", true);
    return;
  }
  setStoreStatus("Aguardando permissão e posição do aparelho…");
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      document.querySelector("#latitude").value = coords.latitude.toFixed(5);
      document.querySelector("#longitude").value = coords.longitude.toFixed(5);
      setStoreStatus("Localização obtida. Ela não foi salva; toque em “Buscar lojas” para consultar.");
    },
    (error) => {
      const messages = {
        1: "Acesso à localização não permitido. Digite as coordenadas manualmente se preferir.",
        2: "Não foi possível determinar sua posição. Tente novamente ou digite as coordenadas.",
        3: "A localização demorou demais. Tente novamente ou digite as coordenadas."
      };
      setStoreStatus(messages[error.code] || "Falha ao obter localização. Tente novamente.", true);
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
  );
});

function validCoordinates(latitude, longitude) {
  return Number.isFinite(latitude) && latitude >= -90 && latitude <= 90
    && Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const deltaLat = radians(lat2 - lat1);
  const deltaLon = radians(lon2 - lon1);
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(deltaLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function storeAddress(tags) {
  const street = [tags["addr:street"], tags["addr:housenumber"]].filter(Boolean).join(", ");
  return [street, tags["addr:suburb"], tags["addr:city"] || tags["addr:town"]].filter(Boolean).join(" · ");
}

function storeSearchUrl(name) {
  return `https://www.google.com/search?q=${encodeURIComponent(`${name} ofertas mercado`)}`;
}

function productSearchUrl(name) {
  return `https://www.google.com/search?q=${encodeURIComponent(`${name} preço ofertas mercado`)}`;
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function renderStores(elements, latitude, longitude) {
  const results = document.querySelector("#store-results");
  results.replaceChildren();
  const stores = elements.map((element) => {
    const tags = element.tags || {};
    const lat = element.lat ?? element.center?.lat;
    const lon = element.lon ?? element.center?.lon;
    return { tags, lat, lon, name: tags.name || tags.brand || "Mercado sem nome cadastrado" };
  }).filter((store) => Number.isFinite(store.lat) && Number.isFinite(store.lon))
    .map((store) => ({ ...store, distance: distanceKm(latitude, longitude, store.lat, store.lon) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 500);

  if (!stores.length) {
    setStoreStatus("Nenhum mercado foi encontrado no raio consultado. Os dados do mapa podem estar incompletos.");
    return;
  }
  const fragment = document.createDocumentFragment();
  stores.forEach((store) => {
    const card = document.createElement("article");
    card.className = "store-card";
    const heading = document.createElement("h3");
    heading.textContent = store.name;
    const detail = document.createElement("p");
    const address = storeAddress(store.tags);
    detail.textContent = `${store.distance.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km${address ? ` · ${address}` : ""}`;
    const links = document.createElement("div");
    links.className = "store-card-links";
    const offerLink = document.createElement("a");
    offerLink.href = storeSearchUrl(store.name);
    offerLink.target = "_blank";
    offerLink.rel = "noopener noreferrer";
    offerLink.textContent = "Buscar ofertas ↗";
    links.append(offerLink);
    const mapLink = document.createElement("a");
    mapLink.href = `https://www.openstreetmap.org/?mlat=${store.lat}&mlon=${store.lon}#map=17/${store.lat}/${store.lon}`;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    mapLink.textContent = "Ver no mapa ↗";
    links.append(mapLink);
    const website = store.tags.website || store.tags["contact:website"];
    if (website) {
      try {
        const url = new URL(website.startsWith("http") ? website : `https://${website}`);
        if (url.protocol === "https:" || url.protocol === "http:") {
          const websiteLink = document.createElement("a");
          websiteLink.href = url.href;
          websiteLink.target = "_blank";
          websiteLink.rel = "noopener noreferrer";
          websiteLink.textContent = "Site da loja ↗";
          links.append(websiteLink);
        }
      } catch {
        // A URL inválida do mapa é ignorada, sem impedir a exibição da loja.
      }
    }
    card.append(heading, detail, links);
    fragment.append(card);
  });
  results.append(fragment);
  setStoreStatus(`Exibindo ${stores.length} resultado(s) da consulta, limitada a 500 estabelecimentos e ordenada por distância. Dados © colaboradores do OpenStreetMap; a lista pode estar incompleta e não confirma funcionamento, preços ou ofertas atuais.`);
}

function renderMapReferences() {
  const results = document.querySelector("#map-reference-results");
  const fragment = document.createDocumentFragment();
  MAP_REFERENCES.map((place) => ({
    ...place,
    distance: distanceKm(MAP_CENTRE.latitude, MAP_CENTRE.longitude, place.latitude, place.longitude)
  })).sort((a, b) => a.distance - b.distance).forEach((place) => {
    const card = document.createElement("article");
    card.className = "store-card";
    const heading = document.createElement("h3");
    heading.textContent = place.name;
    const detail = document.createElement("p");
    const distance = place.distance.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
    detail.textContent = `${distance} km em linha reta · ${place.category} · ${place.city} · ${place.address} · Fonte: ${place.source}`;
    const links = document.createElement("div");
    links.className = "store-card-links";
    const mapLink = document.createElement("a");
    mapLink.href = `https://www.google.com/maps/search/${encodeURIComponent(place.name)}/@${place.latitude},${place.longitude},16z`;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    mapLink.textContent = "Ver no Maps ↗";
    const linksToAppend = [mapLink];
    if (place.osmType && place.osmId) {
      const osmLink = document.createElement("a");
      osmLink.href = `https://www.openstreetmap.org/${place.osmType}/${place.osmId}`;
      osmLink.target = "_blank";
      osmLink.rel = "noopener noreferrer";
      osmLink.textContent = "Dados OSM ↗";
      linksToAppend.push(osmLink);
    }
    const offerLink = document.createElement("a");
    offerLink.href = storeSearchUrl(`${place.name} ${place.city}`);
    offerLink.target = "_blank";
    offerLink.rel = "noopener noreferrer";
    offerLink.textContent = "Buscar ofertas ↗";
    links.append(...linksToAppend, offerLink);
    card.append(heading, detail, links);
    fragment.append(card);
  });
  results.append(fragment);
}

document.querySelector("#search-stores").addEventListener("click", async () => {
  const latitude = Number(document.querySelector("#latitude").value.replace(",", "."));
  const longitude = Number(document.querySelector("#longitude").value.replace(",", "."));
  const radius = Number(document.querySelector("#radius").value);
  if (!validCoordinates(latitude, longitude)) {
    setStoreStatus("Informe coordenadas válidas (latitude de −90 a 90 e longitude de −180 a 180) ou use sua localização.", true);
    return;
  }
  const button = document.querySelector("#search-stores");
  button.disabled = true;
  setStoreStatus("Consultando o mapa comunitário…");
  try {
    const categories = "^(supermarket|convenience|grocery|general|department_store|wholesale|greengrocer|butcher|bakery|dairy|cheese|frozen_food|seafood|fishmonger|beverages|food|confectionery|health_food|farm_shop|alcohol|deli|pastry|sweets|organic|spices|coffee|tea|nuts)$";
    const around = `around:${radius * 1000},${latitude},${longitude}`;
    const query = `[out:json][timeout:25];(nwr(${around})["shop"~"${categories}"];nwr(${around})["amenity"="marketplace"];);out center 500;`;
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: `data=${encodeURIComponent(query)}`,
      signal: AbortSignal.timeout(35000)
    });
    if (!response.ok) throw new Error(`O serviço de mapas respondeu com código ${response.status}.`);
    const data = await response.json();
    if (!Array.isArray(data.elements)) throw new Error("A resposta do mapa veio em um formato inesperado.");
    renderStores(data.elements, latitude, longitude);
  } catch (error) {
    console.error("Falha na consulta ao OpenStreetMap.", error);
    const message = error.name === "TimeoutError"
      ? "A consulta ao mapa demorou demais. Tente um raio menor ou tente novamente mais tarde."
      : `Não foi possível consultar o mapa: ${error.message || "erro de rede"}. O serviço gratuito pode estar indisponível.`;
    setStoreStatus(message, true);
  } finally {
    button.disabled = false;
  }
});

async function initializeCloud() {
  if (!isCloudConfigured()) {
    updateCloudControls();
    setCloudStatus("Banco em nuvem não configurado. As ofertas continuam disponíveis neste aparelho.");
    return;
  }
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    throw new Error("A biblioteca de conexão com o Supabase não carregou.");
  }
  cloudClient = window.supabase.createClient(cloudConfig.supabaseUrl, cloudConfig.supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  const { data, error } = await cloudClient.auth.getSession();
  if (error) throw error;
  cloudSession = data.session;
  cloudClient.auth.onAuthStateChange((_event, session) => {
    cloudSession = session;
    updateCloudControls();
  });
  updateCloudControls();
  await loadCloudOffers();
}

document.querySelector("#cloud-login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!cloudClient) return;
  const button = document.querySelector("#cloud-login");
  button.disabled = true;
  setCloudStatus("Autenticando a conta administradora…");
  try {
    const { data, error } = await cloudClient.auth.signInWithPassword({
      email: document.querySelector("#cloud-email").value.trim(),
      password: document.querySelector("#cloud-password").value
    });
    if (error) throw error;
    cloudSession = data.session;
    document.querySelector("#cloud-password").value = "";
    updateCloudControls();
    try {
      await loadCloudOffers();
      setCloudStatus("Sessão iniciada. A autorização de publicação é aplicada pelo banco.");
    } catch (loadError) {
      setCloudStatus(`Sessão iniciada, mas não foi possível carregar as ofertas: ${loadError.message}`, true);
    }
  } catch (error) {
    setCloudStatus(`Não foi possível entrar: ${error.message}`, true);
  } finally {
    updateCloudControls();
  }
});

document.querySelector("#cloud-logout").addEventListener("click", async () => {
  if (!cloudClient) return;
  try {
    const { error } = await cloudClient.auth.signOut();
    if (error) throw error;
    cloudSession = null;
    updateCloudControls();
    setCloudStatus("Sessão encerrada. A consulta pública de ofertas continua disponível.");
  } catch (error) {
    setCloudStatus(`Não foi possível encerrar a sessão: ${error.message}`, true);
  }
});

document.querySelector("#cloud-refresh").addEventListener("click", async () => {
  try {
    await loadCloudOffers();
  } catch (error) {
    setCloudStatus(`Não foi possível atualizar as ofertas: ${error.message}`, true);
  }
});

document.querySelector("#cloud-sync-local").addEventListener("click", () => {
  void publishLocalOffersToCloud().catch((error) => {
    setCloudStatus(`Não foi possível publicar as ofertas: ${error.message}`, true);
  });
});

initializeFields();
renderMembers();
renderShoppingList();
updateSummary();
renderMapReferences();
updateCloudControls();
void initializeCloud().catch((error) => {
  setCloudStatus(`Falha ao conectar ao banco compartilhado: ${error.message}`, true);
});
if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
  searchTintiPrices();
} else {
  const tintiButton = document.querySelector("#search-tinti-prices");
  tintiButton.disabled = true;
  setTintiStatus("A consulta automática do Tinti requer o servidor local; o GitHub Pages hospeda somente a versão estática.");
}
