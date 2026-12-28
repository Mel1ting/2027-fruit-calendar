export interface StickerLayer {
  id: string;
  labelCn: string;
  labelEn: string;
  src: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

export interface FruitCalendarMonth {
  mm: string;
  month: number;
  year: number;
  abbr: string;
  monthNameEn: string;
  monthNameCn: string;
  fruitCn: string;
  fruitEn: string;
  bgColor: string;
  accentColor: string;
  watermarkColor: string;
  watermarkText: string;
  boldDates: boolean;
  upperHeightPct: number;
  backdropSrc: string;
  fruitSrc: string;
  stickers: StickerLayer[];
}

export const FRUIT_CALENDAR_2027: FruitCalendarMonth[] = [
  {
    "mm": "01",
    "month": 1,
    "year": 2027,
    "abbr": "JAN",
    "monthNameEn": "JANUARY",
    "monthNameCn": "一月",
    "fruitCn": "红石榴",
    "fruitEn": "Ruby Pomegranate",
    "bgColor": "#89243d",
    "accentColor": "#f4c6b2",
    "watermarkColor": "#761a31",
    "watermarkText": "1",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-01-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-01-fruit.png",
    "stickers": [
      {
        "id": "m01-snow-postcard",
        "labelCn": "雪山明信片",
        "labelEn": "Alpine Postcard",
        "src": "/calendar-2027/layers/stickers/m01-snow-postcard.png",
        "leftPct": 23.994,
        "topPct": 22.303,
        "widthPct": 23.43,
        "heightPct": 17.633
      },
      {
        "id": "m01-spiced-tea",
        "labelCn": "香料热茶",
        "labelEn": "Spiced Winter Tea",
        "src": "/calendar-2027/layers/stickers/m01-spiced-tea.png",
        "leftPct": 56.924,
        "topPct": 29.469,
        "widthPct": 16.828,
        "heightPct": 16.345
      },
      {
        "id": "m01-film-camera",
        "labelCn": "复古胶片机",
        "labelEn": "Rangefinder Camera",
        "src": "/calendar-2027/layers/stickers/m01-film-camera.png",
        "leftPct": 21.739,
        "topPct": 41.948,
        "widthPct": 21.095,
        "heightPct": 14.976
      },
      {
        "id": "m01-leather-suitcase",
        "labelCn": "复古旅行箱",
        "labelEn": "Leather Suitcase",
        "src": "/calendar-2027/layers/stickers/m01-leather-suitcase.png",
        "leftPct": 25.523,
        "topPct": 59.42,
        "widthPct": 22.464,
        "heightPct": 18.519
      },
      {
        "id": "m01-mini-trunk",
        "labelCn": "手提小皮箱",
        "labelEn": "Mini Travel Trunk",
        "src": "/calendar-2027/layers/stickers/m01-mini-trunk.png",
        "leftPct": 57.568,
        "topPct": 59.903,
        "widthPct": 17.23,
        "heightPct": 16.103
      }
    ]
  },
  {
    "mm": "02",
    "month": 2,
    "year": 2027,
    "abbr": "FEB",
    "monthNameEn": "FEBRUARY",
    "monthNameCn": "二月",
    "fruitCn": "红草莓",
    "fruitEn": "Ripe Strawberry",
    "bgColor": "#e9b1be",
    "accentColor": "#924a2a",
    "watermarkColor": "#f4ced7",
    "watermarkText": "2",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-02-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-02-fruit.png",
    "stickers": [
      {
        "id": "m02-airplane",
        "labelCn": "复古客机",
        "labelEn": "Vintage Airliner",
        "src": "/calendar-2027/layers/stickers/m02-airplane.png",
        "leftPct": 30.596,
        "topPct": 27.858,
        "widthPct": 27.617,
        "heightPct": 10.064
      },
      {
        "id": "m02-cafe-table",
        "labelCn": "木质小圆桌",
        "labelEn": "Bistro Table",
        "src": "/calendar-2027/layers/stickers/m02-cafe-table.png",
        "leftPct": 24.477,
        "topPct": 40.499,
        "widthPct": 17.23,
        "heightPct": 16.023
      },
      {
        "id": "m02-coffee-cup",
        "labelCn": "随行咖啡杯",
        "labelEn": "Takeaway Coffee",
        "src": "/calendar-2027/layers/stickers/m02-coffee-cup.png",
        "leftPct": 59.42,
        "topPct": 37.601,
        "widthPct": 15.62,
        "heightPct": 20.451
      },
      {
        "id": "m02-notebook",
        "labelCn": "深蓝手账本",
        "labelEn": "Pocket Notebook",
        "src": "/calendar-2027/layers/stickers/m02-notebook.png",
        "leftPct": 25.765,
        "topPct": 58.052,
        "widthPct": 16.586,
        "heightPct": 12.882
      },
      {
        "id": "m02-travel-stamp",
        "labelCn": "日落旅行贴",
        "labelEn": "Sunset Stamp",
        "src": "/calendar-2027/layers/stickers/m02-travel-stamp.png",
        "leftPct": 57.085,
        "topPct": 67.15,
        "widthPct": 16.828,
        "heightPct": 14.815
      }
    ]
  },
  {
    "mm": "03",
    "month": 3,
    "year": 2027,
    "abbr": "MAR",
    "monthNameEn": "MARCH",
    "monthNameCn": "三月",
    "fruitCn": "青苹果",
    "fruitEn": "Green Apple",
    "bgColor": "#d1e9ce",
    "accentColor": "#125438",
    "watermarkColor": "#e4f4e2",
    "watermarkText": "3",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-03-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-03-fruit.png",
    "stickers": [
      {
        "id": "m03-bicycle",
        "labelCn": "春日单车",
        "labelEn": "Spring Bicycle",
        "src": "/calendar-2027/layers/stickers/m03-bicycle.png",
        "leftPct": 24.477,
        "topPct": 30.193,
        "widthPct": 23.51,
        "heightPct": 16.747
      },
      {
        "id": "m03-polaroid",
        "labelCn": "拍立得相机",
        "labelEn": "Instant Camera",
        "src": "/calendar-2027/layers/stickers/m03-polaroid.png",
        "leftPct": 54.831,
        "topPct": 27.778,
        "widthPct": 19.082,
        "heightPct": 19.163
      },
      {
        "id": "m03-picnic-blanket",
        "labelCn": "格纹野餐布",
        "labelEn": "Picnic Blanket",
        "src": "/calendar-2027/layers/stickers/m03-picnic-blanket.png",
        "leftPct": 27.617,
        "topPct": 52.335,
        "widthPct": 25.362,
        "heightPct": 19.646
      },
      {
        "id": "m03-iced-matcha",
        "labelCn": "冰抹茶拿铁",
        "labelEn": "Iced Matcha",
        "src": "/calendar-2027/layers/stickers/m03-iced-matcha.png",
        "leftPct": 53.704,
        "topPct": 48.39,
        "widthPct": 16.828,
        "heightPct": 26.57
      }
    ]
  },
  {
    "mm": "04",
    "month": 4,
    "year": 2027,
    "abbr": "APR",
    "monthNameEn": "APRIL",
    "monthNameCn": "四月",
    "fruitCn": "红樱桃",
    "fruitEn": "Crimson Cherries",
    "bgColor": "#c8b6e2",
    "accentColor": "#74122e",
    "watermarkColor": "#daccef",
    "watermarkText": "4",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-04-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-04-fruit.png",
    "stickers": [
      {
        "id": "m04-train-ticket",
        "labelCn": "复古火车票",
        "labelEn": "Vintage Train Pass",
        "src": "/calendar-2027/layers/stickers/m04-train-ticket.png",
        "leftPct": 24.155,
        "topPct": 26.57,
        "widthPct": 21.981,
        "heightPct": 16.425
      },
      {
        "id": "m04-convertible",
        "labelCn": "红色敞篷车",
        "labelEn": "Classic Roadster",
        "src": "/calendar-2027/layers/stickers/m04-convertible.png",
        "leftPct": 61.836,
        "topPct": 32.206,
        "widthPct": 21.739,
        "heightPct": 10.709
      },
      {
        "id": "m04-sunglasses",
        "labelCn": "复古猫眼墨镜",
        "labelEn": "Cat-Eye Shades",
        "src": "/calendar-2027/layers/stickers/m04-sunglasses.png",
        "leftPct": 19.887,
        "topPct": 59.501,
        "widthPct": 25.765,
        "heightPct": 13.446
      },
      {
        "id": "m04-flower-card",
        "labelCn": "春日花束卡",
        "labelEn": "Spring Bouquet",
        "src": "/calendar-2027/layers/stickers/m04-flower-card.png",
        "leftPct": 53.543,
        "topPct": 50.483,
        "widthPct": 16.345,
        "heightPct": 19.485
      }
    ]
  },
  {
    "mm": "05",
    "month": 5,
    "year": 2027,
    "abbr": "MAY",
    "monthNameEn": "MAY",
    "monthNameCn": "五月",
    "fruitCn": "黄柠檬",
    "fruitEn": "Fresh Lemon",
    "bgColor": "#94b9d8",
    "accentColor": "#fff672",
    "watermarkColor": "#7ca2c6",
    "watermarkText": "5",
    "boldDates": true,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-05-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-05-fruit.png",
    "stickers": [
      {
        "id": "m05-straw-hat",
        "labelCn": "度假草帽",
        "labelEn": "Woven Sunhat",
        "src": "/calendar-2027/layers/stickers/m05-straw-hat.png",
        "leftPct": 25.523,
        "topPct": 29.308,
        "widthPct": 24.638,
        "heightPct": 15.862
      },
      {
        "id": "m05-lemonade",
        "labelCn": "冰镇柠檬水",
        "labelEn": "Iced Lemonade",
        "src": "/calendar-2027/layers/stickers/m05-lemonade.png",
        "leftPct": 55.958,
        "topPct": 28.663,
        "widthPct": 16.184,
        "heightPct": 30.274
      },
      {
        "id": "m05-coast-postcard",
        "labelCn": "海岸明信片",
        "labelEn": "Seaside Postcard",
        "src": "/calendar-2027/layers/stickers/m05-coast-postcard.png",
        "leftPct": 26.812,
        "topPct": 52.093,
        "widthPct": 22.705,
        "heightPct": 19.887
      },
      {
        "id": "m05-compact-camera",
        "labelCn": "便携胶片机",
        "labelEn": "Compact Camera",
        "src": "/calendar-2027/layers/stickers/m05-compact-camera.png",
        "leftPct": 51.932,
        "topPct": 62.48,
        "widthPct": 18.438,
        "heightPct": 13.043
      }
    ]
  },
  {
    "mm": "06",
    "month": 6,
    "year": 2027,
    "abbr": "JUN",
    "monthNameEn": "JUNE",
    "monthNameCn": "六月",
    "fruitCn": "猕猴桃",
    "fruitEn": "Emerald Kiwi",
    "bgColor": "#dee8a5",
    "accentColor": "#723e72",
    "watermarkColor": "#ebf2c4",
    "watermarkText": "6",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-06-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-06-fruit.png",
    "stickers": [
      {
        "id": "m06-headphones",
        "labelCn": "复古头戴耳机",
        "labelEn": "Retro Headphones",
        "src": "/calendar-2027/layers/stickers/m06-headphones.png",
        "leftPct": 28.583,
        "topPct": 20.29,
        "widthPct": 18.76,
        "heightPct": 21.739
      },
      {
        "id": "m06-soda-bottle",
        "labelCn": "冰爽汽水瓶",
        "labelEn": "Glass Soda Bottle",
        "src": "/calendar-2027/layers/stickers/m06-soda-bottle.png",
        "leftPct": 58.615,
        "topPct": 24.074,
        "widthPct": 13.446,
        "heightPct": 23.994
      },
      {
        "id": "m06-city-map",
        "labelCn": "城市折叠地图",
        "labelEn": "Folded City Map",
        "src": "/calendar-2027/layers/stickers/m06-city-map.png",
        "leftPct": 23.51,
        "topPct": 54.831,
        "widthPct": 17.794,
        "heightPct": 18.921
      },
      {
        "id": "m06-vinyl-record",
        "labelCn": "黑胶唱片",
        "labelEn": "Vinyl Record",
        "src": "/calendar-2027/layers/stickers/m06-vinyl-record.png",
        "leftPct": 53.704,
        "topPct": 62.48,
        "widthPct": 22.866,
        "heightPct": 20.29
      }
    ]
  },
  {
    "mm": "07",
    "month": 7,
    "year": 2027,
    "abbr": "JUL",
    "monthNameEn": "JULY",
    "monthNameCn": "七月",
    "fruitCn": "水蜜桃",
    "fruitEn": "Blush Peach",
    "bgColor": "#d25431",
    "accentColor": "#e0d44a",
    "watermarkColor": "#be4829",
    "watermarkText": "7",
    "boldDates": false,
    "upperHeightPct": 50.634,
    "backdropSrc": "/calendar-2027/layers/month-07-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-07-fruit.png",
    "stickers": [
      {
        "id": "m07-retro-camera",
        "labelCn": "复古胶片机",
        "labelEn": "Retro Film Camera",
        "src": "/calendar-2027/layers/stickers/m07-retro-camera.png",
        "leftPct": 27.858,
        "topPct": 21.02,
        "widthPct": 19.968,
        "heightPct": 15.921
      },
      {
        "id": "m07-iced-latte",
        "labelCn": "冰拿铁",
        "labelEn": "Iced Latte",
        "src": "/calendar-2027/layers/stickers/m07-iced-latte.png",
        "leftPct": 52.415,
        "topPct": 21.288,
        "widthPct": 12.882,
        "heightPct": 27.102
      },
      {
        "id": "m07-tortoise-shades",
        "labelCn": "玳瑁墨镜",
        "labelEn": "Tortoise Shades",
        "src": "/calendar-2027/layers/stickers/m07-tortoise-shades.png",
        "leftPct": 26.006,
        "topPct": 36.225,
        "widthPct": 24.718,
        "heightPct": 18.694
      },
      {
        "id": "m07-beach-postcard",
        "labelCn": "海岸明信片",
        "labelEn": "Coastal Postcard",
        "src": "/calendar-2027/layers/stickers/m07-beach-postcard.png",
        "leftPct": 36.312,
        "topPct": 51.342,
        "widthPct": 24.396,
        "heightPct": 20.394
      }
    ]
  },
  {
    "mm": "08",
    "month": 8,
    "year": 2027,
    "abbr": "AUG",
    "monthNameEn": "AUGUST",
    "monthNameCn": "八月",
    "fruitCn": "切半鲜橙",
    "fruitEn": "Valencia Orange",
    "bgColor": "#ebe4a4",
    "accentColor": "#203e8e",
    "watermarkColor": "#f5f0ce",
    "watermarkText": "8",
    "boldDates": false,
    "upperHeightPct": 51.752,
    "backdropSrc": "/calendar-2027/layers/month-08-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-08-fruit.png",
    "stickers": [
      {
        "id": "m08-airplane",
        "labelCn": "复古客机",
        "labelEn": "Vintage Airliner",
        "src": "/calendar-2027/layers/stickers/m08-airplane.png",
        "leftPct": 26.375,
        "topPct": 19.437,
        "widthPct": 28.155,
        "heightPct": 13.544
      },
      {
        "id": "m08-cafe-table",
        "labelCn": "咖啡小圆桌",
        "labelEn": "Cafe Table",
        "src": "/calendar-2027/layers/stickers/m08-cafe-table.png",
        "leftPct": 19.417,
        "topPct": 35.004,
        "widthPct": 18.689,
        "heightPct": 18.909
      },
      {
        "id": "m08-coffee-cup",
        "labelCn": "随行咖啡杯",
        "labelEn": "Takeaway Coffee",
        "src": "/calendar-2027/layers/stickers/m08-coffee-cup.png",
        "leftPct": 60.194,
        "topPct": 25.77,
        "widthPct": 15.777,
        "heightPct": 19.877
      },
      {
        "id": "m08-blue-notebook",
        "labelCn": "蓝色旅行本",
        "labelEn": "Travel Journal",
        "src": "/calendar-2027/layers/stickers/m08-blue-notebook.png",
        "leftPct": 22.006,
        "topPct": 56.552,
        "widthPct": 17.961,
        "heightPct": 14.424
      },
      {
        "id": "m08-travel-stamp",
        "labelCn": "日落旅行贴",
        "labelEn": "Travel Stamp",
        "src": "/calendar-2027/layers/stickers/m08-travel-stamp.png",
        "leftPct": 56.715,
        "topPct": 66.667,
        "widthPct": 17.233,
        "heightPct": 17.326
      }
    ]
  },
  {
    "mm": "09",
    "month": 9,
    "year": 2027,
    "abbr": "SEP",
    "monthNameEn": "SEPTEMBER",
    "monthNameCn": "九月",
    "fruitCn": "紫无花果",
    "fruitEn": "Purple Fig",
    "bgColor": "#ebe1c6",
    "accentColor": "#4e2248",
    "watermarkColor": "#f6f1e0",
    "watermarkText": "9",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-09-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-09-fruit.png",
    "stickers": [
      {
        "id": "m09-coffee-kettle",
        "labelCn": "手冲咖啡壶",
        "labelEn": "Pour-Over Kettle",
        "src": "/calendar-2027/layers/stickers/m09-coffee-kettle.png",
        "leftPct": 23.591,
        "topPct": 29.952,
        "widthPct": 23.833,
        "heightPct": 16.345
      },
      {
        "id": "m09-journal-pen",
        "labelCn": "皮面手账本",
        "labelEn": "Fountain Journal",
        "src": "/calendar-2027/layers/stickers/m09-journal-pen.png",
        "leftPct": 48.953,
        "topPct": 27.939,
        "widthPct": 28.019,
        "heightPct": 22.061
      },
      {
        "id": "m09-autumn-ticket",
        "labelCn": "秋日列车票",
        "labelEn": "Autumn Rail Pass",
        "src": "/calendar-2027/layers/stickers/m09-autumn-ticket.png",
        "leftPct": 25.684,
        "topPct": 58.454,
        "widthPct": 22.464,
        "heightPct": 15.539
      },
      {
        "id": "m09-eyeglasses",
        "labelCn": "复古玳瑁眼镜",
        "labelEn": "Tortoise Glasses",
        "src": "/calendar-2027/layers/stickers/m09-eyeglasses.png",
        "leftPct": 53.14,
        "topPct": 60.709,
        "widthPct": 24.718,
        "heightPct": 13.929
      }
    ]
  },
  {
    "mm": "10",
    "month": 10,
    "year": 2027,
    "abbr": "OCT",
    "monthNameEn": "OCTOBER",
    "monthNameCn": "十月",
    "fruitCn": "金西洋梨",
    "fruitEn": "Golden Pear",
    "bgColor": "#758633",
    "accentColor": "#f0d474",
    "watermarkColor": "#627228",
    "watermarkText": "10",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-10-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-10-fruit.png",
    "stickers": [
      {
        "id": "m10-camping-tent",
        "labelCn": "复古露营帐篷",
        "labelEn": "Canvas Tent",
        "src": "/calendar-2027/layers/stickers/m10-camping-tent.png",
        "leftPct": 26.892,
        "topPct": 37.601,
        "widthPct": 18.438,
        "heightPct": 12.882
      },
      {
        "id": "m10-cocoa-mug",
        "labelCn": "营地热可可",
        "labelEn": "Campfire Cocoa",
        "src": "/calendar-2027/layers/stickers/m10-cocoa-mug.png",
        "leftPct": 48.551,
        "topPct": 34.3,
        "widthPct": 13.446,
        "heightPct": 12.56
      },
      {
        "id": "m10-compass",
        "labelCn": "黄铜指南针",
        "labelEn": "Brass Compass",
        "src": "/calendar-2027/layers/stickers/m10-compass.png",
        "leftPct": 26.812,
        "topPct": 53.543,
        "widthPct": 20.451,
        "heightPct": 16.425
      },
      {
        "id": "m10-autumn-card",
        "labelCn": "金秋森林卡",
        "labelEn": "Autumn Forest",
        "src": "/calendar-2027/layers/stickers/m10-autumn-card.png",
        "leftPct": 49.356,
        "topPct": 57.166,
        "widthPct": 17.15,
        "heightPct": 17.794
      }
    ]
  },
  {
    "mm": "11",
    "month": 11,
    "year": 2027,
    "abbr": "NOV",
    "monthNameEn": "NOVEMBER",
    "monthNameCn": "十一月",
    "fruitCn": "紫葡萄",
    "fruitEn": "Kyoho Grapes",
    "bgColor": "#efc6a3",
    "accentColor": "#601c40",
    "watermarkColor": "#f8dbc2",
    "watermarkText": "11",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-11-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-11-fruit.png",
    "stickers": [
      {
        "id": "m11-turntable",
        "labelCn": "黑胶唱机",
        "labelEn": "Vinyl Turntable",
        "src": "/calendar-2027/layers/stickers/m11-turntable.png",
        "leftPct": 29.71,
        "topPct": 19.646,
        "widthPct": 17.472,
        "heightPct": 18.035
      },
      {
        "id": "m11-mulled-wine",
        "labelCn": "热红酒杯",
        "labelEn": "Spiced Red Wine",
        "src": "/calendar-2027/layers/stickers/m11-mulled-wine.png",
        "leftPct": 54.106,
        "topPct": 27.778,
        "widthPct": 14.654,
        "heightPct": 24.155
      },
      {
        "id": "m11-black-camera",
        "labelCn": "复古胶片机",
        "labelEn": "Classic SLR",
        "src": "/calendar-2027/layers/stickers/m11-black-camera.png",
        "leftPct": 30.998,
        "topPct": 42.029,
        "widthPct": 18.116,
        "heightPct": 14.01
      },
      {
        "id": "m11-cinema-ticket",
        "labelCn": "老电影票根",
        "labelEn": "Cinema Stub",
        "src": "/calendar-2027/layers/stickers/m11-cinema-ticket.png",
        "leftPct": 36.715,
        "topPct": 57.729,
        "widthPct": 18.519,
        "heightPct": 11.916
      }
    ]
  },
  {
    "mm": "12",
    "month": 12,
    "year": 2027,
    "abbr": "DEC",
    "monthNameEn": "DECEMBER",
    "monthNameCn": "十二月",
    "fruitCn": "冬日红橘",
    "fruitEn": "Winter Mandarin",
    "bgColor": "#d02934",
    "accentColor": "#eae252",
    "watermarkColor": "#b71e2a",
    "watermarkText": "12",
    "boldDates": false,
    "upperHeightPct": 56.25,
    "backdropSrc": "/calendar-2027/layers/month-12-backdrop.png?v=3",
    "fruitSrc": "/calendar-2027/layers/month-12-fruit.png",
    "stickers": [
      {
        "id": "m12-snow-cabin",
        "labelCn": "雪景木屋卡",
        "labelEn": "Snowy Cabin",
        "src": "/calendar-2027/layers/stickers/m12-snow-cabin.png",
        "leftPct": 26.49,
        "topPct": 33.816,
        "widthPct": 19.565,
        "heightPct": 16.184
      },
      {
        "id": "m12-hot-chocolate",
        "labelCn": "棉花糖热可可",
        "labelEn": "Hot Chocolate",
        "src": "/calendar-2027/layers/stickers/m12-hot-chocolate.png",
        "leftPct": 57.085,
        "topPct": 33.011,
        "widthPct": 20.37,
        "heightPct": 23.752
      },
      {
        "id": "m12-knitted-mittens",
        "labelCn": "针织红手套",
        "labelEn": "Knitted Mittens",
        "src": "/calendar-2027/layers/stickers/m12-knitted-mittens.png",
        "leftPct": 25.282,
        "topPct": 54.831,
        "widthPct": 20.209,
        "heightPct": 21.9
      },
      {
        "id": "m12-winter-camera",
        "labelCn": "复古胶片机",
        "labelEn": "Winter Camera",
        "src": "/calendar-2027/layers/stickers/m12-winter-camera.png",
        "leftPct": 52.335,
        "topPct": 58.615,
        "widthPct": 19.968,
        "heightPct": 15.459
      }
    ]
  }
];

/**
 * Returns Sunday-first calendar weeks for any month of 2027 (0 = empty decorative slot).
 */
export function get2027MonthWeeks(month: number): number[][] {
  const firstDow = new Date(2027, month - 1, 1).getDay(); // 0=Sun..6=Sat
  const daysInMonth = new Date(2027, month, 0).getDate();
  const cells: number[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(0);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(0);
  const weeks: number[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}
