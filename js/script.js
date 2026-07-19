// مصفوفة المنتجات (Array) - تم تعديل المسارات بإضافة النقطة (.images/) لتقرأ بشكل صحيح
const products = [
    { id: "101", name: "سماعات لاسلكية عازلة للصوت", price: 150, image: "./images/image1.jpg" },
    { id: "102", name: "ساعة ذكية رياضية مقاومة للماء", price: 250, image: "./images/image2.jpg" },
    { id: "103", name: "شاحن سريع ذكي 65 واط", price: 30, image: "./images/image3.jpg" },
    { id: "104", name: "لوحة مفاتيح ميكانيكية مضيئة", price: 90, image: "./images/image4.jpg" }
];
const productsListContainer = document.getElementById('products-list');

// عمل Loop لطباعة كروت المنتجات بتنسيق Tailwind
products.forEach(product => {
    // ⚠️ تم تعديل زر onclick ليمرر متغير الصورة كمعامل رابع: '${product.image}'
    const productHTML = `
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center flex flex-col justify-between hover:shadow-md transition duration-300">
            <img src="${product.image}" alt="${product.name}" class="w-full h-44 object-cover rounded-lg mb-4">
            <h3 class="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 h-14 flex items-center justify-center">${product.name}</h3>
            <p class="text-teal-600 font-bold text-xl mb-4">${product.price} دولار</p>
            <div class="flex gap-2 mt-auto">
                <input type="number" id="qty-${product.id}" value="1" min="1" class="w-16 p-2 border border-gray-300 rounded-lg text-center font-medium focus:outline-none focus:border-teal-500">
                <button class="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-3 rounded-lg text-sm transition duration-200" 
                        onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">إضافة للسلة</button>
            </div>
        </div>
    `;
    productsListContainer.innerHTML += productHTML;
});

// دالة إضافة العناصر للـ Local Storage - تستقبل الآن الـ image أيضاً
function addToCart(id, name, price, image) {
    const quantityInput = document.getElementById(`qty-${id}`);
    const quantity = parseInt(quantityInput.value);

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingProduct = cart.find(item => item.id === id);
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        // ⚠️ تم إضافة خاصية image هنا لحفظها في الـ LocalStorage بنجاح
        cart.push({ id, name, price, image, quantity });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`تم إضافة ${name} إلى السلة بنجاح! 🎉`);
}