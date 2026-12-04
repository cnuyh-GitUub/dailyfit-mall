// ===================================================
// 1. 상품 데이터 (실습용 가상 데이터)
//    measure: 실측 사이즈(cm) / model: 모델 착용 정보
//    sizeReview: 사이즈 후기 요약 / exchangeFree: 사이즈 교환 무료 여부
// ===================================================
const PRODUCTS = [
  {
    id: "denim", category: "하의", brand: "데일리핏 스탠다드", name: "와이드 데님 팬츠",
    price: 49900, discount: 20, rating: 4.6, reviews: 128, shape: "pants", color: "#4A6A9A",
    sizes: [{ size: "S", stock: "있음" }, { size: "M", stock: "있음" }, { size: "L", stock: "품절 임박" }],
    measure: { cols: ["허리", "허벅지", "밑위", "총장"], rows: { S: [72, 31, 28, 100], M: [76, 32.5, 29, 101], L: [80, 34, 30, 102] } },
    model: { height: 168, weight: 54, size: "M" },
    sizeReview: { count: 128, small: 62, fit: 31, large: 7,
      similar: [
        { body: "165cm · 55kg", bought: "M", text: "허리가 살짝 작아요. 평소 M인데 L도 괜찮았을 듯해요." },
        { body: "168cm · 53kg", bought: "M", text: "길이는 딱 좋고 허리는 조금 타이트해요." },
        { body: "162cm · 52kg", bought: "L", text: "한 치수 크게 샀더니 편하게 맞아요." }
      ] },
    exchangeFree: true
  },
  {
    id: "tee", category: "상의", brand: "데일리핏 스탠다드", name: "베이직 반팔 티셔츠",
    price: 19900, discount: 10, rating: 4.7, reviews: 312, shape: "tee", color: "#F4F1EA",
    sizes: [{ size: "S", stock: "있음" }, { size: "M", stock: "있음" }, { size: "L", stock: "있음" }],
    measure: { cols: ["어깨", "가슴", "총장"], rows: { S: [44, 50, 66], M: [46, 53, 68], L: [48, 56, 70] } },
    model: null,
    sizeReview: { count: 96, small: 12, fit: 80, large: 8, similar: [] },
    exchangeFree: true
  },
  {
    id: "shirt", category: "상의", brand: "데일리핏", name: "오버핏 린넨 셔츠",
    price: 39900, discount: 15, rating: 4.5, reviews: 64, shape: "shirt", color: "#D9E2EC",
    sizes: [{ size: "M", stock: "있음" }, { size: "L", stock: "있음" }],
    measure: null, model: { height: 172, weight: 56, size: "M" },
    sizeReview: { count: 14, small: 20, fit: 70, large: 10, similar: [] },
    exchangeFree: true
  },
  {
    id: "cardigan", category: "아우터", brand: "데일리핏", name: "울 블렌드 니트 가디건",
    price: 59900, discount: 25, rating: 4.8, reviews: 87, shape: "cardigan", color: "#B9A48A",
    sizes: [{ size: "FREE", stock: "있음" }],
    measure: { cols: ["어깨", "가슴", "총장"], rows: { FREE: [50, 58, 64] } }, model: { height: 166, weight: 50, size: "FREE" },
    sizeReview: { count: 87, small: 5, fit: 85, large: 10, similar: [] },
    exchangeFree: false
  },
  {
    id: "skirt", category: "하의", brand: "데일리핏", name: "코튼 롱 스커트",
    price: 34900, discount: 0, rating: 4.4, reviews: 41, shape: "skirt", color: "#2F3A2F",
    sizes: [{ size: "S", stock: "있음" }, { size: "M", stock: "품절" }],
    measure: null, model: null,
    sizeReview: { count: 41, small: 30, fit: 60, large: 10, similar: [] },
    exchangeFree: true
  },
  {
    id: "bag", category: "가방", brand: "데일리핏 데일리", name: "캔버스 숄더백",
    price: 29900, discount: 30, rating: 4.6, reviews: 205, shape: "bag", color: "#E3D7C1",
    sizes: [{ size: "ONE SIZE", stock: "있음" }],
    measure: null, model: null, sizeReview: null,
    exchangeFree: false
  }
];

// 상품 이미지 (사진 대신 단순한 그림)
function productImage(p, w) {
  const paths = {
    pants: '<path d="M30 10 H120 L128 60 L148 210 H86 L75 80 L64 210 H2 L22 60 Z"/>',
    tee: '<path d="M50 15 L65 8 H85 L100 15 L140 40 L122 66 L105 55 V205 H45 V55 L28 66 L10 40 Z"/>',
    shirt: '<path d="M50 15 L65 8 H85 L100 15 L138 45 L124 70 L106 58 V208 H44 V58 L26 70 L12 45 Z"/><path d="M75 12 V208" stroke="rgba(0,0,0,0.25)" stroke-width="2" fill="none"/>',
    cardigan: '<path d="M48 12 L66 6 H84 L102 12 L132 40 L146 190 L128 194 L112 70 V205 H38 V70 L22 194 L4 190 L18 40 Z"/><path d="M75 10 V205" stroke="rgba(0,0,0,0.3)" stroke-width="3" fill="none"/>',
    skirt: '<path d="M48 18 H102 L138 205 H12 Z"/>',
    bag: '<path d="M25 80 H125 L132 200 H18 Z"/><path d="M50 80 C50 30 100 30 100 80" stroke="#8A7A60" stroke-width="7" fill="none"/>'
  };
  return `<svg width="${w}" height="${Math.round(w * 220 / 150)}" viewBox="0 0 150 220" fill="${p.color}" stroke="rgba(0,0,0,0.12)" aria-label="${p.name} 이미지">${paths[p.shape]}</svg>`;
}

