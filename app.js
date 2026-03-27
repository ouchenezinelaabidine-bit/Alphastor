// ==========================================
// المنتجات الافتراضية (تظهر إذا لم يكن الملف موجوداً)
// ==========================================

const defaultProducts = [
    { id: 1, nameAr: "فيتامين د3 5000", nameEn: "Vitamin D3 5000", price: 3, image: "images/product-1.jpg" },
    { id: 2, nameAr: "فيتامين د3 10000", nameEn: "Vitamin D3 10000", price: 3, image: "images/product-2.jpg" },
    { id: 3, nameAr: "فيتامين د3 50000", nameEn: "Vitamin D3 50000", price: 3, image: "images/product-3.jpg" },
    { id: 4, nameAr: "فيتامين ك 2", nameEn: "Vitamin K2", price: 3, image: "images/product-4.jpg" },
    { id: 5, nameAr: "اوميغا 3", nameEn: "Omega 3", price: 7.5, image: "images/product-5.jpg" },
    { id: 6, nameAr: "فيتامين ب", nameEn: "B complex", price: 6.5, image: "images/product-6.jpg" },
    { id: 7, nameAr: "سكر ستيفيا", nameEn: "stevia", price: 5, image: "images/product-7.jpg" },
    { id: 8, nameAr: "ستون فري", nameEn: "Stone Free", price: 6, image: "images/product-8.jpg" },
    { id: 9, nameAr: "خميرة الأرز", nameEn: "Red Yeast Rice", price: 6, image: "images/product-9.jpg" },
    { id: 10, nameAr: "اتش تي بي 5", nameEn: "5-HTP", price: 6, image: "images/product-10.jpg" },
    { id: 11, nameAr: "حمض الاسيد", nameEn: "Uric Acid Cleanse", price: 6, image: "images/product-11.jpg" },
    { id: 12, nameAr: "منظف القولون", nameEn: "Colon Clenz", price: 6.5, image: "images/product-12.jpg" },
    { id: 13, nameAr: "بروبايتك", nameEn: "Probiotics", price: 2, image: "images/product-13.jpg" },
    { id: 14, nameAr: "غليسين", nameEn: "Glycine", price: 5, image: "images/product-14.jpg" },
    { id: 15, nameAr: "فيتامين د3+ك2", nameEn: "Vitamin D3+K2", price: 6, image: "images/product-15.jpg" },
    { id: 16, nameAr: "DHEA", nameEn: "DHEA", price: 6, image: "images/product-16.jpg" },
    { id: 17, nameAr: "DIM", nameEn: "DIM", price: 6.5, image: "images/product-17.jpg" },
    { id: 18, nameAr: "ميلاتونين", nameEn: "Melatonin", price: 3, image: "images/product-18.jpg" },
    { id: 19, nameAr: "غليسين", nameEn: "Glycine", price: 4, image: "images/product-19.jpg" },
    { id: 20, nameAr: "NAC", nameEn: "NAC", price: 5.5, image: "images/product-20.jpg" },
    { id: 21, nameAr: "مستكة صمغ", nameEn: "Mastic Gum", price: 5, image: "images/product-21.jpg" },
    { id: 22, nameAr: "حمض جاما امينوبوتيريك", nameEn: "GABA", price: 5, image: "images/product-22.jpg" },
    { id: 23, nameAr: "صمغ النحل", nameEn: "Propolis", price: 6.5, image: "images/product-23.jpg" },
    { id: 24, nameAr: "NAC ديتوكس", nameEn: "NAC Detox Regulators", price: 11.5, image: "images/product-24.jpg" },
    { id: 25, nameAr: "الجنكة", nameEn: "Ginkgo", price: 6, image: "images/product-25.jpg" },
    { id: 26, nameAr: "غوتو كولا", nameEn: "GOTU KOLA", price: 5, image: "images/product-26.jpg" },
    { id: 27, nameAr: "جذور القراص", nameEn: "Stinging Nettle Root", price: 4.5, image: "images/product-27.jpg" },
    { id: 28, nameAr: "مكمل للعينين", nameEn: "Eye Formula Plus", price: 8, image: "images/product-28.jpg" },
    { id: 29, nameAr: "مزيل سموم الكبد", nameEn: "Liver Detox support", price: 9, image: "images/product-29.jpg" },
    { id: 30, nameAr: "حمض توروديكسكوليك", nameEn: "TUDCA", price: 11, image: "images/product-30.jpg" },
    { id: 31, nameAr: "الحليب الشوكي", nameEn: "Milk Thistle Extract", price: 7, image: "images/product-31.jpg" },
    { id: 32, nameAr: "غلوتاثيون", nameEn: "Glutathione", price: 11, image: "images/product-32.jpg" },
    { id: 33, nameAr: "بربرين", nameEn: "BERBERINE", price: 8, image: "images/product-33.jpg" },
    { id: 34, nameAr: "بروبايتك", nameEn: "Probiotic", price: 8, image: "images/product-34.jpg" },
    { id: 35, nameAr: "منعش الكبد", nameEn: "Liver Refresh", price: 8, image: "images/product-35.jpg" },
    { id: 36, nameAr: "جمنيما سيلفستر", nameEn: "GYMNEMA SYLVESTRE", price: 6.5, image: "images/product-36.jpg" },
    { id: 37, nameAr: "انستول", nameEn: "Myo D-Chiro Inositol", price: 10.5, image: "images/product-37.jpg" },
    { id: 38, nameAr: "فيتامين ك 1", nameEn: "K1", price: 4, image: "images/product-38.jpg" },
    { id: 39, nameAr: "ريزارفاتور", nameEn: "Resveratrol Complex", price: 5.5, image: "images/product-39.jpg" },
    { id: 40, nameAr: "بوتاسيوم ستريت", nameEn: "Potassium Citrate", price: 5, image: "images/product-40.jpg" },
    { id: 41, nameAr: "سيلينيوم", nameEn: "Super Selenium Complex", price: 6, image: "images/product-41.jpg" },
    { id: 42, nameAr: "البلميط المنشاري", nameEn: "SAW Palmetto", price: 8, image: "images/product-42.jpg" },
    { id: 43, nameAr: "حبوب الشاي الاخضر", nameEn: "Green Tea Extract", price: 5, image: "images/product-43.jpg" },
    { id: 44, nameAr: "كروميوم", nameEn: "Chromium Picolinat", price: 5, image: "images/product-44.jpg" },
    { id: 45, nameAr: "كروميوم", nameEn: "Chromium GTF Chelat", price: 5, image: "images/product-45.jpg" },
    { id: 46, nameAr: "فيتامين ب 6", nameEn: "Vitamin B6", price: 5, image: "images/product-46.jpg" },
    { id: 47, nameAr: "مكمل الشعر و البشرةو الأظافر", nameEn: "HAIR SKIN NALIS", price: 7, image: "images/product-47.jpg" },
    { id: 48, nameAr: "بيوتين", nameEn: "Betaine HCI", price: 7, image: "images/product-48.jpg" },
    { id: 49, nameAr: "منظف القولون بالالياف", nameEn: "FIBER CLEANSE", price: 6, image: "images/product-49.jpg" },
    { id: 50, nameAr: "الماكا السوداء", nameEn: "BLACK MACA", price: 7.5, image: "images/product-50.jpg" },
    { id: 51, nameAr: "فيتامين أ", nameEn: "Vitamin A", price: 4, image: "images/product-51.jpg" },
    { id: 52, nameAr: "DMG", nameEn: "DMG", price: 5, image: "images/product-52.jpg" },
    { id: 53, nameAr: "DGL", nameEn: "DGL", price: 6, image: "images/product-53.jpg" },
    { id: 54, nameAr: "جذر عرق السوس", nameEn: "Licoricr Root", price: 4, image: "images/product-54.jpg" },
    { id: 55, nameAr: "كالسيوم", nameEn: "CCM Calcium", price: 6, image: "images/product-55.jpg" },
    { id: 56, nameAr: "Horsetail", nameEn: "Horsetail", price: 5, image: "images/product-56.jpg" },
    { id: 57, nameAr: "Activated Charcoal", nameEn: "Activated Charcoal", price: 5, image: "images/product-57.jpg" },
    { id: 58, nameAr: "ارجينين", nameEn: "L-Arginine", price: 6, image: "images/product-58.jpg" },
    { id: 59, nameAr: "Lion's Mane", nameEn: "Lion's Mane", price: 7, image: "images/product-59.jpg" },
    { id: 60, nameAr: "مكمل انزيما الهاضمة الاساسية", nameEn: "Digest Basic", price: 8, image: "images/product-60.jpg" },
    { id: 61, nameAr: "مستخلص لحاء الصفصاف الأبيض", nameEn: "White Willow Bark Extract", price: 5, image: "images/product-61.jpg" },
    { id: 62, nameAr: "إنزيم مضاد للغازات", nameEn: "Anti-Gas Enzyme", price: 5, image: "images/product-62.jpg" },
    { id: 63, nameAr: "زنك كارنوسين", nameEn: "Zinc Carnosine", price: 9, image: "images/product-63.jpg" },
    { id: 64, nameAr: "زنك كوبر", nameEn: "Zinc Copper", price: 6, image: "images/product-64.jpg" },
    { id: 65, nameAr: "ماغنيسيوم شاليت", nameEn: "Magnesium Chelate", price: 5, image: "images/product-65.jpg" },
    { id: 66, nameAr: "ماغنيسيوم جليسينيت", nameEn: "Magnesium Glycinate", price: 3, image: "images/product-66.jpg" },
    { id: 67, nameAr: "ماغنيسيوم ماليت", nameEn: "Magnesium MALAT", price: 3, image: "images/product-67.jpg" },
    { id: 68, nameAr: "ماغنيسيوم سيتريت", nameEn: "Magnesium Citrate", price: 3, image: "images/product-68.jpg" },
    { id: 69, nameAr: "زنك بيكولينات", nameEn: "Zinc Picolinate", price: 3.5, image: "images/product-69.jpg" },
    { id: 70, nameAr: "فولات", nameEn: "Optimized Folate", price: 6.5, image: "images/product-70.jpg" },
    { id: 71, nameAr: "جذر الروديولا الوردية", nameEn: "Rhodiola Rosea Root", price: 6, image: "images/product-71.jpg" },
    { id: 72, nameAr: "كولاجين", nameEn: "Collagen UP", price: 9, image: "images/product-72.jpg" },
    { id: 73, nameAr: "كولاجين", nameEn: "Collagen PEPTIDES", price: 9, image: "images/product-73.jpg" },
    { id: 74, nameAr: "حليب الماعز لعمر سنتين", nameEn: "GOTA MILK", price: 10, image: "images/product-74.jpg" },
    { id: 75, nameAr: "حليب الماعتز لعمر من 0-12 شهر", nameEn: "GOTA MILK", price: 13, image: "images/product-75.jpg" },
    { id: 76, nameAr: "سبرولينا", nameEn: "Spirulina", price: 5, image: "images/product-76.jpg" },
    { id: 77, nameAr: "مورينغا", nameEn: "Moringa", price: 5, image: "images/product-77.jpg" },
    { id: 78, nameAr: "كركومين", nameEn: "Curcumine", price: 5, image: "images/product-78.jpg" },
    { id: 79, nameAr: "كركومين", nameEn: "Curcumine", price: 3, image: "images/product-79.jpg" },
    { id: 80, nameAr: "فيتامين ك2", nameEn: "Vitamin K2 MK", price: 7, image: "images/product-80.jpg" },
    { id: 81, nameAr: "دانداليون", nameEn: "Dandelion", price: 5.5, image: "images/product-81.jpg" },
    { id: 82, nameAr: "FH PRO for Men", nameEn: "FH PRO for Men", price: 37, image: "images/product-82.jpg" },
    { id: 83, nameAr: "FH PRO for women", nameEn: "FH PRO for women", price: 37, image: "images/product-83.jpg" },
    { id: 84, nameAr: "MotilityBoost for Men", nameEn: "MotilityBoost for Men", price: 13, image: "images/product-84.jpg" },
    { id: 85, nameAr: "FertilAid Multiviramin for Men", nameEn: "FertilAid Multiviramin for Men", price: 17, image: "images/product-85.jpg" },
    { id: 86, nameAr: "CountBoost for Men", nameEn: "CountBoost for Men", price: 13, image: "images/product-86.jpg" },
    { id: 87, nameAr: "FertilAid Multiviramin women", nameEn: "FertilAid Multiviramin women", price: 17, image: "images/product-87.jpg" },
    { id: 88, nameAr: "فيتامين كود", nameEn: "Vitamin CODE", price: 8, image: "images/product-88.jpg" },
    { id: 89, nameAr: "حمض ألفا ليوبيك", nameEn: "Alpha-Lipoic Acid", price: 7, image: "images/product-89.jpg" },
    { id: 90, nameAr: "حبوب خل التفاح العضوي", nameEn: "Apple Cider vinegar", price: 6.5, image: "images/product-90.jpg" },
    { id: 91, nameAr: "خل التفاح العضوي", nameEn: "Apple Cider vinegar", price: 2.5, image: "images/product-91.jpg" },
    { id: 92, nameAr: "سوبر أنزيم", nameEn: "Super Enzymes", price: 6, image: "images/product-92.jpg" },
    { id: 93, nameAr: "Two-Per-dey", nameEn: "Two-Per-dey", price: 6.5, image: "images/product-93.jpg" },
    { id: 94, nameAr: "HEMA-PLEX", nameEn: "HEMA-PLEX Iron", price: 6, image: "images/product-94.jpg" },
    { id: 95, nameAr: "فالوريان", nameEn: "Valerian", price: 6, image: "images/product-95.jpg" },
    { id: 96, nameAr: "روتين", nameEn: "RUTIN", price: 6, image: "images/product-96.jpg" },
    { id: 97, nameAr: "Male Fertility Support", nameEn: "Male Fertility Support", price: 33, image: "images/product-97.jpg" },
    { id: 98, nameAr: "زيت الثوم", nameEn: "Garlic Oil", price: 3, image: "images/product-98.jpg" },
    { id: 99, nameAr: "مكمل الغدة الدرقية", nameEn: "THYROID SUPPORT", price: 6.5, image: "images/product-99.jpg" },
    { id: 100, nameAr: "Male Fertility Support", nameEn: "Male Fertility Support", price: 12, image: "images/product-100.jpg" },
    { id: 101, nameAr: "فيتامين س", nameEn: "Vitamin C", price: 5.5, image: "images/product-101.jpg" },
    { id: 102, nameAr: "حمض الفوليك", nameEn: "Folic Acid", price: 5.5, image: "images/product-102.jpg" },
    { id: 103, nameAr: "Passion Flower", nameEn: "Passion Flower", price: 5, image: "images/product-103.jpg" },
    { id: 104, nameAr: "مكمل الأذن", nameEn: "Ear Essentials", price: 8, image: "images/product-104.jpg" },
    { id: 105, nameAr: "مكمل المفاصل", nameEn: "JOINT HEALTH", price: 6, image: "images/product-105.jpg" },
    { id: 106, nameAr: "مكمل البروستات", nameEn: "Prostate Support", price: 6, image: "images/product-106.jpg" },
    { id: 107, nameAr: "ماغنيسيوم توريت +", nameEn: "Magnesium Taurate+", price: 6, image: "images/product-107.jpg" },
    { id: 108, nameAr: "ماغنيسيوم توريت", nameEn: "Magnesium Taurate", price: 3, image: "images/product-108.jpg" },
    { id: 109, nameAr: "ماغنيسيوم و بوتاسيوم", nameEn: "Magnesium Potassiom", price: 3, image: "images/product-109.jpg" },
    { id: 110, nameAr: "ارثي فلكس", nameEn: "Arthri-Flex", price: 9.5, image: "images/product-110.jpg" },
    { id: 111, nameAr: "MSM", nameEn: "MSM", price: 6.5, image: "images/product-111.jpg" },
    { id: 112, nameAr: "Cat's Claw", nameEn: "Cat's Claw", price: 5, image: "images/product-112.jpg" },
    { id: 113, nameAr: "بورون", nameEn: "BORON", price: 5.5, image: "images/product-113.jpg" },
    { id: 114, nameAr: "طحين جوز الهند", nameEn: "Coconut Flour", price: 3, image: "images/product-114.jpg" },
    { id: 115, nameAr: "قشور السيليوم", nameEn: "Isabgol", price: 2.5, image: "images/product-115.jpg" },
    { id: 116, nameAr: "طحين اللوز", nameEn: "Almond Flour", price: 3.5, image: "images/product-116.jpg" },
    { id: 117, nameAr: "ملح الهملايا", nameEn: "Himalaya Salt", price: 1, image: "images/product-117.jpg" },
    { id: 118, nameAr: "الصمغ العربي", nameEn: "Gum Arabic", price: 1.5, image: "images/product-118.jpg" },
    { id: 119, nameAr: "خبز الكيتو", nameEn: "Keto Bread", price: 1, image: "images/product-119.jpg" },
    { id: 120, nameAr: "زيت الزيتون", nameEn: "Olive Oil", price: 2, image: "images/product-120.jpg" },
    { id: 121, nameAr: "ملح كبريتات المغنيسيوم", nameEn: "Epsom Salt", price: 3, image: "images/product-121.jpg" },
    { id: 122, nameAr: "دي مانوز", nameEn: "D-Mannose", price: 6, image: "images/product-122.jpg" },
    { id: 123, nameAr: "جرافيولا", nameEn: "Graviola", price: 5, image: "images/product-123.jpg" },
    { id: 124, nameAr: "طارد السوائل", nameEn: "Water out", price: 6.5, image: "images/product-124.jpg" },
    { id: 125, nameAr: "مكمل تركيز الأطفال", nameEn: "Kids Focus", price: 8, image: "images/product-125.jpg" },
    { id: 126, nameAr: "اوميغا3 مع الحبة السوداء", nameEn: "Omega3 Black seed oil", price: 11.5, image: "images/product-126.jpg" },
    { id: 127, nameAr: "الحبة السوداء", nameEn: "Black Seed", price: 5, image: "images/product-127.jpg" },
    { id: 128, nameAr: "زيت السمك", nameEn: "Fish Oil", price: 10.5, image: "images/product-128.jpg" },
    { id: 129, nameAr: "زنك", nameEn: "Zinc", price: 6, image: "images/product-129.jpg" },
    { id: 130, nameAr: "فيتامين ب 6 سائل", nameEn: "Vitamin B-6 liquid", price: 7, image: "images/product-130.jpg" },
    { id: 131, nameAr: "Kid-e-Mem", nameEn: "Kid-e-Mem", price: 8, image: "images/product-131.jpg" },
    { id: 132, nameAr: "بروبولس", nameEn: "Propolis Plus", price: 6, image: "images/product-132.jpg" },
    { id: 133, nameAr: "فيتامسن س سائل", nameEn: "Vitamin C liquid", price: 6, image: "images/product-133.jpg" },
    { id: 134, nameAr: "فالوريان", nameEn: "Valeruan Root", price: 6.5, image: "images/product-134.jpg" },
    { id: 135, nameAr: "Liquid Kelp", nameEn: "Liquid Kelp", price: 6, image: "images/product-135.jpg" },
    { id: 136, nameAr: "Formula3 Cough Syrup", nameEn: "Formula3 Cough Syrup", price: 7, image: "images/product-136.jpg" },
    { id: 137, nameAr: "فيتامين د3+ك2 سائل", nameEn: "D3+K2 Liquid", price: 7, image: "images/product-137.jpg" },
    { id: 138, nameAr: "اوميغا سائل", nameEn: "Ultimate omega liquid", price: 33, image: "images/product-138.jpg" },
    { id: 139, nameAr: "ثيروسين", nameEn: "L-tYROSINE", price: 5.5, image: "images/product-139.jpg" },
    { id: 140, nameAr: "بذور العنب", nameEn: "Grape Seed Extract", price: 6.5, image: "images/product-140.jpg" },
    { id: 141, nameAr: "ماتشا", nameEn: "MATCHA", price: 7, image: "images/product-141.jpg" }
];

// دالة لجلب المنتجات من الملف أو استخدام الافتراضية
function getProducts() {
    try {
        delete require.cache[require.resolve('./data/products.js')];
        const fileProducts = require('./data/products.js');
        // دمج المنتجات الافتراضية مع الملف (الملف يأخذ الأولوية)
        if (fileProducts && fileProducts.length > 0) {
            return fileProducts;
        }
    } catch (err) {
        console.log('Using default products');
    }
    return defaultProducts;
}

// ==========================================
// المتغيرات العامة
// ==========================================

let currentLang = 'ar';
let selectedBranchPhone = null;
let selectedBranchName = null;
const productQuantities = {};
let cart = [];
let products = [];

// ==========================================
// الدوال الرئيسية
// ==========================================

function init() {
    products = getProducts();
    products.forEach(p => productQuantities[p.id] = 1);
    renderProducts(products);
    document.getElementById('totalProducts').textContent = products.length + '+';
}

function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');

    if (items.length === 0) {
        grid.innerHTML = '';
        noResults.classList.add('show');
        return;
    }

    noResults.classList.remove('show');

    grid.innerHTML = items.map(product => `
        <div class="product-card" data-id="${product.id}" data-name="${product.nameAr.toLowerCase()} ${product.nameEn.toLowerCase()}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.nameAr}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'fas fa-capsules\'></i>';">
            </div>
            <div class="product-info">
                <h3 class="product-name">${currentLang === 'ar' ? product.nameAr : product.nameEn}</h3>
                <span class="product-name-en">${currentLang === 'ar' ? product.nameEn : product.nameAr}</span>
                <div class="product-price">
                    ${product.price}
                    <span class="currency" data-ar="ر.ع" data-en="OMR">ر.ع</span>
                </div>
                <div class="quantity-selector">
                    <button class="qty-btn" onclick="updateProductQty(${product.id}, -1)">-</button>
                    <span class="qty-display" id="qty-${product.id}">1</span>
                    <button class="qty-btn" onclick="updateProductQty(${product.id}, 1)">+</button>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})" id="btn-${product.id}">
                    <i class="fas fa-cart-plus"></i>
                    <span data-ar="أضف للسلة" data-en="Add to Cart">أضف للسلة</span>
                </button>
            </div>
        </div>
    `).join('');
}

function updateProductQty(productId, change) {
    const newQty = productQuantities[productId] + change;
    if (newQty >= 1 && newQty <= 99) {
        productQuantities[productId] = newQty;
        const qtyDisplay = document.getElementById(`qty-${productId}`);
        if (qtyDisplay) {
            qtyDisplay.textContent = newQty;
        }
    }
}

function searchProducts(query) {
    const searchTerm = query.toLowerCase().trim();
    const filtered = products.filter(product => 
        product.nameAr.toLowerCase().includes(searchTerm) ||
        product.nameEn.toLowerCase().includes(searchTerm) ||
        product.id.toString().includes(searchTerm)
    );
    renderProducts(filtered);
}

function setLanguage(lang) {
    currentLang = lang;
    document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.getElementById('btn-ar').classList.toggle('active', lang === 'ar');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.placeholder = searchInput.getAttribute(`data-placeholder-${lang}`);
    }
    updateLanguage();
    renderProducts(products);
    updateCartModal();
}

function updateLanguage() {
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
        if (el.tagName === 'INPUT') {
            const placeholder = el.getAttribute(`data-placeholder-${currentLang}`);
            if (placeholder) el.placeholder = placeholder;
        } else {
            const text = el.getAttribute(`data-${currentLang}`);
            if (text) el.textContent = text;
        }
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const qty = productQuantities[productId];
    const existingItem = cart.find(i => i.id === productId);
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }
    productQuantities[productId] = 1;
    const qtyDisplay = document.getElementById(`qty-${productId}`);
    if (qtyDisplay) qtyDisplay.textContent = 1;
    const btn = document.getElementById(`btn-${productId}`);
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> <span>' + (currentLang === 'ar' ? 'تمت الإضافة' : 'Added') + '</span>';
        btn.classList.add('added');
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('added');
        }, 1500);
    }
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    if (!cartCount) return;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => cartCount.style.transform = 'scale(1)', 200);
    updateCartModal();
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    const body = document.body;
    if (modal.classList.contains('active')) {
        modal.classList.remove('active');
        body.style.overflow = '';
    } else {
        modal.classList.add('active');
        body.style.overflow = 'hidden';
        updateCartModal();
    }
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p data-ar="السلة فارغة" data-en="Cart is empty">السلة فارغة</p>
            </div>
        `;
        const submitBtn = document.getElementById('submitBtn');
        if (submitBtn) submitBtn.disabled = true;
        updateLanguage();
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartItems.innerHTML = `
        ${cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${currentLang === 'ar' ? item.nameAr : item.nameEn}</h4>
                    <p>${item.price} ر.ع × ${item.quantity} = ${(item.price * item.quantity).toFixed(1)} ر.ع</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="font-weight: 700; min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('')}
        <div class="cart-total">
            <span data-ar="الإجمالي:" data-en="Total:">الإجمالي:</span>
            <span>${total.toFixed(1)} ر.ع</span>
        </div>
    `;
    checkSubmitButton();
    updateLanguage();
}

function selectBranch(radio) {
    selectedBranchPhone = radio.getAttribute('data-phone');
    const branchNameEl = radio.closest('.branch-option').querySelector('.branch-name');
    selectedBranchName = branchNameEl ? branchNameEl.textContent : '';
    checkSubmitButton();
}

function checkSubmitButton() {
    const submitBtn = document.getElementById('submitBtn');
    if (!submitBtn) return;
    const isValid = cart.length > 0 && selectedBranchPhone;
    submitBtn.disabled = !isValid;
}

function submitOrder() {
    if (!selectedBranchPhone) {
        alert(currentLang === 'ar' ? 'الرجاء اختيار الفرع' : 'Please select a branch');
        return;
    }
    let message = `*طلب جديد من مكملات ألفا*%0A%0A`;
    message += `*الفرع:* ${selectedBranchName}%0A%0A`;
    message += `*الطلبات:*%0A`;
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const itemName = currentLang === 'ar' ? item.nameAr : item.nameEn;
        message += `- ${itemName}%0A`;
        message += `  السعر: ${item.price} ر.ع | الكمية: ${item.quantity} | المجموع: ${itemTotal.toFixed(1)} ر.ع%0A%0A`;
    });
    message += `*الإجمالي الكلي:* ${total.toFixed(1)} ر.ع`;
    let cleanNumber = selectedBranchPhone.replace(/^00/, '');
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
    const modal = document.getElementById('cartModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
    const successMsg = document.getElementById('successMessage');
    if (successMsg) successMsg.classList.add('active');
    setTimeout(() => {
        cart = [];
        document.querySelectorAll('input[name="branch"]').forEach(r => r.checked = false);
        selectedBranchPhone = null;
        selectedBranchName = null;
        updateCartUI();
        if (successMsg) successMsg.classList.remove('active');
    }, 3000);
}

document.addEventListener('DOMContentLoaded', function() {
    init();
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.addEventListener('click', function(e) {
            if (e.target === this) toggleCart();
        });
    }
});