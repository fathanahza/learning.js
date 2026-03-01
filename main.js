//alert("halo saya dari html")
//prompt("masukan nama anda: ")
//console.log("Halo saya console.log")

//var nama = prompt("Masukan Nama Anda")
// Var bisa dignati dan tidak perlu ada nilai awal

//let nama1 = "Ahza"
// Let bisa diganti tapi perlu nilai awal

//const nama2 = "Rizqy"
// Const niali tidak bisa diganti

// alert("halo dama saya " + nama + " " + nama1)

// var nama = prompt("masukan nama kalian")
// var kelas = 1
// var kelas2 = 8

// alert(nama)
// alert(kelas + kelas2)

//camel case
//var FathanAhza

//snake case
//var fathan_ahza

//Array

//var buah = ["apel", "jeruk", "mangga", "anggur"]

// var nilai = 90
// prompt("Masukan Nilai Anda: ")

// if(nilai >= 90){
//     alert("Nilai A")
// }else if(nilai >= 80){
//     alert("Nilai B")
// }else if(nilai >= 70){
//     alert("Nilai C")
// }else if (nilai >= 60){
//     alert("Nilai D")
// }else{
//     alert("Nilai F")}

// var umur = 17
// if(umur >= 17){
//     alert("Anda boleh punya KTP")
// }else{
//     alert("Anda belum Cukup umur")
// }

// var nilai = prompt("Masukan Nilai Anda: ")
// if(nilai >= 70){alert("Selamat Anda Lulus")}
// else{alert("Maaf Anda Tidak Lulus")}

// var nilai = prompt("Masukan Nilai Anda: ")
// if(nilai >= 90){
//     alert("Nilai A")}
// else if(nilai >= 60 && nilai < 90){
//     alert("Nilai B")}
// else{
//     alert("Nilai C")
// }

// tanda kurung itu parameter
// tada kurung kurawal itu action

// for (let i = 0; i <= 10; i++) {
//     console.log(i)
// }

// for(i = 1; i <= 100; i++){
//     console.log("Dzikir Ke: ", i)
// }

// for( i = 1; i <= 50; i++){
//     console.log(i, " : Astagfirullah")
// }

// for(i = 1; i <= 100; i++){
//     if(i > 50){
//         console.log("Anda Lulus : ", i)
//     }
//     else{
//         console.log("Anda Tidak Lulus : ", i)
//     }
// }

// var buah = [
//     "pisang",
//     "semangka",
//     "jeruk",
//     "apel",
// ]

// for(var i = 0; i < buah.length; i++){
//     console.log("Buah " + buah[i])}

// DOM(Docmument Object Model)

// console.log(document)
// document.title = "Belajar DOM"
// console.log(document.body)

// const body = document.body
// body.append('Halo saya dari DOM')

// const h1 = document.createElement('h1')
// h1.innerHTML = "ini h1"
// body.append(h1)

const body = document.body
const tombol = document.getElementById('tombol')
tombol.style.backgroundColor = "red"
tombol.style.color = "white"
tombol.style.border = "none"
tombol.style.padding = "10px 20px"
tombol.style.borderRadius = "5px"
tombol.style.cursor = "pointer"
const namaSaya = document.createElement('h1')
namaSaya.innerHTML = " Fathan Ahza Rizqy"

const namaTugas = document.createElement('h2')
namaTugas.innerHTML = "Timnas Indonesia"

function ubahWarna(){
    body.append(namaSaya)
    tombol.style.backgroundColor = "blue"
    tombol.style.color = "red"
}

function warnaH1(){
    namaSaya.style.color = "green"
}

function tugas(){
    body.append(namaTugas)
    namaTugas.style.color = "orange"
}

function resetWarna(){
    tombol.style.backgroundColor = "red"
    tombol.style.color = "white"
}

