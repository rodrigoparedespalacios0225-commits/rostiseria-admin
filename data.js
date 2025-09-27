const LS_USERS='sc_users',LS_SESSION='sc_session',LS_PRODUCTS='sc_products',LS_ORDERS='sc_orders';
function load(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
function initProducts(){
  if(load(LS_PRODUCTS,[]).length) return;
  save(LS_PRODUCTS,[
    {id:1,name:'Pollo a la brasa',price:35,time:40,stock:10},
    {id:2,name:'Arroz con pollo',price:25,time:30,stock:5}
  ]);
}
initProducts();