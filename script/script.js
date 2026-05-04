//===========Declaraco de variaveis============
let textbox=document.querySelector("input")
let primeiro_valor=document.querySelector("p")
let sinalOP=document.querySelector("span")

//===========funcao inserir numero==========
function enterNumber(valor){
    if(textbox.value==0 || textbox.value=='Indefinido'){
        textbox.value = ""; 
    }
    textbox.value+=valor;
}
//============Operacoes (+,-,*,/)=============
function operacao(sinal){
    if(textbox.value!="" && primeiro_valor.innerText!=""){
        igual();
    }
    if (sinal=='soma'){
        sinalOP.innerText='+';
    }
    if (sinal=='sub'){
        sinalOP.innerText='-';
    }
    if (sinal=='mult'){
        sinalOP.innerText='*';
    }
    if (sinal=='div'){
        sinalOP.innerText='/';
    }
    primeiro_valor.innerText = textbox.value;
    textbox.value="";
}
//============FUNCOES=============
function igual(){
    resultado=0;
    if(sinalOP.innerText=='+'){
    resultado=parseFloat(primeiro_valor.innerText) + parseFloat(textbox.value);  
    }
    if(sinalOP.innerText=='-'){
        resultado=parseFloat(primeiro_valor.innerText) - parseFloat(textbox.value);  
    }
    if(sinalOP.innerText=='*'){
        resultado=parseFloat(primeiro_valor.innerText) * parseFloat(textbox.value);  
    }
    if(sinalOP.innerText=='/'){
        if(textbox.value!=0){
        resultado=parseFloat(primeiro_valor.innerText) / parseFloat(textbox.value); 
        }else{textbox.value ='Indefinido'; primeiro_valor.innerText="";sinalOP.innerText="";return}
    }
    textbox.value = resultado;
    primeiro_valor.innerText="";
    sinalOP.innerText="";
}
function MoM(){
    if(textbox.value!=0 && textbox.value!=""){
        textbox.value=parseFloat(textbox.value)*(-1);
    }
}
function C(){
    textbox.value ="";
    primeiro_valor.innerText="";
    sinalOP.innerText="";
}
function CE(){
   textbox.value=0;
}
function del(){
    textbox.value=textbox.value.slice(0,-1);
    if(!textbox.value){textbox.value=0;}
}
