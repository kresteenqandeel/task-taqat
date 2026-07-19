const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');

function displayCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    cartItemsContainer.innerHTML = '';
    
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

    
    cartTotalElement.innerText = totalSum;
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    cart = cart.filter(item => item.id !== id);
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    displayCart();
}

function clearCart() {
    if (confirm("هل أنت متأكد من رغبتك في تفريغ السلة بالكامل؟")) {
        localStorage.removeItem('cart');
        displayCart();
    }
}

document.addEventListener('DOMContentLoaded', displayCart);