var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function n(e,t,n){let r=i.find(e=>e.id===t);if(r===void 0)return`Product does not exist`;if(r.stock===0)return`Product not Available`;if(n<=0||!Number.isInteger(n))return`Invalid Quantity`;if(r.stock<n)return`Only ${r.stock} items Available`;r.stock-=n,e.some(e=>e.id===r.id)?e.forEach(e=>{e.id===r.id&&(e.quantity+=n)}):e.push({id:r.id,name:r.name,category:r.category,price:r.price,quantity:n});let a=document.getElementById(`empty-cart`);a&&a.classList.add(`hidden`)}function r(e,t){let n=e.find(e=>e.id===t);if(n===void 0)return`Product does not exist`;i.forEach(e=>e.id==t?e.stock+=n.quantity:null);let r=e.findIndex(e=>e.id===t);e.splice(r,1);let a=document.getElementById(`empty-cart`);e.length===0&&a.classList.remove(`hidden`)}var i,a,o,s=e((()=>{i=[{id:102,name:`Phone`,price:25e3,stock:10,category:`Electronics`},{id:104,name:`Watch`,price:5e3,stock:15,category:`Fashion`},{id:101,name:`Laptop`,price:55e3,stock:5,category:`Electronics`},{id:103,name:`Shoes`,price:3e3,stock:20,category:`Fashion`},{id:105,name:`Headphones`,price:2e3,stock:8,category:`Electronics`}],a=[{id:101,link:`https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500`},{id:102,link:`https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500`},{id:103,link:`https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500`},{id:104,link:`https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500`},{id:105,link:`https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500`}],o=[]}));function c(e){let t=document.getElementById(`subtotal`),n=document.getElementById(`discount`),r=e.reduce((e,t)=>e+t.price*t.quantity,0),i=r-r*.1,a=document.getElementById(`grand-total`);return t.innerText=r.toLocaleString(),n.innerText=r>=1e4?`- ₹${r*.1}`:0,a.innerText=`₹${i.toLocaleString()}`,i}var l=e((()=>{}));t((()=>{s(),l();var e=document.getElementById(`category-filter`),t=document.getElementById(`products-container`),u=i.map(e=>{let t=a.find(t=>t.id===e.id);return{...e,...t}}),d=u.filter(e=>e.category.toLowerCase()===`electronics`),f=u.filter(e=>e.category.toLowerCase()===`fashion`);function p(e){t.innerHTML=``,e.forEach(e=>{t.innerHTML+=`
        <div class="max-w-xs bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <img class="w-full h-48 object-cover" src="${e.link}" alt="${e.name}Img" />
          <div class="p-4 space-y-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">${e.category}</span>
            <h3 class="text-lg font-bold text-gray-900">${e.name}</h3>
            <p class="text-lg font-bold text-blue-600">${e.price}</p>
            <p class="text-sm ${e.stock===0?`text-red`:`text-emerald`}-600">${e.stock===0?`Product Unavailable`:e.stock}</p>
            <button
             class="w-full mt-2 py-2 px-4 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold rounded-lg transition"
             data-id = ${e.id}
              ${e.stock===0?`disabled`:``}>
              Add to Cart
            </button>
          </div>
        </div>
        `})}p(u);var m=document.getElementById(`sort-products`);e.addEventListener(`change`,e=>{m.value=``,e.target.value.toLowerCase()===`all`&&p(u),e.target.value.toLowerCase()===`electronic`&&p(d),e.target.value.toLowerCase()===`fashion`&&p(f)});var h={allProducts:u,electronicProducts:d,fashionProducts:f};m.addEventListener(`change`,t=>{t.target.value.toLowerCase()===`low-high`&&p(h[e.value.toLowerCase()+`Products`].toSorted((e,t)=>e.price-t.price)),t.target.value.toLowerCase()===`high-low`&&p(h[e.value.toLowerCase()+`Products`].toSorted((e,t)=>t.price-e.price))});var g=document.getElementById(`cart-container`);function _(e){g.innerHTML=``,document.getElementById(`cart-count`).innerText=e.reduce((e,t)=>e+t.quantity,0),document.getElementById(`cart-items-count`).innerText=e.reduce((e,t)=>e+t.quantity,0),e.forEach(e=>{g.innerHTML+=`
    <tr class="border-b hover:bg-gray-50">
    <td class="p-4">
    <div class="flex items-center gap-3">
    <span class="font-medium text-gray-800">
    ${e.name}
    </span>
    </div>
    </td>
    <td class="p-4 text-gray-600">₹${e.price}</td>
    <td class="p-4">
    <span class="px-3 py-1 bg-gray-100 rounded-lg"> ${e.quantity} </span>
                  </td>
                  <td class="p-4 font-medium text-gray-800">${e.price*e.quantity}</td>
                  <td class="p-4">
                    <button
                    class="text-red-500 hover:text-red-700 font-medium cursor-pointer"
                    data-id="${e.id}"
                    >
                    Remove
                    </button>
                    </td>
                    </tr>
                    `})}var v=document.getElementById(`checkout-btn`),y=document.getElementById(`invoice-container`);function b(e,t){e(t),y.innerHTML=y.innerHTML=t.map(e=>`
  <tr class="border-b">
    <td class="py-4 font-medium">${e.name}</td>
    <td class="py-4">${e.quantity}</td>
    <td class="py-4">₹${e.price}</td>
    <td class="py-4 font-semibold">
      ₹${e.price*e.quantity}
    </td>
  </tr>
`).join(``)}var x=document.getElementById(`cheapest-product`),S=document.getElementById(`cheapest-price`),C=document.getElementById(`expensive-product`),w=document.getElementById(`expensive-price`),T=document.getElementById(`stock-status`);function E(e){if(e.length===0){S.innerText=`₹0`,x.innerText=`--`,w.innerText=`₹0`,C.innerText=`--`,T.innerText=`Empty Cart`;return}let t=e.reduce((e,t)=>e.price<t.price?e:t,e[0]),n=e.reduce((e,t)=>e.price>t.price?e:t,e[0]);S.innerText=`₹${t.price}`,x.innerText=t.name,w.innerText=`₹${n.price}`,C.innerText=n.name,T.innerText=e.length}var D=document.getElementById(`top-products`);function O(e){D.innerHTML=e.toSorted((e,t)=>t.price-e.price).slice(0,3).map((e,t)=>`
    <div class="border rounded-xl p-5">
      <p class="text-sm text-gray-500">Rank #${t+1}</p>

      <h3 class="text-lg font-bold mt-2">${e.name}</h3>

      <p class="text-blue-600 font-semibold mt-2">
        ₹${e.price}
      </p>

      <p class="text-sm text-gray-500 mt-1">
        Stock: ${e.stock}
      </p>
    </div>
  `).join(``)}O(i),v.addEventListener(`click`,e=>{b(c,o)}),t.addEventListener(`click`,e=>{if(e.target.tagName!==`BUTTON`)return;let t=Number(e.target.dataset.id);n(o,t,1),_(o),c(o),E(o)}),g.addEventListener(`click`,e=>{if(e.target.tagName!==`BUTTON`)return;let t=Number(e.target.dataset.id);o.findIndex(e=>e.id===t)!==-1&&(r(o,t),_(o),c(o),E(o))}),_(o),console.log(o),console.log(i)}))(),s(),l();