(function(){
"use strict";
var P=window.PRODUCTS,$=function(i){return document.getElementById(i)};
var cats=["All"].concat(P.map(function(p){return p.cat}).filter(function(c,i,a){return a.indexOf(c)===i}));
var top=Math.ceil(Math.max.apply(null,P.map(function(p){return p.price}))/500)*500;
var st={cat:"All",min:0,max:top,q:"",sort:"featured"};
var fmt=new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0});
var NS="http://www.w3.org/2000/svg";
function art(p){
  var g={Electronics:'<rect x="70" y="40" width="60" height="80" rx="10"/><circle cx="100" cy="100" r="6" fill="#fff"/>',
  Fashion:'<path d="M60 50l25-10q15 14 30 0l25 10 15 30-20 8v42H65V88l-20-8z"/>',
  Home:'<path d="M50 90l50-40 50 40v35H50z"/><rect x="90" y="98" width="20" height="27" fill="#fff"/>',
  Stationery:'<rect x="65" y="40" width="70" height="86" rx="6"/><rect x="77" y="58" width="46" height="5" fill="#fff"/><rect x="77" y="72" width="34" height="5" fill="#fff"/>'}[p.cat]||"";
  return '<svg xmlns="'+NS+'" viewBox="0 0 200 150" role="img" aria-label="'+p.cat+' product illustration"><rect width="200" height="150" fill="'+p.color+'" opacity=".16"/><g fill="'+p.color+'">'+g+'</g></svg>';
}
function esc(s){return s.replace(/[&<>"']/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function render(){
  var q=st.q.trim().toLowerCase();
  var list=P.filter(function(p){return(st.cat==="All"||p.cat===st.cat)&&p.price>=st.min&&p.price<=st.max&&(!q||p.name.toLowerCase().indexOf(q)>-1)});
  if(st.sort==="low")list.sort(function(a,b){return a.price-b.price});
  if(st.sort==="high")list.sort(function(a,b){return b.price-a.price});
  if(st.sort==="name")list.sort(function(a,b){return a.name.localeCompare(b.name)});
  $("grid").innerHTML=list.map(function(p){return'<li class="card">'+art(p)+'<div><h3>'+esc(p.name)+'</h3><p>'+esc(p.cat)+'</p><span class="price">'+fmt.format(p.price)+'</span></div></li>'}).join("");
  $("count").textContent=list.length+(list.length===1?" product":" products");
  $("empty").hidden=list.length>0;
  $("range").textContent=fmt.format(st.min)+" – "+fmt.format(st.max);
}
function chips(){
  $("cats").innerHTML=cats.map(function(c){return'<button type="button" class="chip" aria-pressed="'+(c===st.cat)+'" data-c="'+c+'">'+c+'</button>'}).join("");
}
$("cats").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st.cat=b.dataset.c;chips();render()});
["min","max"].forEach(function(id){var el=$(id);el.max=top;el.value=id==="min"?0:top;
  el.addEventListener("input",function(){
    var a=+$("min").value,b=+$("max").value;
    if(a>b){if(id==="min"){a=b;$("min").value=a}else{b=a;$("max").value=b}}
    st.min=a;st.max=b;render()})});
$("q").addEventListener("input",function(e){st.q=e.target.value;render()});
$("sort").addEventListener("change",function(e){st.sort=e.target.value;render()});
function reset(){st={cat:"All",min:0,max:top,q:"",sort:"featured"};$("min").value=0;$("max").value=top;$("q").value="";$("sort").value="featured";chips();render()}
$("reset").addEventListener("click",reset);$("reset2").addEventListener("click",reset);
$("theme").addEventListener("click",function(){var d=document.documentElement,t=d.dataset.theme==="dark"?"light":"dark";d.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}});
chips();render();
if("serviceWorker"in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js")});
})();
