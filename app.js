const products = [
    {id: 1, name: 'shirt', price: 1500},
    {id: 2, name: 'pants', price: 2500},
    {id: 3, name: 'shoes', price: 3000},
    {id:41, name: 'luggage', price: 2000},
];
let cart = [];
function renderProducts(){
    const container = document.getElementById('products');
    container.innerHTML = '';
    products.forEach(function(product){
        container.innerHTML += '<div class="bg-gray-800 rounded-xl p-4 text-center"><h3 class= "font-bold mb-2">' + product.name + '</h3><p class="text-green-400 mb-3">' + product.price + 'DA</p><button onclick="addToCart(' + product.id + ')" class="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg w-full">Add basket</button></div>';
    });
}
function addToCart(id) {
    const product = products.find(function(p){ return p.id === id;});
    cart.push(product);
    renderCart();
}
function renderCart() {
    const container = document.getElementById('cart');
    const total = document.getElementById('total');
    container.innerHTML = '';
    cart.forEach(function(item){
    container.innerHTML += '<div class="flex justify-between py-2 border-b border-gray-700"><span>' + item.name + '</span><span>' + 'DA</span></div>';
});
   total.textContent = cart.reduce(function(sum, item){ return sum + item.price; }, 0);  
}
renderProducts();