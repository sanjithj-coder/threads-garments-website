// THREADS demo storefront data. Replace sample products and image URLs with the real catalogue.
const products = [
  {id:"linen-shirt",name:"Relaxed Linen Shirt",category:"Men",price:1499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85",description:"A breathable everyday shirt with a relaxed fit. Easy to style for workdays and weekends.",sizes:["S","M","L","XL"]},
  {id:"classic-tee",name:"Classic Cotton Tee",category:"Men",price:799,tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",description:"A soft cotton essential designed for comfort and simple everyday styling.",sizes:["S","M","L","XL"]},
  {id:"summer-dress",name:"Soft Summer Dress",category:"Women",price:1899,tag:"NEW",image:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",description:"A light, easy-to-wear dress for relaxed days and special moments.",sizes:["XS","S","M","L"]},
  {id:"everyday-top",name:"Everyday Ribbed Top",category:"Women",price:999,tag:"POPULAR",image:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85",description:"A versatile wardrobe staple with a comfortable feel and clean silhouette.",sizes:["XS","S","M","L"]},
  {id:"kids-hoodie",name:"Mini Weekend Hoodie",category:"Kids",price:1099,tag:"COMFY",image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",description:"A cosy layer made for playtime, family outings and everyday adventures.",sizes:["2Y","4Y","6Y","8Y"]},
  {id:"kids-set",name:"Playday Cotton Set",category:"Kids",price:1299,tag:"NEW",image:"https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=900&q=85",description:"An easy matching set made for comfort and movement throughout the day.",sizes:["2Y","4Y","6Y","8Y"]},
  {id:"overshirt",name:"Textured Overshirt",category:"Men",price:2199,tag:"LIMITED",image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",description:"A versatile layering piece with a neat finish and relaxed shape.",sizes:["S","M","L","XL"]},
  {id:"daily-kurta",name:"Everyday Printed Kurta",category:"Women",price:1599,tag:"FAVOURITE",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e8?auto=format&fit=crop&w=900&q=85",description:"A comfortable printed style that brings a little colour to everyday dressing.",sizes:["S","M","L","XL"]}
];

function productCard(p){
  return `<article class="product-card"><a class="product-image" href="product.html?id=${encodeURIComponent(p.id)}"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></a><div class="product-meta"><h3><a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3><strong>₹${p.price.toLocaleString("en-IN")}</strong></div><p class="product-category">${p.category} · View details ↗</p></article>`;
}
function renderProducts(target,items){
  const el=document.getElementById(target); if(!el)return;
  el.innerHTML=items.map(productCard).join("");
}
renderProducts("featured-products",products.slice(0,4));

const categoryFilter=document.getElementById("category-filter");
const sortFilter=document.getElementById("sort-filter");
if(categoryFilter && sortFilter){
  const params=new URLSearchParams(location.search);
  const requested=params.get("category");
  if(["Men","Women","Kids"].includes(requested)) categoryFilter.value=requested;
  function updateShop(){
    let list=products.filter(p=>categoryFilter.value==="All"||p.category===categoryFilter.value);
    if(sortFilter.value==="low")list.sort((a,b)=>a.price-b.price);
    if(sortFilter.value==="high")list.sort((a,b)=>b.price-a.price);
    renderProducts("all-products",list);
    document.getElementById("shop-title").textContent=categoryFilter.value==="All"?"All products":categoryFilter.value+"'s collection";
    document.getElementById("empty-state").hidden=list.length!==0;
  }
  categoryFilter.addEventListener("change",updateShop);
  sortFilter.addEventListener("change",updateShop);
  updateShop();
}

const detailRoot=document.getElementById("product-detail");
if(detailRoot){
  const id=new URLSearchParams(location.search).get("id");
  const p=products.find(item=>item.id===id);
  if(!p){detailRoot.innerHTML='<div class="not-found"><h2>Product not found</h2><a class="text-link" href="shop.html">Back to shop ↗</a></div>';}
  else{
    document.title=p.name+" — THREADS";
    detailRoot.innerHTML=`<div class="product-detail"><img src="${p.image}" alt="${p.name}"><div><p class="eyebrow">${p.category.toUpperCase()} COLLECTION · ${p.tag}</p><h1>${p.name}</h1><p class="detail-price">₹${p.price.toLocaleString("en-IN")}</p><p class="detail-copy">${p.description}</p><p class="eyebrow" style="margin-top:28px">AVAILABLE SIZES</p><div class="size-row">${p.sizes.map(s=>`<span class="size-chip">${s}</span>`).join("")}</div><a class="btn btn-dark" href="contact.html?product=${encodeURIComponent(p.name)}">Enquire about this product <span>→</span></a><p class="form-note">Contact the team to confirm availability, colours and sizing.</p></div></div>`;
  }
}


const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {

    const productName = new URLSearchParams(location.search).get("product");

    if (productName) {
        document.getElementById("message").value =
            "I would like to know more about: " + productName;
    }

    enquiryForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const data = new FormData(enquiryForm);

        const enquiry = {
            name: data.get("name"),
            email: data.get("email"),
            phone: data.get("phone"),
            interest: data.get("interest"),
            message: data.get("message")
        };

        const note = document.getElementById("form-note");

        try {

            const response = await fetch("/api/enquiries", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(enquiry)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            note.textContent = "Thank you! Your enquiry has been saved successfully.";

            enquiryForm.reset();

        } catch (error) {

            note.textContent = "Error: " + error.message;

        }

    });
}


const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
if(menuButton && nav){
  menuButton.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
  });
}
