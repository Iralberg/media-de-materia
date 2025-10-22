 let update= document.getElementById('update')
 let notas=[]
let num=document.getElementById('num')
let disc=document.getElementById('disc')
let containerMat=document.getElementById('mate')
const inputs=document.querySelectorAll('.inputs')
inputs.forEach(input => {
  input.max = 10;
  input.min = 0
});

function somar(){
 
  var txt01=document.getElementById("fil")
  var txt02=document.getElementById("edf")
  var txt03=document.getElementById("his")
  var txt04=document.getElementById("geo")
  var txt05=document.getElementById("mat")
  var txt06=document.getElementById("fis")
  var txt07=document.getElementById("soc")
  var txt08=document.getElementById("qui")
  var txt09=document.getElementById("bio")
  var txt10=document.getElementById("pot")
  var txt11=document.getElementById("esp")
  var txt12=document.getElementById("ing")
  var n1=Number(txt01.value)
  var n2=Number(txt02.value)
  var n3=Number(txt03.value)
  var n4=Number(txt04.value)
 var n5=Number(txt05.value)
 var n6=Number(txt06.value)
 var n7=Number(txt07.value)
var n8=Number(txt08.value)
 var n9=Number(txt09.value)
var n10=Number(txt10.value)
var n11=Number(txt11.value)
var n12=Number(txt12.value)
var s=(n1+n2+n3+n4+n5+n6+n7+n8+n9+n10+n11+n12)

let somaNotas=0
for(let pos in notas){
somaNotas += notas[pos]
}
var cal=document.querySelector('#cal')
cal.innerHTML=`A MÉDIA É : ${((somaNotas + s) /(notas.length +12)) }`
cal.style.background='green'
cal.style.color='white'
}
function mostrar(){

  let update= document.getElementById('update')
  
  update.classList.toggle('hide')
}
function adicionar(){
  if(disc.value===''){
   alert('Erro[ ], falta dados')
  }else{
    let nota1=Number(num.value)
    notas.push(nota1)
    let item= document.createElement('p')
    item.innerHTML=`${disc.value} = ${nota1}`
    containerMat.appendChild(item)
    alert(`Matéria de ${disc.value}, já foi adicionada`)
    disc.value=''
    num.value=''
    update.classList.toggle('hide')
  }
  
}
