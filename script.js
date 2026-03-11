// // // // variable
// // // // number
// // // // operator matematika
// // // // template literal
// // // // console output
// // // // Operator Perbandingan


// // // let umur = 36
// // // let hargaRumah = 500000000
// // // let diskonDev = 50000000
// // // let dp = 100000000
// // // let biayaNotaris = 15000000
// // // let pajak = 10000000
// // // let minimalDp = 80000000
// // // let umurMinimalKpr = 21
// // // let gaji = 8000000
// // // let minimalGaji = 7000000


// // // let hargaSetelahDiskon = hargaRumah - diskonDev
// // // let sisaBayar = hargaSetelahDiskon - dp
// // // let totalBayarPertama = dp + biayaNotaris + pajak
// // // let approveKpr = dp >= minimalDp

// // // let layakKpr =
// // //     dp >= minimalDp &&
// // //     umur >= umurMinimalKpr &&
// // //     gaji >= minimalGaji





// // // console.log(`Harga setelah diskon: ${hargaSetelahDiskon}`);
// // // console.log(`Total bayar pertama setelah pajak dan biaya notaris: ${totalBayarPertama}`);
// // // console.log(`Sisa bayar: ${sisaBayar}`);
// // // console.log(`Apakah approve KPR: ${approveKpr}`);

// // // // IF Statement.

// // // if (layakKpr) {
// // //     console.log("KPR disetujui bank");
// // // } else {
// // //     console.log("KPR tidak memenuhi syarat");
// // // }

// // // //function
// // // // input
// // // // ↓
// // // // process
// // // // ↓
// // // // return / output


// // // // hargaRumah
// // // // dp
// // // // ↓
// // // // perhitungan
// // // // ↓
// // // // sisaBayar

// // // // contoh function
// // // function cekKpr(dp, umur, gaji) {

// // //     let minimalDp = 80000000
// // //     let umurMinimal = 21
// // //     let gajiMinimal = 7000000

// // //     if (dp >= minimalDp && umur >= umurMinimal && gaji >= gajiMinimal) {
// // //         console.log("KPR disetujui bank")
// // //     } else {
// // //         console.log("KPR tidak memenuhi syarat")
// // //     }

// // // }

// // // hitung cicilan

// // // let hargaRumah = 500000000
// // // let dp = 100000000
// // // let lamaCicilan = 300
// // // let sisaCicilan = hargaRumah - dp
// // // let cicilanPerbulan = sisaCicilan / lamaCicilan

// // // console.log(`Sisa cicilan: ${sisaCicilan}`);
// // // console.log(`Cicilan perbulan: ${cicilanPerbulan}`);





// // let hargaRumah = 500000000
// // let dp = 100000000
// // let lamaCicilan = 300

// // function hitungCicilan(hargaRumah, dp, lamaCicilan){

// //     let totalPinjaman = hargaRumah - dp
// //     let cicilanPerbulan = totalPinjaman / lamaCicilan
    

// //     console.log(`Total Pinjaman: ${totalPinjaman}`);
// //     console.log(`Cicilan per Bulan: ${cicilanPerbulan}`);
// // }

// // hitungCicilan(hargaRumah, dp, lamaCicilan)



// // // Function Yang Mengembalikan Nilai

// // function hitungCicilan(hargaRumah, dp, lamaCicilan){

// //     let totalPinjaman = hargaRumah - dp
// //     let cicilan = totalPinjaman / lamaCicilan

// //     return cicilan

// // }

// // let cicilan = hitungCicilan(500000000, 100000000, 300)

// // if (cicilan < 3000000) {
// //     console.log("Cicilan masih aman")
// // } else {
// //     console.log("Cicilan terlalu besar")
// // }


// //Array
// // let angka = [1,2,3]      .push() / .shift() / .pop() / .unshift()

// // let hapus = angka.pop()

// // console.log(hapus)


// //Loop dasar

// // for (let i = 0; i < 5; i++) {        //struktur dasar
// //     console.log(i)
// // }

// // let hargaRumah = [500000000, 450000000, 700000000]

// // for (let i = 0; i < hargaRumah.length; i++) {
// //     console.log(hargaRumah[i])
// // }

// // let rumah = [500000000, 450000000, 700000000, 350000000]

// // for (let i = 0; i < rumah.length; i++) {
// //     console.log(`Harga rumah ke ${i + 1} adalah ${rumah[i]}`)
// // }

// let rumah = [500000000, 450000000, 700000000, 350000000]

// let total = 0

// for (let i = 0; i < rumah.length; i++) {
//     total = total + rumah[i]
// }

// let rataRata = total / rumah.length

// console.log(`Total harga: ${total}`)
// console.log(`Rata-rata harga rumah: ${rataRata}`)