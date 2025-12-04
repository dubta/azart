debugger;

// ==UserScript==
// @name     pari.ru patch
// @version  0.1
// @grant    none
// @include        http://pari.ru*
// @include        https://pari.ru*
// @description    pari script
// @namespace      PARIscript

// ==/UserScript==

var app;
var userAgent = navigator.userAgent.toLowerCase();
var isOpera = /opera/.test(userAgent);
var isChrome = /chrome/.test(userAgent);
var isFirefox = /firefox/.test(userAgent);
var url = location.href;
var clearUrl = url.replace(/#.*/, ""); // то что выше, скопировал у Йорка.

var e, w, p, xp, q;
var wid = window.innerWidth;
var pt; //pageType;
var y, i, g;

p=url.indexOf('tennis')
if (p>0) {
  pt='tennis';
}

function onEb(){ // по кнопке
  alert("Test");}

function onKn2(){ // по кнопке
  //xp="/html/body/application/div[3]/div[1]/div/div/div/div[2]/div/div/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/div/div[2]/div[11]/div/div[1]/div[1]/div[1]/a";
  //xp="/html/body/application/div[3]/div[1]/div/div/div/div[2]/div/div/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/div/div[2]/div/div/div[1]/div[1]/div[1]/a";
  //xp="/html/body/application/div[3]/div[1]/div/div/div/div[2]/div/div/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/div/div[2]/div/div/div/div[2]/div[1]/a
    xp="/html/body/application/div[3]/div[1]/div/div/div/div[2]/div/div/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/div/div[2]/div/div/div/div/div[1]/a";
  e=document.evaluate(xp, document, null, XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE, null); 
  //alert(e.snapshotLength);
  g='';
  //for (i=0; i<e.length; i++) {
  for (i=0; i<e.snapshotLength; i++) {
  	w=e.snapshotItem(i);
    g=g+w.innerHTML+'\n';
  };  
  alert(g);
}

const doload = function() {
  w = document.getElementsByClassName("measure-default-scroll--CAG4K");
  e = w[0].parentNode;
  p = document.createElement('div');// полоса сверху
  p.innerHTML = '<button type="button" id="butAZ" name="button Azart" innerHTML="Azart" onclick="onEb()">Azart</button><label for="butAZ" style="margin-right=300px"> Нажми попробуй  </label>'+
    '<button type="button" id="Kn2" name="button Blank" innerHTML="Blank" onclick="onKn2()">Blank</button><label for="Kn2"> Новая</label>'; 
  e.insertBefore(p, w[0]);
	q=document.getElementById('butAZ');
	q.addEventListener("click", onEb, false);
	q=document.getElementById('Kn2');
	q.addEventListener("click", onKn2, false);
};

setTimeout(doload, 1000);
