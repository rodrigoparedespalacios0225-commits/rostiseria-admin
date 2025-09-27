function getUsers(){return load(LS_USERS,[])}
function setUsers(u){save(LS_USERS,u)}
function currentUser(){const s=load(LS_SESSION,null);if(!s)return null;return getUsers().find(u=>u.id===s.id)}
function login(){
  const email=document.getElementById('email').value.toLowerCase();
  const pass=document.getElementById('password').value;
  const u=getUsers().find(x=>x.email===email&&x.pass===pass);
  if(!u){alert('Credenciales inválidas');return}
  save(LS_SESSION,{id:u.id});
  if(email==='admin@sc.com'){location.href='admin.html'}else{location.href='dashboard.html'}
}
function register(){
  const u={id:Date.now(),name:regName.value,last:regLast.value,email:regEmail.value.toLowerCase(),pass:regPass.value,fidel:false};
  let users=getUsers();if(users.some(x=>x.email===u.email)){alert('Ya existe');return}
  users.push(u);setUsers(users);alert('Registrado');showLogin()
}
function logout(){localStorage.removeItem(LS_SESSION);location.href='index.html'}
function showRegister(){document.getElementById('registerForm').classList.remove('hidden')}
function showLogin(){document.getElementById('registerForm').classList.add('hidden')}
if(document.getElementById('userName')){
  const u=currentUser();if(!u)location.href='index.html';
  document.getElementById('userName').textContent=u.name;
  renderProducts();
}
function renderProducts(){
  const list=load(LS_PRODUCTS,[]),out=document.getElementById('productList');if(!out)return;
  out.innerHTML='';list.forEach(p=>{out.innerHTML+=`<div class='card'><b>${p.name}</b> - S/ ${p.price} (Stock: ${p.stock})</div>`});
}