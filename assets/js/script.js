
const menuOpen = document.querySelector("#menu-open");
const menuClose = document.querySelector("#menu-close");
const mobileMenu = document.querySelector("#mobile-menu");

menuOpen.addEventListener("click", () => {

  mobileMenu.classList.remove("hidden");
  menuOpen.classList.add("hidden");
  menuClose.classList.remove("hidden");

});

menuClose.addEventListener("click", () => {

  mobileMenu.classList.add("hidden");
  menuOpen.classList.remove("hidden");
  menuClose.classList.add("hidden");

});



const progress = document.getElementById("progress");

function updateProgress() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  const percent = maxScroll > 0
    ? (scrollTop / maxScroll) * 100
    : 0;

  progress.style.width = `${percent}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

updateProgress();



//زبان  


document.addEventListener("DOMContentLoaded", () => {

  // دسکتاپ
  const desktopButton = document.getElementById("language-button");
  const desktopMenu = document.getElementById("language-menu");
  const desktopLabel = document.getElementById("language-label");

  const desktopArrowDown = document.getElementById("language-arrow-down");
  const desktopArrowUp = document.getElementById("language-arrow-up");

  // موبایل
  const mobileButton = document.getElementById("language-button-mobile");
  const mobileMenu = document.getElementById("language-menu-mobile");
  const mobileLabel = document.getElementById("language-label-mobile");

  const mobileArrowDown = document.getElementById("language-arrow-mobile-down");
  const mobileArrowUp = document.getElementById("language-arrow-mobile-up");

  // دکمه‌های انتخاب زبان
  const languageButtons = document.querySelectorAll("[data-language]");

  // نمایش فلش پایین
  function showArrowDown(down, up) {
    down?.classList.remove("hidden");
    up?.classList.add("hidden");
  }

  // نمایش فلش بالا
  function showArrowUp(down, up) {
    down?.classList.add("hidden");
    up?.classList.remove("hidden");
  }

  // بستن منوی دسکتاپ
  function closeDesktopMenu() {
    desktopMenu?.classList.add("hidden");
    showArrowDown(desktopArrowDown, desktopArrowUp);
  }

  // بستن منوی موبایل
  function closeMobileMenu() {
    mobileMenu?.classList.add("hidden");
    showArrowDown(mobileArrowDown, mobileArrowUp);
  }

  // کلیک روی دکمه زبان دسکتاپ
  desktopButton?.addEventListener("click", () => {

    const isClosed = desktopMenu.classList.contains("hidden");

    if (isClosed) {
      desktopMenu.classList.remove("hidden");
      showArrowUp(desktopArrowDown, desktopArrowUp);
    } else {
      closeDesktopMenu();
    }

    closeMobileMenu();

  });

  // کلیک روی دکمه زبان موبایل
  mobileButton?.addEventListener("click", () => {

    const isClosed = mobileMenu.classList.contains("hidden");

    if (isClosed) {
      mobileMenu.classList.remove("hidden");
      showArrowUp(mobileArrowDown, mobileArrowUp);
    } else {
      closeMobileMenu();
    }

    closeDesktopMenu();

  });

  // انتخاب زبان و ذخیره آن
  function setLanguage(language) {

    localStorage.setItem("selectedLanguage", language);

    if (language === "fa") {
      window.location.href = "index.html";
    }

    if (language === "en") {
      window.location.href = "index_english.html";
    }

  }

  // کلیک روی گزینه‌های زبان
  languageButtons.forEach(button => {

    button.addEventListener("click", () => {

      const language = button.dataset.language;

      setLanguage(language);

    });

  });

  // خواندن زبان ذخیره‌شده
  const savedLanguage =
    localStorage.getItem("selectedLanguage") || "fa";

  // نمایش زبان در هر دو دکمه
  if (desktopLabel) {
    desktopLabel.textContent = savedLanguage.toUpperCase();
  }

  if (mobileLabel) {
    mobileLabel.textContent = savedLanguage.toUpperCase();
  }

});









// کد محتوای هیرو سکشن
const cookies = [
  {
    english: "Classic NY",
    persian: "نیویورکی کلاسیک",
    description: "لبه‌ی ترد، مغز نرم و تکه‌های درشت شکلات تلخ",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۴۰,۰۰۰",
    garnish: "بدون گارنیش",
    image: "assets/img/classic-cookie.webp",
    background: "assets/img/classic-plate.webp",
    color: "#f6d29c"
  },
  {
    english: "Double Chocolate",
    persian: "دبل چاکلت",
    description: "خمیر کاکائوی تیره با تکه‌های شکلات که وسطش آب می‌شود",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۲۰,۰۰۰",
    garnish: "بدون گارنیش",
    image: "assets/img//darkchoc-cookie.webp",
    background: "assets/img/darkchoc-plate.webp",
    color: "#b99aff"
  },
  {
    english: "Blackberry",
    persian: "تمشک",
    description: "مربای تمشک سیاه در خمیر وانیلی و کره‌ای",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۰۰,۰۰۰",
    garnish: "گارنیش میوه",
    image: "assets/img/blackberry-cookie.webp",
    background: "assets/img/blackberry-plate.webp",
    color: "#ec91bb"
  },
  {
    english: "Pistachio",
    persian: "پسته‌ای",
    description: "کرم پسته روی خمیر کره‌ای با پسته‌ی خردشده",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۳۰,۰۰۰",
    garnish: "گارنیش کرمی",
    image: "assets/img/pistachio-cookie.webp",
    background: "assets/img/pistachio-plate.webp",
    color: "#d6df76"
  },
  {
    english: "Lotus Biscoff",
    persian: "لوتوس",
    description: " کرم لوتوس روی خمیر کره‌ای با یک تکه بیسکویت لوتوس",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۱۰,۰۰۰",
    garnish: "گارنیش کرمی",
    image: "assets/img/lotus-cookie.webp",
    background: "assets/img/lotus-plate.webp",
    color: "#f2b067"
  },
  {
    english: "Nutella",
    persian: "نوتلا",
    description: "قلب نوتلا، رگه‌های کارامل و چیپس شکلات",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۴۰,۰۰۰",
    garnish: "گارنیش کرمی",
    image: "assets/img/nutella-cookie.webp",
    background: "assets/img/nutella-plate.webp",
    color: "#f2b067"
  },
  {
    english: "Raspberry",
    persian: "رز بری",
    description: "رزبری ترش و شیرین با شکلات سفید روی خمیر کره‌ای",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۱۹۰,۰۰۰",
    garnish: "گارنیش میوه",
    image: "assets/img/raspberry-cookie.webp",
    background: "assets/img/raspberry-plate.webp",
    color: "#ec91bb"
  },
  {
    english: "Tiramisu Double Choc",
    persian: "دبل چاکلت تیرامیسو",
    description: "خمیر دبل چاکلت با کرم ماسکارپونه، قهوه و پودر کاکائو",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۶۰,۰۰۰",
    garnish: "گارنیش کرمی",
    image: "assets/img/tiramisu-cookie.webp",
    background: "assets/img/tiramisu-plate.webp",
    color: "#d5c4b5"
  },
  {
    english: "NY Nutella Pistachio",
    persian: "نیویورکی نوتلا و پسته",
    description: "کوکی نیویورکی با مغز نوتلا و کرم پسته",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۳۰,۰۰۰",
    garnish: "گارنیش کرمی",
    image: "assets/img/nutpista-cookie.webp",
    background: "assets/img/nutpista-plate.webp",
    color: "#d6df76"
  },
  {
    english: "Marshmallow",
    persian: "مارشمالو",
    description: "خمیر شکلاتی با مارشمالوی برشته",
    weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
    preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
    price: "۲۱۰,۰۰۰",
    garnish: "بدون گارنیش",
    image: "assets/img/marshmallow-cookie.webp",
    background: "assets/img/marshmallow-plate.webp",
    color: "#f6b6d2"
  }
];
let currentIndex = 0;

const SLIDE_INTERVAL = 7000;
let autoSlideTimer;
let renderToken = 0;

const cookieImage = document.getElementById("cookieImage");
const cookieSection = document.getElementById("cookieSection");

const cookieTabs = document.querySelectorAll(".cookie-tab");

// هماهنگ کردن ظاهر دکمه‌های منو
function updateActiveTab() {
  cookieTabs.forEach(button => {
    const isActive = Number(button.dataset.cookie) === currentIndex;

    button.classList.toggle("bg-[#fff1df]", isActive);
    button.classList.toggle("text-[#28180d]", isActive);
    button.classList.toggle("border-[#fff1df]", isActive);

    button.classList.toggle("bg-transparent", !isActive);
    button.classList.toggle("text-[#f5e9d8]", !isActive);
    button.classList.toggle("border-white/15", !isActive);
  });
}

// نمایش کوکی انتخاب‌شده
function showCookie() {
  const index = currentIndex;
  const cookie = cookies[index];
  const token = ++renderToken;

  cookieImage.classList.add("cookie-exit");

  setTimeout(() => {
    // جلوگیری از اجرای نمایش قدیمی هنگام کلیک سریع
    if (token !== renderToken) return;

    document.getElementById("cookieEnglish").innerText = cookie.english;

    document.getElementById("cookieNumber").innerText =
      `${new Intl.NumberFormat("fa-IR").format(index + 1)} / ${new Intl.NumberFormat("fa-IR").format(cookies.length)}`;

    document.getElementById("cookieTitle").innerText = cookie.persian;

    document.getElementById("cookieDescription").innerText =
      cookie.description;

    document.getElementById("cookiePrice").innerText = cookie.price;

    cookieImage.src = cookie.image;

    cookieSection.style.backgroundImage =
      `url('${cookie.background}')`;

    document.getElementById("heroSubtitle").style.color =
      cookie.color;

    updateActiveTab();

    cookieImage.classList.remove("cookie-exit");
    cookieImage.classList.add("cookie-enter");

    setTimeout(() => {
      cookieImage.classList.remove("cookie-enter");
    }, 800);

  }, 400);
}

// تنظیم مجدد تایمر
function resetAutoSlide() {
  clearTimeout(autoSlideTimer);

  autoSlideTimer = setTimeout(() => {
    nextCookie();
  }, SLIDE_INTERVAL);
}

// کوکی بعدی
function nextCookie() {
  currentIndex = (currentIndex + 1) % cookies.length;

  showCookie();
  resetAutoSlide();
}

// کوکی قبلی
function prevCookie() {
  currentIndex =
    (currentIndex - 1 + cookies.length) % cookies.length;

  showCookie();
  resetAutoSlide();
}

// کلیک روی دکمه‌های منوی کوکی‌ها
cookieTabs.forEach(button => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.cookie);

    if (!Number.isInteger(index) || index < 0 || index >= cookies.length) {
      return;
    }

    currentIndex = index;

    // تغییر فوری دکمه فعال
    updateActiveTab();

    // نمایش مستقیم کوکی انتخاب‌شده
    showCookie();

    // شروع دوباره تایمر ۱۰ ثانیه‌ای
    resetAutoSlide();
  });
});

// نمایش اولیه
showCookie();
updateActiveTab();
resetAutoSlide();









// فیلتر کردن 

const products = [

    {
        id: 1,
        category: "no-garnish",
        name: "نیویورکی کلاسیک",
        englishName: "Classic NY",
        badge: "بدون گارنیش",
        color: "text-pink-300",
        plate: "assets/img/classic-plate.webp",
        image: "assets/img/classic-cookie.webp",
        alt: "Classic Cookie",
        taste: "لبه‌ی ترد، مغز نرم و تکه‌های درشت شکلات تلخ",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۴۰,۰۰۰"
    },

    {
        id: 2,
        category: "no-garnish",
        name: "دبل چاکلت",
        englishName: "Double Chocolate",
        badge: "بدون گارنیش",
        color: "text-pink-300",
        plate: "assets/img/darkchoc-plate.webp",
        image: "assets/img/darkchoc-cookie.webp",
        alt: "Chocolate Cookie",
        taste: "خمیر کاکائوی تیره با تکه‌های شکلات که وسطش آب می‌شود",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۲۰,۰۰۰"
    },

    {
        id: 3,
        category: "fruit",
        name: "تمشک",
        englishName: "Blackberry",
        badge: "گارنیش میوه",
        color: "text-pink-300",
        plate: "assets/img/blackberry-plate.webp",
        image: "assets/img/blackberry-cookie.webp",
        alt: "Blackberry Cookie",
        taste: "کوکی وانیلی با عطر طبیعی وانیل",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۰۰,۰۰۰"
    },

    {
        id: 4,
        category: "kermi",
        name: "پسته‌ای",
        englishName: "Pistachio",
        badge: "گارنیش کرمی",
        color: "text-[#d6df76]",
        plate: "assets/img/pistachio-plate.webp",
        image: "assets/img/pistachio-cookie.webp",
        alt: "Pistachio Cookie",
        taste: "کرم پسته روی خمیر کره‌ای با پسته‌ی خردشده",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۳۰,۰۰۰"
    },

    {
        id: 5,
        category: "kermi",
        name: "لوتوس",
        englishName: "Lotus Biscoff",
        badge: "گارنیش کرمی",
        color: "text-[#f2b067]",
        plate: "assets/img/lotus-plate.webp",
        image: "assets/img/lotus-cookie.webp",
        alt: "Lotus Cookie",
        taste: "کوکی کره‌ای با مغز گردوی تازه",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۱۰,۰۰۰"
    },

    {
        id: 6,
        category: "kermi",
        name: "نوتلا",
        englishName: "Nutella",
        badge: "گارنیش کرمی",
        color: "text-[#f2b067]",
        plate: "assets/img/nutella-plate.webp",
        image: "assets/img/nutella-cookie.webp",
        alt: "Nutella Cookie",
        taste: "قلب نوتلا، رگه‌های کارامل و چیپس شکلات",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۴۰,۰۰۰"
    },

    {
        id: 7,
        category: "fruit",
        name: "رزبری",
        englishName: "Raspberry",
        badge: "گارنیش میوه",
        color: "text-pink-400",
        plate: "assets/img/raspberry-plate.webp",
        image: "assets/img/raspberry-cookie.webp",
        alt: "Raspberry Cookie",
        taste: "رزبری ترش و شیرین با شکلات سفید روی خمیر کره‌ای",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۱۹۰,۰۰۰"
    },

    {
        id: 8,
        category: "kermi",
        name: "دبل چاکلت تیرامیسو",
        englishName: "Tiramisu Double Choc",
        badge: "گارنیش کرمی",
        color: "text-[#d5c4b5]",
        plate: "assets/img/tiramisu-plate.webp",
        image: "assets/img/tiramisu-cookie.webp",
        alt: "Tiramisu Cookie",
        taste: "کوکی پسته‌ای با مغز پسته تازه",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۶۰,۰۰۰"
    },

    {
        id: 9,
        category: "kermi",
        name: "نیویورکی نوتلا و پسته",
        englishName: "NY Nutella Pistachio",
        badge: "گارنیش کرمی",
        color: "text-[#d6df76]",
        plate: "assets/img/nutpista-plate.webp",
        image: "assets/img/nutpista-cookie.webp",
        alt: "Nutella Pistachio Cookie",
        taste: "کوکی بلوبری با میوه‌های جنگلی",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۳۰,۰۰۰"
    },

    {
        id: 10,
        category: "no-garnish",
        name: "مارشمالو",
        englishName: "Marshmallow",
        badge: "بدون گارنیش",
        color: "text-pink-200",
        plate: "assets/img/marshmallow-plate.webp",
        image: "assets/img/marshmallow-cookie.webp",
        alt: "Marshmallow Cookie",
        taste: "خمیر شکلاتی با مارشمالوی برشته",
        weight: "حدود ۱۰۰ تا ۱۲۰ گرم با گارنیش",
        preparation: "۴ تا ۳۰ عدد: یک روز قبل · بیش از ۳۰ عدد: ۵ روز قبل",
        price: "۲۱۰,۰۰۰"
    }

];


// ----------------------------------
// Elements
// ----------------------------------

const productContainer = document.getElementById("product-container");

const filterButtons = document.querySelectorAll("#filters [data-filter]");


// ----------------------------------
// Render Products
// ----------------------------------

function renderProducts(items) {

    productContainer.innerHTML = "";

    items.forEach(product => {

        const card = document.createElement("article");

        card.className = `
            product-card min-w-0 w-full flex flex-col
            overflow-hidden rounded-[30px]
            bg-[#24170f] border border-[#493326]
        `;

        card.dataset.category = product.category;

        card.innerHTML = `

            <div class="relative flex items-center justify-center
                h-[280px] sm:h-[300px] lg:h-[340px]
                2xl:h-[370px] overflow-hidden
                bg-cover bg-center"
                style="background-image: url('${product.plate}')">

                <span class="absolute top-4 right-4 z-20
                    rounded-full bg-[#35122d] px-4 py-2
                    text-xs sm:text-sm ${product.color}">

                    ${product.badge}

                </span>

                <img
                    src="${product.image}"
                    alt="${product.alt}"
                    class="relative z-10 w-[75%] h-[85%]
                    object-contain drop-shadow-2xl
                    hover:animate-spin
                    hover:[animation-duration:10s]"
                >

            </div>


            <div class="flex flex-1 flex-col gap-5 p-5 sm:p-6">

                <div class="flex flex-wrap items-center
                    justify-between gap-2">

                    <h2 class="text-xl sm:text-2xl
                        text-amber-50 font-bold">

                        ${product.name}

                    </h2>

                    <span class="text-xs sm:text-sm text-[#b8a18c]">

                        ${product.englishName}

                    </span>

                </div>


                <div>

                    <h3 class="text-sm font-bold ${product.color} mb-2">
                        طعم
                    </h3>

                    <p class="text-[#d5c4b5] leading-8 text-sm">
                        ${product.taste}
                    </p>

                </div>


                <div>

                    <h3 class="text-sm font-bold ${product.color} mb-2">
                        وزن
                    </h3>

                    <p class="text-[#d5c4b5] leading-8 text-sm">
                        ${product.weight}
                    </p>

                </div>


                <div>

                    <h3 class="text-sm font-bold ${product.color} mb-2">
                        آماده‌سازی
                    </h3>

                    <p class="text-[#d5c4b5] leading-8 text-sm">
                        ${product.preparation}
                    </p>

                </div>


                <hr class="border-[#493326]">


                <div class="mt-auto flex flex-wrap
                    items-center justify-between gap-3 pt-2">

                    <span class="text-base sm:text-lg
                        font-bold text-amber-50">

                        ${product.price} تومان

                    </span>


                    <button
                        type="button"
                        class="add-btn rounded-full cursor-pointer
                        bg-[#f7c66e] text-[#28180c]
                        px-4 sm:px-5 py-3 text-sm font-bold">

                        افزودن به جعبه

                    </button>

                </div>

            </div>

        `;

        productContainer.appendChild(card);

    });

}


// ----------------------------------
// Filter Products
// ----------------------------------

function filterProducts(category) {

    const filteredProducts = category === "all"

        ? products

        : products.filter(product => {
            return product.category === category;
        });

    renderProducts(filteredProducts);

}


// ----------------------------------
// Filter Button Events
// ----------------------------------

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        // Apply Filter
        filterProducts(category);


        // Reset All Buttons
        filterButtons.forEach(btn => {

            btn.classList.remove(
                "bg-[#f7c66e]",
                "text-[#28180c]",
                "border-[#f7c66e]"
            );

            btn.classList.add("text-[#e8d2b2]");

        });


        // Active Button
        button.classList.add(
            "bg-[#f7c66e]",
            "text-[#28180c]",
            "border-[#f7c66e]"
        );

        button.classList.remove("text-[#e8d2b2]");

    });

});


// ----------------------------------
// Initial Render
// ----------------------------------

renderProducts(products);


// Set Default Active Filter
document.querySelector('[data-filter="all"]').click();
















/*کد جاوا اسکرول*/

const section = document.querySelector("#classic-section");

const whole = document.querySelector("#classic-whole");
const shards = document.querySelectorAll(".cookie-shard");
const chocolates = document.querySelectorAll(".chocolate-piece");

const heading = document.querySelector("#classic-heading");
const details = document.querySelectorAll(".detail-item");
const hint = document.querySelector("#classic-hint");

const clamp = (value, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

const range = (progress, start, end) =>
  clamp((progress - start) / (end - start));

const ease = (value) =>
  value * value * (3 - 2 * value);

const lerp = (a, b, p) =>
  a + (b - a) * p;


// Cookie shard positions
// فاصله کمتر بین تکه‌های کوکی

const shardPositions = [
  { x: -55, y: -45, r: -12 },
  { x: 55, y: -45, r: 12 },
  { x: -55, y: 45, r: 10 },
  { x: 55, y: 45, r: -10 }
];


// Chocolate flying positions
// 10 تکه شکلات با پراکندگی بیشتر

const chocolatePositions = [
  { x: -150, y: -200, r: -35 },
  { x: 160, y: -180, r: 40 },
  { x: -190, y: -40, r: -25 },
  { x: 190, y: 40, r: 35 },
  { x: -150, y: 180, r: 60 },
  { x: 150, y: 190, r: -45 },
  { x: 0, y: -260, r: 25 },
  { x: 220, y: -240, r: -50 },
  { x: -220, y: 230, r: 30 },
  { x: 50, y: 260, r: -30 }
];



// Main animation function
function updateAnimation() {

  const rect = section.getBoundingClientRect();

  const maxScroll = section.offsetHeight - window.innerHeight;

  const progress = clamp(-rect.top / maxScroll);

  // 1. Heading
  const headingProgress = ease(range(progress, 0.05, 0.22));

  heading.style.opacity = 1 - headingProgress;

  heading.style.transform =
    `translateY(${-headingProgress * 50}px)`;


  // 2. Whole cookie
  const wholeProgress = ease(range(progress, 0.16, 0.34));

  whole.style.opacity = 1 - wholeProgress;

  whole.style.transform = `
    translate(-50%, -50%)
    scale(${1 - wholeProgress * 0.25})
  `;


  // 3. Cookie breaks into pieces
  const breakProgress = ease(range(progress, 0.23, 0.52));

  shards.forEach((shard, index) => {

    const position = shardPositions[index];

    const x = position.x * breakProgress;
    const y = position.y * breakProgress;
    const rotation = position.r * breakProgress;

    shard.style.opacity = breakProgress;

    shard.style.transform = `
      translate(-50%, -50%)
      translate(${x}px, ${y}px)
      rotate(${rotation}deg)
    `;

  });


  // 4. Chocolate pieces fly out
  const chocolateProgress = ease(range(progress, 0.32, 0.62));

  chocolates.forEach((piece, index) => {

    const position = chocolatePositions[index];

    const x = position.x * chocolateProgress;
    const y = position.y * chocolateProgress;
    const rotation = position.r * chocolateProgress;

    piece.style.opacity = chocolateProgress;

    piece.style.transform = `
      translate(-50%, -50%)
      translate(${x}px, ${y}px)
      rotate(${rotation}deg)
      scale(${0.4 + chocolateProgress * 0.6})
    `;

  });


  // 5. Product details appear
  const detailsProgress = ease(range(progress, 0.48, 0.72));

  details.forEach((item, index) => {

    item.style.opacity = detailsProgress;

    item.style.transform = `
      translateY(${40 * (1 - detailsProgress)}px)
    `;

  });


  // 6. Everything fades out
  const fadeProgress = ease(range(progress, 0.83, 1));

  const finalOpacity = 1 - fadeProgress;

  heading.style.opacity *= finalOpacity;
  whole.style.opacity *= finalOpacity;

  shards.forEach(piece => {
    piece.style.opacity *= finalOpacity;
  });

  chocolates.forEach(piece => {
    piece.style.opacity *= finalOpacity;
  });

  details.forEach(item => {
    item.style.opacity *= finalOpacity;
  });

  hint.style.opacity = 1 - range(progress, 0, 0.15);

}


// Optimized scroll listener
let ticking = false;

window.addEventListener("scroll", () => {

  if (!ticking) {

    requestAnimationFrame(() => {

      updateAnimation();
      ticking = false;

    });

    ticking = true;
  }

}, { passive: true });

window.addEventListener("resize", updateAnimation);

window.addEventListener("load", updateAnimation);

updateAnimation();







