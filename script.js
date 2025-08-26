function hesabla() {
    let suret = parseFloat(document.getElementById('suret').value);
    let km = (document.getElementById('km').value);

    if (isNaN(suret) || isNaN(km) || suret <= 0) {
        document.getElementById('netice').innerHTML = "Bakıdan Gəncəyə çatmağ istəyirsinizsə zəhmət olmasa düzgün dəyər daxil edin.";
        return;
    }

    let saat = km / suret;
    document.getElementById('netice').innerHTML = `Bakıdan Gəncəye çatmağa qalan təxmini vaxt : ${saat.toFixed(2)} saat`;
}