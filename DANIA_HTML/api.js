document.addEventListener("DOMContentLoaded",function(){
    const productContainer = document.getElementById("product-container")

    fetch('https://opensky-network.org/api/states/all')
    .then(reponse=>reponse.json())
    .then(products=>{
        console.log(products)
        products.forEach(product=>{
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML=`
            <div class="product-image">
                <img src="${product.image}" alt="">
            </div>
            <h2 class="product-tittle">${product.title}</h2>
            <p class="product-price">${product.price}</p>
            </div> `
            productContainer.appendChild(productCard)

        });
    })
    .catch(error=>
    {
        console.error('Error',error)
        productContainer.innerHTML='Error: No estan disponibles los productos'
   })
})