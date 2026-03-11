// // harga  // 0
// // lokasi // 1
// // tipe // 2
// // luas tanah //3


// // let rumah = [500000000, "Bandung", 36, 90]

// // let rumah = {
// //     harga: 500000000,
// //     lokasi: "Bandung",
// //     tipe: 36,
// //     luasTanah: 90
// // }

// // //cara ambil data

// // //ambil harga
// // console.log(rumah.harga);

// // //ambil lokasi
// // console.log(rumah.lokasi);


// //.map()

// let hargaRumah = [500000000, 450000000, 700000000, 350000000, 600000000]

// let hargaDisplay = hargaRumah.map(function (harga) {
//     return `Rp ${harga}`
// })

// console.log(hargaDisplay)


// // contoh dengan data properti
// let rumah = [

//     { harga: 500000000, lokasi: "Bandung", tipe: 36, luasTanah: 90 },
//     { harga: 450000000, lokasi: "Bandung", tipe: 36, luasTanah: 90 },
//     { harga: 700000000, lokasi: "Bandung", tipe: 36, luasTanah: 90 },
//     { harga: 350000000, lokasi: "Bandung", tipe: 36, luasTanah: 90 },
//     { harga: 600000000, lokasi: "Bandung", tipe: 36, luasTanah: 90 },
// ]

// let daftarLokasi = rumah.map(function (item){
//     return item.lokasi
// })

// console.log(daftarLokasi)


// //mengubah frmat teks listing

// let listingText = rumah.map(function(item){
//     return `Rumah di ${item.lokasi} harga ${item.harga}`
// })

// console.log(listingText)


// latihan map()

let rumah = [
    { harga: 500000000, lokasi: "Padalarang", tipe: 36, luasTanah: 90 },
    { harga: 450000000, lokasi: "Cimahi", tipe: 36, luasTanah: 90 },
    { harga: 700000000, lokasi: "Bandung", tipe: 36, luasTanah: 90 },
    { harga: 350000000, lokasi: "Sumedang", tipe: 36, luasTanah: 90 },
    { harga: 600000000, lokasi: "Sukabumi", tipe: 36, luasTanah: 90 },
]


let hargadanLokasi = rumah.map(item =>
    `Rumah di ${item.lokasi} harga Rp ${item.harga}`
)

console.log(hargadanLokasi)

// let hargadanLokasi = rumah.map(item => `${item.lokasi} ${item.harga}`)







// buat map() yang menghasilkan
// [
// "Bandung - 500000000",
// "Cimahi - 450000000",
// "Lembang - 700000000"
// ]
// hint
// item.lokasi
// item.harga
