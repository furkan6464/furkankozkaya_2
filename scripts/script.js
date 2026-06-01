function sepetiOku() {
    var raw = JSON.parse(localStorage.getItem("sepet")) || [];
    var birlesik = [];

    for (var i = 0; i < raw.length; i++) {
        var u = raw[i];
        var adet = u.adet || 1;
        var bulundu = false;

        for (var j = 0; j < birlesik.length; j++) {
            if (birlesik[j].ad === u.ad && birlesik[j].fiyat === u.fiyat) {
                birlesik[j].adet = birlesik[j].adet + adet;
                bulundu = true;
                break;
            }
        }

        if (!bulundu) {
            birlesik.push({
                ad: u.ad,
                fiyat: u.fiyat,
                gorsel: u.gorsel || "",
                adet: adet
            });
        }
    }

    return birlesik;
}

function sepetiKaydet(sepet) {
    localStorage.setItem("sepet", JSON.stringify(sepet));
}

function sepeteEkle() {
    var baslik = document.querySelector(".bilgi h2");
    var fiyatEl = document.querySelector(".fiyat");
    var resimEl = document.querySelector(".resim img");

    if (!baslik || !fiyatEl) {
        return;
    }

    var ad = baslik.innerText;
    var fiyat = parseInt(fiyatEl.innerText.replace(/[^0-9]/g, ""), 10);
    var gorsel = resimEl ? resimEl.getAttribute("src") : "";

    var sepet = sepetiOku();
    var varMi = false;

    for (var i = 0; i < sepet.length; i++) {
        if (sepet[i].ad === ad && sepet[i].fiyat === fiyat) {
            sepet[i].adet = sepet[i].adet + 1;
            varMi = true;
            break;
        }
    }

    if (!varMi) {
        sepet.push({
            ad: ad,
            fiyat: fiyat,
            gorsel: gorsel,
            adet: 1
        });
    }

    sepetiKaydet(sepet);
    alert(ad + " sepete eklendi.");
    window.location.href = "sepet.html";
}

function sepetiGoster() {
    var alan = document.getElementById("sepet-liste");
    var toplamEl = document.getElementById("toplam");
    var satinAlBtn = document.getElementById("satin-al-btn");

    if (!alan) {
        return;
    }

    var sepet = sepetiOku();
    var toplam = 0;

    if (sepet.length === 0) {
        alan.innerHTML = '<tr><td colspan="6">Sepetiniz bos.</td></tr>';
        if (toplamEl) {
            toplamEl.innerText = "0 TL";
        }
        if (satinAlBtn) {
            satinAlBtn.style.display = "none";
        }
        return;
    }

    var html = "";
    for (var i = 0; i < sepet.length; i++) {
        var u = sepet[i];
        var satirToplam = u.fiyat * u.adet;
        toplam = toplam + satirToplam;

        html += "<tr>";
        if (u.gorsel) {
            html += '<td><img src="' + u.gorsel + '" alt=""></td>';
        } else {
            html += "<td>-</td>";
        }
        html += "<td>" + u.ad + "</td>";
        html += "<td>" + u.fiyat + " TL</td>";
        html += '<td class="adet-hucre">';
        html += '<button type="button" class="adet-btn" onclick="sepetAdetAzalt(' + i + ')">-</button> ';
        html += "<span>" + u.adet + "</span> ";
        html += '<button type="button" class="adet-btn" onclick="sepetAdetArtir(' + i + ')">+</button>';
        html += "</td>";
        html += "<td>" + satirToplam + " TL</td>";
        html += '<td><button type="button" class="urun-sil-btn" onclick="sepetUrunSil(' + i + ')">Sil</button></td>';
        html += "</tr>";
    }

    alan.innerHTML = html;
    if (toplamEl) {
        toplamEl.innerText = toplam + " TL";
    }
    if (satinAlBtn) {
        satinAlBtn.style.display = "inline-block";
    }
}

function sepetAdetArtir(index) {
    var sepet = sepetiOku();
    if (sepet[index]) {
        sepet[index].adet = sepet[index].adet + 1;
        sepetiKaydet(sepet);
        sepetiGoster();
    }
}

function sepetAdetAzalt(index) {
    var sepet = sepetiOku();
    if (!sepet[index]) {
        return;
    }

    if (sepet[index].adet > 1) {
        sepet[index].adet = sepet[index].adet - 1;
        sepetiKaydet(sepet);
    } else {
        sepet.splice(index, 1);
        sepetiKaydet(sepet);
    }
    sepetiGoster();
}

function sepetUrunSil(index) {
    var sepet = sepetiOku();
    sepet.splice(index, 1);
    sepetiKaydet(sepet);
    sepetiGoster();
}

function sepetiTemizle() {
    localStorage.removeItem("sepet");
    sepetiGoster();
}

function satinAl() {
    var sepet = sepetiOku();
    if (sepet.length === 0) {
        alert("Sepetiniz bos.");
        return;
    }

    var toplam = 0;
    for (var i = 0; i < sepet.length; i++) {
        toplam = toplam + sepet[i].fiyat * sepet[i].adet;
    }

    alert("Siparisiniz alindi. Toplam: " + toplam + " TL");
    localStorage.removeItem("sepet");
    sepetiGoster();
}

var ekleBtn = document.querySelector(".ekle-btn");
if (ekleBtn) {
    ekleBtn.onclick = sepeteEkle;
}

sepetiGoster();

var iletisimForm = document.getElementById("iletisim-form");
if (iletisimForm) {
    iletisimForm.onsubmit = function (e) {
        e.preventDefault();
        alert("Mesajiniz gonderildi.");
        iletisimForm.reset();
    };
}
