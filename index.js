function cariBarang(){
    let kode = document.getElementById("KodeBarang").value;
    let listBarang = {
        "A001" : {barang : "Televisi Samsung 50'", harga : 5000000},
        "A002" : {barang : "VCD Player Sony", harga : 750000},
        "A003" : {barang : "Mini Compo", harga : 2300000}
    }
    if(listBarang[kode]){
        let produk = listBarang[kode];
        document.getElementById("NamaBarang").value = produk.barang;
        document.getElementById("HargaBarang").value = produk.harga;
    } else {
        document.getElementById("NamaBarang").value = "Tidak Ditemukan";
        document.getElementById("HargaBarang").value = null;
    }
}

function hitungHarga(){
    let jumlahBarang = document.getElementById("JumlahBarang").value;
    let hargaBarang = document.getElementById("HargaBarang").value;
    let totalHarga = jumlahBarang * hargaBarang;
    let diskon = 0
    let totalBayar = 0;
    if(jumlahBarang > 10){
        diskon = 12;
        totalBayar = totalHarga - (totalHarga * diskon / 100);
    } else {
        totalBayar = totalHarga;
    }
    document.getElementById("TotalHarga").value = totalHarga;
    document.getElementById("Diskon").value = diskon;
    document.getElementById("TotalBayar").value = totalBayar
}
