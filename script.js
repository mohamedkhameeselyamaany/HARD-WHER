document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('#search');
    const searchButton = document.querySelector('#search-button');
    const productItems = document.querySelectorAll('.product-item');

    // وظيفة البحث عند الضغط على زر "بحث"
    searchButton.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase(); // الحصول على النص المدخل وتحويله لحروف صغيرة

        productItems.forEach(item => {
            const productName = item.querySelector('h3').textContent.toLowerCase(); // اسم المنتج
            const productDescription = item.querySelector('p').textContent.toLowerCase(); // وصف المنتج

            // إذا كان النص المدخل موجود في الاسم أو الوصف، يتم عرض المنتج
            if (productName.includes(query) || productDescription.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none'; // إخفاء المنتج إذا لم يتطابق مع البحث
            }
        });
    });

    // وظيفة البحث عند الكتابة في شريط البحث
    searchInput.addEventListener('input', (event) => {
        const query = event.target.value.toLowerCase(); // الحصول على النص المدخل وتحويله لحروف صغيرة

        productItems.forEach(item => {
            const productName = item.querySelector('h3').textContent.toLowerCase(); // اسم المنتج
            const productDescription = item.querySelector('p').textContent.toLowerCase(); // وصف المنتج

            // إذا كان النص المدخل موجود في الاسم أو الوصف، يتم عرض المنتج
            if (productName.includes(query) || productDescription.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none'; // إخفاء المنتج إذا لم يتطابق مع البحث
            }
        });
    });
});


//تنسيق صفخه تسجيل الدخول
function validateForm() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    // تحقق من أن اسم المستخدم ليس فارغًا
    if (username === "") {
        alert("يرجى إدخال اسم المستخدم.");
        return false;
    }

    // تحقق من أن كلمة المرور ليست فارغة
    if (password === "") {
        alert("يرجى إدخال كلمة المرور.");
        return false;
    }

    // تحقق من أن كلمة المرور على الأقل 6 أحرف
    if (password.length < 6) {
        alert("كلمة المرور يجب أن تكون على الأقل 6 أحرف.");
        return false;
    }

    // إذا كانت المدخلات صحيحة، يمكن إرسال النموذج
    alert("تم تسجيل الدخول بنجاح!");
    return true; // إذا كان التحقق ناجحًا
}
