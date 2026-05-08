// script.js

let display = document.getElementById("display");

function tampil(angka){
  display.value += angka;
}

function clearDisplay(){
  display.value = "";
}

function hapus(){
  display.value = display.value.slice(0,-1);
}

function hitung(){

  if(display.value == ""){
    alert("Input tidak boleh kosong!");
    return;
  }

  try{
    display.value = eval(display.value);
  }
  catch{
    alert("Input salah!");
  }
}

let mode = document.getElementById("mode");

mode.onclick = function(){
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    mode.innerHTML = "☀️";
  }else{
    mode.innerHTML = "🌙";
  }
}