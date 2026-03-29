let bakiye = 1000;

let islem = prompt("İşlem seçin:\n1- Bakiye Görüntüle\n2- Para Çek\n3- Para Yatır");

switch (islem) {
    case "1":
        alert("Bakiyeniz: " + bakiye + " TL");
        break;

    case "2":
        let cekilecek = Number(prompt("Çekmek istediğiniz tutarı girin:"));

        if (cekilecek > bakiye) {
            alert("Yetersiz bakiye!");
        } else {
            bakiye -= cekilecek;
            alert("Kalan bakiyeniz: " + bakiye + " TL");
        }
        break;

    case "3":
        let yatirilacak = Number(prompt("Yatırmak istediğiniz tutarı girin:"));
        bakiye += yatirilacak;
        alert("Yeni bakiyeniz: " + bakiye + " TL");
        break;

    default:
        alert("Geçersiz işlem kodu seçtiniz.");
}