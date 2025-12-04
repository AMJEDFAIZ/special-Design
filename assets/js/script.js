


// ************************************خاص بايقونة الاعدادات*********************************
// toggle spin class on settings icon
// لجعل ايقونة الاعدادات تدور عند الضغط عليها
document.querySelector(".toggel-settings .setting").onclick = function () {
    // toggle class fa-spin  for no stop rotation
    this.classList.toggle("fa-spin");
    // toggle class open  to show and hide settings box
    // افتح او اغلق صندوق الاعدادات
    document.querySelector(".settings-box").classList.toggle("open");
};



// ***************************************لتغيير الالوان**************************************
// switch colors
// لتغيير الالوان
const colorsLi = document.querySelectorAll(".colors-list li"); 
// loop on all list items
// حلقة على جميع عناصر القائمة
colorsLi.forEach(li => {
    // اضافة حدث عند الضغط على اي عنصر من عناصر القائمة
    li.addEventListener("click", (e) => {
        //    تغيير اللون الرئيسي للصفحة
        document.documentElement.style.setProperty('--main-color', e.target.dataset.color);
        //    تخزين اللون المختار في التخزين المحلي
        localStorage.setItem("color_option", e.target.dataset.color);
        //    ازالة الكلاس الاكتف من جميع العناصر
        e.target.parentElement.querySelectorAll(".active").forEach(element => {
            // ازالة الكلاس الاكتف
            element.classList.remove("active");
        });
        //    اضافة الكلاس الاكتف للعنصر المختار
        e.target.classList.add("active");
    });
});


// *******************************لتخزين الالوان**************************************

// check if there is a color in local storage
// للتحقق اذا كان هناك لون مخزن في التخزين المحلي
let mainColor = localStorage.getItem("color_option");
// اذا كان هناك لون مخزن في التخزين المحلي نقوم بتعيينه كلون رئيسي للصفحة
if (mainColor !== null) {
    // تعيين اللون الرئيسي للصفحة
    document.documentElement.style.setProperty('--main-color', localStorage.getItem("color_option")); // او mainColor
    
    
    // فحص اذا كان هناك لون مخزن في التخزين المحلي لتحديد العنصر الذي يحمل هذا اللون
    // ازالة الكلاس الاكتف من جميع العناصر
    document.querySelectorAll(".colors-list li").forEach(element => {
        element.classList.remove("active");
    });

    // اضافة الكلاس الاكتف للعنصر الذي يطابق اللون المخزن في التخزين المحلي
    document.querySelector(`.colors-list li[data-color="${mainColor}"]`).classList.add("active");
}










// *********************************************************************
// 1 — إعدادات الخلفية العشوائية
// *********************************************************************

// خيار الخلفية الافتراضي
let backgroundOption = true;

// التخزين المحلي لمعرفة آخر اختيار للمستخدم
let backgroundLocalItem = localStorage.getItem("background_option");

// متغير حفظ الـ interval
let backgroundInterval;

// عند وجود قيمة مخزنة، نقوم باسترجاعها
if (backgroundLocalItem !== null) {

    // تحويل القيمة من نص إلى Boolean
    backgroundOption = (backgroundLocalItem === "true");

    // إزالة active من جميع العناصر
    document.querySelectorAll(".random-backgrounds span").forEach(span => {
        span.classList.remove("active");
    });

    // تحديد العنصر الصحيح
    if (backgroundOption === true) {
        document.querySelector(".random-backgrounds .yes").classList.add("active");
    } else {
        document.querySelector(".random-backgrounds .no").classList.add("active");
    }
}

// *********************************************************************
//                            2 — عناصر التحكم بالتشغيل والإيقاف  
// *********************************************************************

const randomBackEl = document.querySelectorAll(".random-backgrounds span");

randomBackEl.forEach(span => {
    span.addEventListener("click", (e) => {

        // إزالة active من الجميع
        e.target.parentElement.querySelectorAll(".active").forEach(el => {
            el.classList.remove("active");
        });

        // إضافة active للعنصر المختار
        e.target.classList.add("active");

        // YES → تشغيل الخلفية
        if (e.target.dataset.background === "yes") {

            backgroundOption = true;

            // تخزين القيمة كنص
            localStorage.setItem("background_option", "true");

            // تشغيل الخلفيات — بعد حذف أي interval سابق
            clearInterval(backgroundInterval);
            randomizeImgs();

        } else {
            // NO → إيقاف الخلفية
            backgroundOption = false;

            localStorage.setItem("background_option", "false");

            // إيقاف أي تغيير
            clearInterval(backgroundInterval);
        }

    });
});

// *********************************************************************
// 3 — دالة تغيير الخلفيات
// *********************************************************************

let LandingPage = document.querySelector(".landing-page");
let imagesArray = ["bg5.jpeg", "bg4.jpg", "bg3.jpg", "bg2.jpeg", "bg1.jpeg"];

function randomizeImgs() {

    // لا تعمل إلا إذا الخيار مفعل
    if (backgroundOption === true) {

        // إيقاف أي interval قديم
        clearInterval(backgroundInterval);

        // بدء خلفية متحركة جديدة
        backgroundInterval = setInterval(() => {

            let randomNumber = Math.floor(Math.random() * imagesArray.length);

            LandingPage.style.backgroundImage =
                'url("../assets/img/' + imagesArray[randomNumber] + '")';

        }, 1000); // كل 8 ثواني
    }
}

// *********************************************************************
// 4 — تشغيل الخلفية عند تحميل الصفحة إذا كانت YES
// *********************************************************************

if (backgroundOption === true) {
    randomizeImgs();
}

















// ***********************************************************************



// select skills selector


let ourskills = document.querySelector(".skills");
//  ايقاف الشريط اذا كنت في اعلى الصفحة 
window.onscroll= function (){

let skillsOffsetTop = ourskills.offsetTop;

let skillsOuterHeight = ourskills.offsetHeight;

// مقاس الشاشه الفعلية 

let  windowHeigth = this.innerWidth;

let windowScrollTop = this.pageYOffset;


if (windowScrollTop > (skillsOffsetTop + skillsOuterHeight - windowHeigth)){


let allSkills = document.querySelectorAll(".skill-box .skill-progress span");


allSkills.forEach(skill => {

skill.style.width = skill.dataset.progress;



});


}

};
