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
var pageType;
var y, i;

function onEb(){ // по кнопке
  alert("Test");}

function onKn2(){ // по кнопке
  window.open("about:blank");}

const doload = function() {
  w = document.getElementsByClassName("measure-default-scroll--CAG4K");
  e = w[0].parentNode;
  //var i=e.childElementCount;
  p = document.createElement('div');// полоса сверху
  p.innerHTML = '<button type="button" id="butAZ" name="button Azart" innerHTML="Azart" onclick="onEb()">Azart</button><label for="butAZ" width=300px> Нажми попробуй</label>'+
    '<button type="button" id="Kn2" name="button Blank" innerHTML="Blank" onclick="onKn2()">Blank</button><label for="Kn2"> Новая</label>'; 
  e.insertBefore(p, w[0]);
	q=document.getElementById('butAZ');
  //alert(q.id);
	q.addEventListener("click", onEb, false);
	q=document.getElementById('Kn2');
  //alert(q.id);
	q.addEventListener("click", onKn2, false);
};

setTimeout(doload, 1000);
