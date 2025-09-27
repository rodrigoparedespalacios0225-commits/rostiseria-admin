if(!currentUser())location.href='index.html';
function showTab(id){
  document.querySelectorAll('.tab').forEach(t=>t.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}
function addProduct(){
  let list=load(LS_PRODUCTS,[]);
  const id=Date.now();
  list.push({id,name:'Nuevo',price:0,time:0,stock:0});
  save(LS_PRODUCTS,list);renderProductsAdmin();
}
function renderProductsAdmin(){
  const list=load(LS_PRODUCTS,[]),out=document.getElementById('productTable');
  out.innerHTML='<tr><th>Nombre</th><th>Precio</th><th>Stock</th></tr>';
  list.forEach(p=>{out.innerHTML+=`<tr><td contenteditable onblur='updateProd(${p.id},"name",this.innerText)'>${p.name}</td>
    <td contenteditable onblur='updateProd(${p.id},"price",this.innerText)'>${p.price}</td>
    <td contenteditable onblur='updateProd(${p.id},"stock",this.innerText)'>${p.stock}</td></tr>`});
}
function updateProd(id,field,val){
  let list=load(LS_PRODUCTS,[]);
  let p=list.find(x=>x.id===id);if(!p)return;
  p[field]=field==='price'||field==='stock'?parseFloat(val):val;
  save(LS_PRODUCTS,list);
}
renderProductsAdmin();