function calc(){
 var a=parseFloat(document.getElementById('a').value);
 if(isNaN(a)){document.getElementById('res').textContent='Введите число';return;}
 var x = a<62 ? a*a+4+5 : 1/(a*a)+4*a+5;
 document.getElementById('res').textContent='x = '+x;
}