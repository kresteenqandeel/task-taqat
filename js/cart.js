// استهداف عناصر الواجهة من صفحة HTML
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');

// دالة عرض محتويات السلة وحساب الإجماليات
function displayCart() {
    // جلب البيانات من LocalStorage وتحويلها لمصفوفة كائنات، أو تعيين مصفوفة فارغة إذا كانت فارغة
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // تفريغ الحاوية قبل إعادة الطباعة لتجنب التكرار
    cartItemsContainer.innerHTML = '';
    
    // التحقق مما إذا كانت السلة فارغة
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-10 text-gray-500 font-medium">
                سلة المشتريات فارغة حالياً. اضغط على "العودة للمنتجات" لإضافة بعض السلع!
            </div>
        `;
        cartTotalElement.innerText = '0';
        return;
    }
    
    let totalSum = 0;

    // المرور على عناصر السلة لبناء الصفوف وحساب المجموع الكلي
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalSum += itemTotal;

        const itemHTML = `
            <div class="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
                <div class="flex-1 text-right">
                    <h3 class="font-semibold text-gray-800 text-base sm:text-lg">${item.name}</h3>
                    <p class="text-sm text-gray-500 mt-1">سعر القطعة: ${item.price} دولار</p>
                </div>
                <div class="flex items-center gap-6 justify-between w-full sm:w-auto">
                    <span class="text-gray-700 font-medium">الكمية: <b class="text-slate-900">${item.quantity}</b></span>
                    <span class="text-teal-600 font-bold text-lg min-w-[80px] text-center">${itemTotal} دولار</span>
                    <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-700 font-medium p-1 transition duration-150" title="حذف المنتج">
                        ❌ حذف
                    </button>
                </div>
            </div>
        `;
        cartItemsContainer.innerHTML += itemHTML;
    });

    // تحديث النص الخاص بالإجمالي الكلي في الصفحة
    cartTotalElement.innerText = totalSum;
}

// دالة حذف منتج معين بالاعتماد على الـ ID الخاص به
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // فلترة المصفوفة لاستثناء العنصر المراد حذفه
    cart = cart.filter(item => item.id !== id);
    
    // حفظ التعديلات الجديدة في LocalStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // إعادة تحديث الواجهة مباشرة
    displayCart();
}

// دالة مسح وتفريغ السلة بالكامل
function clearCart() {
    if (confirm("هل أنت متأكد من رغبتك في تفريغ السلة بالكامل؟")) {
        localStorage.removeItem('cart');
        displayCart();
    }
}

// تشغيل الدالة فور تحميل الصفحة لعرض العناصر المخزنة مباشرة
document.addEventListener('DOMContentLoaded', displayCart);