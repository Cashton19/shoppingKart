var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function n(e,t,n){let r=i.find(e=>e.id===t);if(r===void 0)return`Product does not exist`;if(r.stock===0)return`Product not Available`;if(n<=0||!Number.isInteger(n))return`Invalid Quantity`;if(r.stock<n)return`Only ${r.stock} items Available`;r.stock-=n,e.some(e=>e.id===r.id)?e.forEach(e=>{e.id===r.id&&(e.quantity+=n)}):e.push({id:r.id,name:r.name,category:r.category,price:r.price,quantity:n});let a=document.getElementById(`empty-cart`);a&&a.classList.add(`hidden`)}function r(e,t){let n=e.find(e=>e.id===t);if(n===void 0)return`Product does not exist`;i.forEach(e=>e.id==t?e.stock+=n.quantity:null);let r=e.findIndex(e=>e.id===t);e.splice(r,1);let a=document.getElementById(`empty-cart`);e.length===0&&a.classList.remove(`hidden`)}var i,a,o,s=e((()=>{i=[{id:102,name:`Phone`,price:25e3,stock:10,category:`Electronics`},{id:104,name:`Watch`,price:5e3,stock:15,category:`Fashion`},{id:101,name:`Laptop`,price:55e3,stock:5,category:`Electronics`},{id:103,name:`Shoes`,price:3e3,stock:20,category:`Fashion`},{id:105,name:`Headphones`,price:2e3,stock:8,category:`Electronics`}],a=[{id:101,link:`https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500`},{id:102,link:`https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500`},{id:103,link:`https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500`},{id:104,link:`https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500`},{id:105,link:`https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500`}],o=[]}));t((()=>{s(),document.getElementById(`cart-count`).innerText=o.reduce((e,t)=>e+t.quantity,0);var e=document.getElementById(`category-filter`),t=document.getElementById(`products-container`),c=i.map(e=>{let t=a.find(t=>t.id===e.id);return{...e,...t}}),l=c.filter(e=>e.category.toLowerCase()===`electronics`),u=c.filter(e=>e.category.toLowerCase()===`fashion`);function d(e){t.innerHTML=``,e.forEach(e=>{t.innerHTML+=`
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
        `})}d(c);var f=document.getElementById(`sort-products`);e.addEventListener(`change`,e=>{f.value=``,e.target.value.toLowerCase()===`all`&&d(c),e.target.value.toLowerCase()===`electronic`&&d(l),e.target.value.toLowerCase()===`fashion`&&d(u)});var p={allProducts:c,electronicProducts:l,fashionProducts:u};f.addEventListener(`change`,t=>{t.target.value.toLowerCase()===`low-high`&&d(p[e.value.toLowerCase()+`Products`].toSorted((e,t)=>e.price-t.price)),t.target.value.toLowerCase()===`high-low`&&d(p[e.value.toLowerCase()+`Products`].toSorted((e,t)=>t.price-e.price))});var m=document.getElementById(`cart-container`);function h(e){m.innerHTML=``,e.forEach(e=>{m.innerHTML+=`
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
                    `})}t.addEventListener(`click`,e=>{if(e.target.tagName!==`BUTTON`)return;let t=Number(e.target.dataset.id);n(o,t,1),h(o)}),m.addEventListener(`click`,e=>{if(e.target.tagName!==`BUTTON`)return;let t=Number(e.target.dataset.id);o.findIndex(e=>e.id===t)!==-1&&(r(o,t),h(o))}),h(o),console.log(o),console.log(i)}))(),s();