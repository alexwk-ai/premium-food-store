const produkContainer = document.getElementById('produk-container');

const produkData = {

makanan:[

{
img:'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200',
name:'Big Burger Deluxe',
price:'Rp 35.000'
},

{
img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200',
name:'Italian Pizza',
price:'Rp 55.000'
},

{
img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200',
name:'Premium Steak',
price:'Rp 75.000'
},

{
img:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200',
name:'Special Fried Rice',
price:'Rp 30.000'
},

{
img:'https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200',
name:'Roasted Chicken',
price:'Rp 45.000'
},

{
img:'https://images.unsplash.com/photo-1512058564366-c9e3c5c6e3d8?q=80&w=1200',
name:'Beef Rendang',
price:'Rp 50.000'
}

],

minuman:[

{
img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1200',
name:'Ice Tea',
price:'Rp 10.000'
},

{
img:'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=1200',
name:'Orange Juice',
price:'Rp 15.000'
},

{
img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200',
name:'Premium Coffee',
price:'Rp 20.000'
},

{
img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1200',
name:'Chocolate Milkshake',
price:'Rp 22.000'
},

{
img:'https://images.unsplash.com/photo-1551024709-8f23befc6c0d?q=80&w=1200',
name:'Hot Tea',
price:'Rp 12.000'
},

{
img:'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200',
name:'Fresh Smoothie',
price:'Rp 18.000'
}

],

dessert:[

{
img:'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1200',
name:'Chocolate Cake',
price:'Rp 25.000'
},

{
img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1200',
name:'Sweet Donuts',
price:'Rp 15.000'
},

{
img:'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=1200',
name:'Ice Cream',
price:'Rp 20.000'
},

{
img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200',
name:'Cupcake',
price:'Rp 17.000'
},

{
img:'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1200',
name:'Brownies',
price:'Rp 23.000'
},

{
img:'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=1200',
name:'Cheesecake',
price:'Rp 28.000'
}

],

promo:[

{
img:'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1200',
name:'Family Package',
price:'Rp 89.000'
},

{
img:'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200',
name:'Weekend Combo',
price:'Rp 69.000'
},

{
img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200',
name:'Discount Meal',
price:'Rp 49.000'
},

{
img:'https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200',
name:'Chicken Combo',
price:'Rp 59.000'
},

{
img:'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200',
name:'Burger Deal',
price:'Rp 39.000'
},

{
img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200',
name:'Pizza Combo',
price:'Rp 79.000'
}

]

};

if(produkContainer){

let kategori = 'makanan';

if(window.location.pathname.includes('minuman')){
kategori = 'minuman';
}

else if(window.location.pathname.includes('dessert')){
kategori = 'dessert';
}

else if(window.location.pathname.includes('promo')){
kategori = 'promo';
}

produkData[kategori].forEach(item => {

const card = document.createElement('div');

card.className = 'card';

card.innerHTML = `

<img src="${item.img}">

<div class="card-content">

<h3>${item.name}</h3>

<p>
Premium delicious menu made with high quality ingredients.
</p>

<div class="price">
${item.price}
</div>

<button class="buy-btn" onclick="buyNow()">
Buy Now
</button>

</div>
`;

produkContainer.appendChild(card);

});

}

function buyNow(){
alert('✅ Product added to cart!');
}