const INITIAL_RECORDS = [
    {
        "qty":  30,
        "staff":  "下山",
        "destination":  "入荷",
        "type":  "入荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-02-13"
    },
    {
        "qty":  27,
        "staff":  "下山",
        "destination":  "食味会",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-02-13"
    },
    {
        "qty":  3,
        "staff":  "下山",
        "destination":  "木津川市役所",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-02-17"
    },
    {
        "qty":  96,
        "staff":  "下山",
        "destination":  "入荷(訂正前ラベル)",
        "type":  "入荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-02-17"
    },
    {
        "qty":  20,
        "staff":  "下山",
        "destination":  "社員分",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-02-17"
    },
    {
        "qty":  2,
        "staff":  "下山",
        "destination":  "吉田さん",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-02-26"
    },
    {
        "qty":  1,
        "staff":  "下山",
        "destination":  "写真撮影",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-02"
    },
    {
        "qty":  21,
        "staff":  "下山",
        "destination":  "在庫管理",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-02"
    },
    {
        "qty":  2,
        "staff":  "下山",
        "destination":  "ファーマーズ",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-06"
    },
    {
        "qty":  10,
        "staff":  "下山",
        "destination":  "景勝活動日",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-06"
    },
    {
        "qty":  10,
        "staff":  "下山",
        "destination":  "冬夏",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-18"
    },
    {
        "qty":  120,
        "staff":  "",
        "destination":  "入荷",
        "type":  "入荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-18"
    },
    {
        "qty":  10,
        "staff":  "下山",
        "destination":  "マリオット",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-26"
    },
    {
        "qty":  10,
        "staff":  "下山",
        "destination":  "京都府発表会",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-03-26"
    },
    {
        "qty":  5,
        "staff":  "下山",
        "destination":  "ROKU",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-04"
    },
    {
        "qty":  4,
        "staff":  "下山",
        "destination":  "毎日放送",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-04"
    },
    {
        "qty":  224,
        "staff":  "下山",
        "destination":  "入荷",
        "type":  "入荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-04"
    },
    {
        "qty":  2,
        "staff":  "清本",
        "destination":  "GoodNature",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-13"
    },
    {
        "qty":  2,
        "staff":  "下山",
        "destination":  "QUESTION",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-15"
    },
    {
        "qty":  13,
        "staff":  "下山",
        "destination":  "上賀茂本山活動",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-20"
    },
    {
        "qty":  1,
        "staff":  "下山",
        "destination":  "山下さん",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-20"
    },
    {
        "qty":  5,
        "staff":  "下山",
        "destination":  "商工会議所",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-23"
    },
    {
        "qty":  4,
        "staff":  "下山",
        "destination":  "二尊院",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-24"
    },
    {
        "qty":  2,
        "staff":  "下山",
        "destination":  "唐長",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-24"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "無印木村さん",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-24"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "無印佐々木さん",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-24"
    },
    {
        "qty":  3,
        "staff":  "清本",
        "destination":  "無印二条竹林",
        "type":  "出荷",
        "product":  "鹿背山ペールエール ",
        "date":  "2026-04-25"
    },
    {
        "qty":  293,
        "staff":  "",
        "destination":  "",
        "type":  "入荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-05-20"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-05-20"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-05-22"
    },
    {
        "qty":  28,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-05-26"
    },
    {
        "qty":  19,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-06-01"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-06-07"
    },
    {
        "qty":  13,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-06-12"
    },
    {
        "qty":  200,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-06-20"
    },
    {
        "qty":  10,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-06-24"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-06-25"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-07-03"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-07-04"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-09-03"
    },
    {
        "qty":  7,
        "staff":  "",
        "destination":  "その他",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2025-09-03"
    },
    {
        "qty":  578,
        "staff":  "78",
        "destination":  "",
        "type":  "入荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-01-22"
    },
    {
        "qty":  18,
        "staff":  "60",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-01-22"
    },
    {
        "qty":  10,
        "staff":  "50",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-02-06"
    },
    {
        "qty":  100,
        "staff":  "50",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-02-06"
    },
    {
        "qty":  2,
        "staff":  "48",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-02-13"
    },
    {
        "qty":  2,
        "staff":  "46",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-02-13"
    },
    {
        "qty":  100,
        "staff":  "46",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-03-06"
    },
    {
        "qty":  3,
        "staff":  "43",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-03-06"
    },
    {
        "qty":  10,
        "staff":  "33",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-03-26"
    },
    {
        "qty":  100,
        "staff":  "33",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-04-06"
    },
    {
        "qty":  2,
        "staff":  "31",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-04-22"
    },
    {
        "qty":  1,
        "staff":  "30",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-04-23"
    },
    {
        "qty":  5,
        "staff":  "25",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-04-24"
    },
    {
        "qty":  6,
        "staff":  "19",
        "destination":  "",
        "type":  "出荷",
        "product":  "小倉山ペールエール",
        "date":  "2026-04-25"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-05"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-05"
    },
    {
        "qty":  10,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-06"
    },
    {
        "qty":  52,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-07"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-11"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "56",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-11"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "54",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-16"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "50",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-18"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "48",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-19"
    },
    {
        "qty":  10,
        "staff":  "",
        "destination":  "41",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-19"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "41",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-19"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "41",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-19"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "39",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-20"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "38",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-24"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "34",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-24"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "33",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-24"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "33",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-24"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "33",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-24"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "32",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-26"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "26",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-26"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "24",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-27"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "20",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-28"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "20",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-31"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "229",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-01-31"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "228",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-04"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "227",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-07"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "222",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-07"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "218",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-10"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "217",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-10"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "215",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-15"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "213",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-16"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "211",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-17"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "209",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-21"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "209",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-24"
    },
    {
        "qty":  206,
        "staff":  "",
        "destination":  "209",
        "type":  "入荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-24"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "207",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-24"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "207",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-24"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "205",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-02-25"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "201",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-03"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "199",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-07"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "198",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-07"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "197",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-08"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "196",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-09"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "195",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-10"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "194",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-11"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "192",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-14"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "191",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-16"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "189",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-17"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "186",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-20"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "182",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-03-24"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "176",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-05"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "174",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-06"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "159",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-15"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "158",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-16"
    },
    {
        "qty":  10,
        "staff":  "",
        "destination":  "150",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-17"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "149",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-18"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "148",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-20"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "146",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-26"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "134",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-04-28"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "129",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-04"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "129",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-06"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "117",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-09"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "109",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-15"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "107",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-20"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "106",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-20"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "105",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-23"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "102",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-24"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "102",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-29"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "99",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-05-29"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "98",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-06-02"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "86",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-06-13"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "85",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-07-01"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "84",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-07-20"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "82",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-07-20"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "80",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-07-20"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "78",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-07-25"
    },
    {
        "qty":  20,
        "staff":  "",
        "destination":  "58",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-08-05"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "54",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-08-12"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "51",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-08-15"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "48",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-08-17"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "45",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-08-17"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "44",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-08-24"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "43",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-06"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "42",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-06"
    },
    {
        "qty":  25,
        "staff":  "",
        "destination":  "26",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-07"
    },
    {
        "qty":  221,
        "staff":  "251",
        "destination":  "277",
        "type":  "入荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-07"
    },
    {
        "qty":  40,
        "staff":  "",
        "destination":  "257",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-07"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "256",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-07"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "244",
        "type":  "出荷",
        "product":  "たけのこカレー",
        "date":  "2022-09-09"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "171",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-01-05"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "170",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-01-06"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "169",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-01-19"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "168",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-01-20"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "166",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-01-27"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "162",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-01-28"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "161",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-02-07"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "159",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-02-16"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "158",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-03-07"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "155",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-03-20"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "154",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-04-11"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "150",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-04-16"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "149",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-04-20"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "148",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-04-25"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "146",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-06-15"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "145",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-07-20"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "143",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-08-08"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "142",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-08-09"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "141",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-08-15"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "140",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-09-06"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "134",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-09-21"
    },
    {
        "qty":  24,
        "staff":  "",
        "destination":  "110",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-09-26"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "110",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-09-27"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "98",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-09-29"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "97",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-09-30"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "96",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-10-18"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "69",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-10-31"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "65",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-07"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "49",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-08"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "48",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-14"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "47",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-21"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "46",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-22"
    },
    {
        "qty":  41,
        "staff":  "",
        "destination":  "23",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-21"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "22",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-29"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "21",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-11-30"
    },
    {
        "qty":  20,
        "staff":  "",
        "destination":  "1",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-12-07"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "1",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-12-07"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "1",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-12-09"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "1",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-12-10"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "0",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-12-13"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "-1",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2022-12-26"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "100",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-02-08"
    },
    {
        "qty":  20,
        "staff":  "",
        "destination":  "71",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-04-06"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "70",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-04-10"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "58",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-05-08"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "56",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-05-15"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "47",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-08-01"
    },
    {
        "qty":  101,
        "staff":  "105",
        "destination":  "",
        "type":  "入荷",
        "product":  "鴨缶",
        "date":  "2023-08-25"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "127",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-08-26"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "119",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-08-26"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "115",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-09-12"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "110",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-09-25"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "108",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-10-03"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "105",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-10-16"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "104",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-10-16"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "102",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-11-10"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "101",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2023-11-13"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "100",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-12-22"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "99",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-02-28"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "98",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-03-29"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "73",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-04-12"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "27",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-07-04"
    },
    {
        "qty":  5,
        "staff":  "",
        "destination":  "20",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-08-21"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "16",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-10-03"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "14",
        "type":  "出荷",
        "product":  "鴨缶",
        "date":  "2024-11-08"
    },
    {
        "qty":  4417.3499999999995,
        "staff":  "白米",
        "destination":  "6,048",
        "type":  "入荷",
        "product":  "古今嵯峨米",
        "date":  "2022-01-12"
    },
    {
        "qty":  128,
        "staff":  "302",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-07"
    },
    {
        "qty":  128,
        "staff":  "302",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-07"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-12"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-12"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-12"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-12"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-14"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-14"
    },
    {
        "qty":  40,
        "staff":  "210",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-16"
    },
    {
        "qty":  60,
        "staff":  "302",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-21"
    },
    {
        "qty":  60,
        "staff":  "302",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-21"
    },
    {
        "qty":  20,
        "staff":  "210",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-24"
    },
    {
        "qty":  128,
        "staff":  "302",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-29"
    },
    {
        "qty":  128,
        "staff":  "302",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-11-29"
    },
    {
        "qty":  40,
        "staff":  "210",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-07"
    },
    {
        "qty":  40,
        "staff":  "210",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-07"
    },
    {
        "qty":  2,
        "staff":  "280",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-07"
    },
    {
        "qty":  5,
        "staff":  "226.8",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-09"
    },
    {
        "qty":  5,
        "staff":  "226.8",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-09"
    },
    {
        "qty":  3,
        "staff":  "280",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-10"
    },
    {
        "qty":  7,
        "staff":  "280",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2022-12-10"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-01-05"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-01-05"
    },
    {
        "qty":  20,
        "staff":  "210",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-01-16"
    },
    {
        "qty":  20,
        "staff":  "210",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-02-17"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-05-25"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-05-25"
    },
    {
        "qty":  20,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-05-27"
    },
    {
        "qty":  60,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-05-27"
    },
    {
        "qty":  20,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-05-28"
    },
    {
        "qty":  60,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "パックごはん",
        "date":  "2023-05-28"
    },
    {
        "qty":  10,
        "staff":  "15,000",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-03-31"
    },
    {
        "qty":  10,
        "staff":  "10,800",
        "destination":  "原槇",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-04-05"
    },
    {
        "qty":  10,
        "staff":  "14,580",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-04-15"
    },
    {
        "qty":  42,
        "staff":  "",
        "destination":  "",
        "type":  "入荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-09"
    },
    {
        "qty":  6,
        "staff":  "14,256",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-12"
    },
    {
        "qty":  4.2,
        "staff":  "13,860",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-13"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-14"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-16"
    },
    {
        "qty":  10,
        "staff":  "23,760",
        "destination":  "原槇",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-17"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-17"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-18"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-19"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-19"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-20"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-23"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-05-23"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-06-02"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-06-09"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-06-17"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-04"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-05"
    },
    {
        "qty":  2.1,
        "staff":  "6,930",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-07"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-11"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-12"
    },
    {
        "qty":  3.5,
        "staff":  "11,550",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-14"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-20"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-20"
    },
    {
        "qty":  4.2,
        "staff":  "13,860",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-21"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "宮脇",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-25"
    },
    {
        "qty":  2.8,
        "staff":  "9,240",
        "destination":  "宮脇",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-07-26"
    },
    {
        "qty":  1.4,
        "staff":  "4,620",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-08-01"
    },
    {
        "qty":  2.1,
        "staff":  "6,930",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-08-05"
    },
    {
        "qty":  3,
        "staff":  "4,500",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-08-23"
    },
    {
        "qty":  1,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-08-25"
    },
    {
        "qty":  0.7,
        "staff":  "2,310",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-08-26"
    },
    {
        "qty":  90,
        "staff":  "",
        "destination":  "",
        "type":  "入荷",
        "product":  "たけのこ水煮",
        "date":  "2022-08-26"
    },
    {
        "qty":  0.7,
        "staff":  "3,240",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-09-20"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-07"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "宮脇",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-11"
    },
    {
        "qty":  7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-21"
    },
    {
        "qty":  3.5,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-22"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-24"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-26"
    },
    {
        "qty":  8.4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-11-30"
    },
    {
        "qty":  6.3,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-01"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-12"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-12"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-12"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-16"
    },
    {
        "qty":  4.2,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-22"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-23"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2022-12-26"
    },
    {
        "qty":  10,
        "staff":  "16,200",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-01-13"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-01-16"
    },
    {
        "qty":  3.15,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-01-27"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-03-10"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-03-11"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-03-24"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-04-19"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-07-07"
    },
    {
        "qty":  4.2,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-08-03"
    },
    {
        "qty":  2.1,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2023-12-19"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-03-13"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-04-17"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-04-15"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "平井",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-04-20"
    },
    {
        "qty":  13.2,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-05-07"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-06-02"
    },
    {
        "qty":  17.5,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-06-04"
    },
    {
        "qty":  0.4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-07-05"
    },
    {
        "qty":  13.2,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-08-19"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-10-07"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-11-15"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-11-25"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "西村",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-11-29"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "原槇",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-12-10"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "増永",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2024-12-10"
    },
    {
        "qty":  1.05,
        "staff":  "",
        "destination":  "平井",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-03-21"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "下山",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-05-10"
    },
    {
        "qty":  1.4,
        "staff":  "",
        "destination":  "下山",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-05-10"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "下山",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-05-12"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "下山",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-05-26"
    },
    {
        "qty":  0.35,
        "staff":  "",
        "destination":  "下山",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-05-27"
    },
    {
        "qty":  0.7,
        "staff":  "",
        "destination":  "下山",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2025-06-10"
    },
    {
        "qty":  5.6,
        "staff":  "",
        "destination":  "清本",
        "type":  "出荷",
        "product":  "たけのこ水煮",
        "date":  "2026-04-25"
    },
    {
        "qty":  12,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2023-04-18"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2023-04-24"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2023-04-27"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-03-27"
    },
    {
        "qty":  16,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-03-31"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-01"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-03"
    },
    {
        "qty":  11,
        "staff":  "17,820",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-10"
    },
    {
        "qty":  10,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-11"
    },
    {
        "qty":  3.5,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-11"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-14"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-14"
    },
    {
        "qty":  3,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-14"
    },
    {
        "qty":  16,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-15"
    },
    {
        "qty":  6,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-16"
    },
    {
        "qty":  1,
        "staff":  "1,620",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-16"
    },
    {
        "qty":  3,
        "staff":  "4,860",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-18"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-18"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-22"
    },
    {
        "qty":  5,
        "staff":  "8,100",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-22"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-24"
    },
    {
        "qty":  2.5,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2025-04-25"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-03-30"
    },
    {
        "qty":  10,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-02"
    },
    {
        "qty":  8,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-02"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-03"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-06"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-07"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-09"
    },
    {
        "qty":  30,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-13"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-13"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-14"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-15"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-16"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-17"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-17"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-20"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-20"
    },
    {
        "qty":  3.4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-21"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-22"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-22"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-23"
    },
    {
        "qty":  4,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-25"
    },
    {
        "qty":  2,
        "staff":  "",
        "destination":  "販売",
        "type":  "出荷",
        "product":  "朝掘りたけのこ",
        "date":  "2026-04-27"
    }
];