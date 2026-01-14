// 1️⃣ Sayfa Yüklenme Olayı (Hoş geldin mesajı sadece ilk girişte)
document.addEventListener("DOMContentLoaded", () => {
    if (!sessionStorage.getItem("welcomeMessageShown")) {
        alert("PortCity Tanıtım Sitesine Hoş Geldiniz");
        sessionStorage.setItem("welcomeMessageShown", "true");
    }
    
    renderActivities(); // Dinamik listeyi yükle (services.html için)
});

// 2️⃣ Menü Etkileşimi (mouseover & mouseout) + 3️⃣ Aktif Sayfa (click)
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    // Mouse üzerine gelince renk değişir
    link.addEventListener("mouseover", () => {
        link.style.color = "orange"; // İstediğin rengi buraya yazabilirsin
    });

    // Mouse ayrılınca renk eski haline (beyaz) döner
    link.addEventListener("mouseout", () => {
        link.style.color = "white"; 
    });

    // Tıklanan sayfayı vurgula
    link.addEventListener("click", function() {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

// 4️⃣ Tema Değiştirme Butonu
const themeBtn = document.getElementById("themeBtn");
if(themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
    });
}

// 6️⃣ Dinamik Aktivite Listesi
const activities = ["Tekne Turu", "Dalış Deneyimi", "Marina Restoranları", "Gün Batımı Yürüyüşü"];
function renderActivities() {
    const listContainer = document.getElementById("activity-list");
    if(listContainer) {
        listContainer.innerHTML = ""; 
        activities.forEach(act => {
            const li = document.createElement("li");
            li.innerHTML = `${act} <span class="info-box" style="display:none; color:orange; margin-left:10px;">→ PortCity koylarını keşfedin</span>`;
            
            // 5️⃣ Mouseover Bilgi Kutusu (Aktivite listesi için)
            li.addEventListener("mouseover", () => { li.querySelector(".info-box").style.display = "inline"; });
            li.addEventListener("mouseout", () => { li.querySelector(".info-box").style.display = "none"; });
            
            listContainer.appendChild(li);
        });
    }
}

// 7️⃣ Beğeni Sayacı
let likeCount = 0;
const likeBtn = document.getElementById("likeBtn");
const likeDisplay = document.getElementById("likeCount");
if(likeBtn) {
    likeBtn.addEventListener("click", () => {
        likeCount++;
        likeDisplay.innerText = likeCount;
    });
}

// 8️⃣ İletişim Formu Kontrolü
const contactForm = document.getElementById("contactForm");
if(contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); 
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        
        if(name === "" || email === "") {
            alert("Lütfen tüm alanları doldurun!");
        } else {
            alert("Mesajınız başarıyla gönderildi");
        }
    });
}

// 9️⃣ Görsel Etkileşimi (Click ile büyütme)
const marinaImg = document.getElementById("marinaImg");
if(marinaImg) {
    marinaImg.addEventListener("click", () => {
        marinaImg.classList.toggle("zoom");
    });
}