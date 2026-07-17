// CSVデータを都道府県のIDにマッピングしたデータオブジェクト
const prefData = {
    "HOKKAIDO": { name: "北海道", pc: 42.5, phone: 6.5, smartphone: 70.9, tablet: 23.0 },
    "AOMORI": { name: "青森県", pc: 30.4, phone: 8.4, smartphone: 60.4, tablet: 15.8 },
    "IWATE": { name: "岩手県", pc: 31.4, phone: 6.7, smartphone: 60.3, tablet: 17.4 },
    "MIYAGI": { name: "宮城県", pc: 46.2, phone: 10.4, smartphone: 68.7, tablet: 23.4 },
    "AKITA": { name: "秋田県", pc: 34.6, phone: 8.9, smartphone: 62.0, tablet: 17.8 },
    "YAMAGATA": { name: "山形県", pc: 38.7, phone: 8.1, smartphone: 70.0, tablet: 20.5 },
    "FUKUSHIMA": { name: "福島県", pc: 40.0, phone: 10.1, smartphone: 70.7, tablet: 22.9 },
    "IBARAKI": { name: "茨城県", pc: 42.3, phone: 8.2, smartphone: 71.4, tablet: 21.3 },
    "TOCHIGI": { name: "栃木県", pc: 38.7, phone: 9.6, smartphone: 71.7, tablet: 21.7 },
    "GUNMA": { name: "群馬県", pc: 44.4, phone: 8.9, smartphone: 72.1, tablet: 20.6 },
    "SAITAMA": { name: "埼玉県", pc: 47.7, phone: 12.1, smartphone: 75.3, tablet: 24.8 },
    "CHIBA": { name: "千葉県", pc: 46.1, phone: 5.7, smartphone: 75.8, tablet: 25.9 },
    "TOKYO": { name: "東京都", pc: 60.0, phone: 9.6, smartphone: 80.0, tablet: 33.9 },
    "KANAGAWA": { name: "神奈川県", pc: 56.2, phone: 9.0, smartphone: 81.0, tablet: 32.4 },
    "NIIGATA": { name: "新潟県", pc: 33.5, phone: 8.4, smartphone: 70.0, tablet: 19.8 },
    "TOYAMA": { name: "富山県", pc: 44.0, phone: 8.7, smartphone: 71.9, tablet: 21.8 },
    "ISHIKAWA": { name: "石川県", pc: 46.1, phone: 7.4, smartphone: 73.7, tablet: 24.8 },
    "HUKUI": { name: "福井県", pc: 40.8, phone: 9.8, smartphone: 70.7, tablet: 24.2 },
    "YAMANASHI": { name: "山梨県", pc: 45.2, phone: 7.5, smartphone: 70.9, tablet: 24.7 },
    "NAGANO": { name: "長野県", pc: 46.5, phone: 7.3, smartphone: 70.5, tablet: 23.5 },
    "GUFU": { name: "岐阜県", pc: 43.6, phone: 10.5, smartphone: 70.4, tablet: 23.0 },
    "SIZUOKA": { name: "静岡県", pc: 46.3, phone: 9.1, smartphone: 73.9, tablet: 23.2 },
    "AICHI": { name: "愛知県", pc: 49.6, phone: 9.7, smartphone: 78.7, tablet: 26.7 },
    "MIE": { name: "三重県", pc: 49.3, phone: 10.9, smartphone: 71.8, tablet: 25.1 },
    "SHIGA": { name: "滋賀県", pc: 44.9, phone: 10.2, smartphone: 73.5, tablet: 21.7 },
    "KYOTO": { name: "京都府", pc: 46.7, phone: 8.6, smartphone: 75.9, tablet: 27.7 },
    "OSAKA": { name: "大阪府", pc: 42.7, phone: 5.0, smartphone: 75.6, tablet: 21.7 },
    "HYOGO": { name: "兵庫県", pc: 54.0, phone: 7.7, smartphone: 79.3, tablet: 32.5 },
    "NARA": { name: "奈良県", pc: 43.9, phone: 9.7, smartphone: 74.7, tablet: 20.4 },
    "WAKAYAMA": { name: "和歌山県", pc: 36.3, phone: 9.7, smartphone: 67.8, tablet: 19.8 },
    "TOTTORI": { name: "鳥取県", pc: 41.1, phone: 7.2, smartphone: 67.5, tablet: 18.1 },
    "SHIMANE": { name: "島根県", pc: 42.7, phone: 11.6, smartphone: 66.7, tablet: 19.9 },
    "OKAYAMA": { name: "岡山県", pc: 46.6, phone: 8.7, smartphone: 72.9, tablet: 23.1 },
    "HIROSHIMA": { name: "広島県", pc: 43.6, phone: 8.3, smartphone: 76.5, tablet: 23.8 },
    "YAMAGUCHI": { name: "山口県", pc: 37.9, phone: 7.6, smartphone: 70.7, tablet: 20.1 },
    "TOKUSHIMA": { name: "徳島県", pc: 40.9, phone: 7.5, smartphone: 67.3, tablet: 19.1 },
    "KAGAWA": { name: "香川県", pc: 39.3, phone: 10.2, smartphone: 69.4, tablet: 19.4 },
    "EHIME": { name: "愛媛県", pc: 35.5, phone: 8.3, smartphone: 66.1, tablet: 21.3 },
    "KOUCHI": { name: "高知県", pc: 40.5, phone: 9.3, smartphone: 67.4, tablet: 19.2 },
    "FUKUOKA": { name: "福岡県", pc: 47.3, phone: 13.6, smartphone: 76.2, tablet: 24.1 },
    "SAGA": { name: "佐賀県", pc: 39.7, phone: 11.2, smartphone: 65.4, tablet: 21.0 },
    "NAGASAKI": { name: "長崎県", pc: 35.5, phone: 11.3, smartphone: 66.6, tablet: 20.8 },
    "KUMAMOTO": { name: "熊本県", pc: 39.8, phone: 13.1, smartphone: 68.2, tablet: 24.8 },
    "OOITA": { name: "大分県", pc: 40.7, phone: 11.0, smartphone: 67.4, tablet: 22.8 },
    "MIYAZAKI": { name: "宮崎県", pc: 32.9, phone: 11.8, smartphone: 66.8, tablet: 18.6 },
    "KAGOSHIMA": { name: "鹿児島県", pc: 35.0, phone: 10.4, smartphone: 68.1, tablet: 22.2 },
    "OKINAWA": { name: "沖縄県", pc: 49.5, phone: 8.7, smartphone: 77.2, tablet: 31.2 }
};

let currentDevice = "smartphone";

const prefNameEl = document.getElementById("pref-name");
const deviceNameEl = document.getElementById("device-name");
const rateEl = document.getElementById("rate");

const deviceNames = {
    pc: "パソコン",
    phone: "携帯電話",
    smartphone: "スマートフォン",
    tablet: "タブレット型端末"
};

function updateMapColors() {
    const deviceValues = {
        smartphone: [],
        pc: [],
        phone: [],
        tablet: []
    };

    for (const id in prefData) {
        deviceValues.smartphone.push(prefData[id].smartphone);
        deviceValues.pc.push(prefData[id].pc);
        deviceValues.phone.push(prefData[id].phone);
        deviceValues.tablet.push(prefData[id].tablet);
    }

    const thresholds = {};

    Object.keys(deviceValues).forEach(device => {
        const arr = deviceValues[device].filter(v => typeof v === 'number').sort((a, b) => a - b);
        const len = arr.length;

        if (len === 0) {
            thresholds[device] = { high: Infinity, middle: Infinity };
            return;
        }
        
        const lowIdx = Math.floor(len / 3);
        const highIdx = Math.floor((len * 2) / 3);

        thresholds[device] = {
            middle: arr[lowIdx],
            high: arr[highIdx]
        };
    });

    const t = thresholds[currentDevice];

    for (const id in prefData) {
        const path = document.getElementById(id);
        if (!path) continue;

        const val = prefData[id][currentDevice];

        path.classList.remove("high", "middle", "low");

        if (t) {
            if (val >= t.high) {
                path.classList.add("high");
            } else if (val >= t.middle) {
                path.classList.add("middle");
            } else {
                path.classList.add("low");
            }
        }
    }
}

function updateInfoCard(prefId) {
    if (prefData[prefId]) {
        const data = prefData[prefId];
        prefNameEl.innerText = data.name;
        deviceNameEl.innerText = deviceNames[currentDevice];
        rateEl.innerText = data[currentDevice] !== undefined ? data[currentDevice] + "%" : "--";
    }
}

const paths = document.querySelectorAll("#japan-map path");
paths.forEach(path => {
    path.addEventListener("click", function() {
        const prefId = this.getAttribute("id");
        if (prefId) {
            updateInfoCard(prefId);
        }
    });
});

document.getElementById("pcBtn").addEventListener("click", () => {
    currentDevice = "pc";
    updateMapColors();
});

document.getElementById("phoneBtn").addEventListener("click", () => {
    currentDevice = "phone";
    updateMapColors();
});

document.getElementById("smartphoneBtn").addEventListener("click", () => {
    currentDevice = "smartphone";
    updateMapColors();
});

document.getElementById("tabletBtn").addEventListener("click", () => {
    currentDevice = "tablet";
    updateMapColors();
});

updateMapColors();

window.addEventListener("DOMContentLoaded", init);