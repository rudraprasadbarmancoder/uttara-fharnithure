// ==========================================
// UTTARA FURNITURE - PRODUCT LIST WITH WOOD TYPE
// ==========================================

const products = [
    // ---------------- DOORS ----------------
    {
        id: 1, category: "Door", price: 5000,
        image: "https://drive.google.com/thumbnail?id=1Qsi9PVB8sAHGelhzRLZM-jShTcmeyS-s&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ১", nameEn: "Designer Wooden Door 1",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 2, category: "Door", price: 5200,
        image: "https://drive.google.com/thumbnail?id=17epKEP2JGeRUjDDa8GoYCneWT1C3Qqx4&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ২", nameEn: "Designer Wooden Door 2",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 3, category: "Door", price: 5500,
        image: "https://drive.google.com/thumbnail?id=1Z1hfuFWL8QqX6Q09Se7b3tzgTze3JRB9&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৩", nameEn: "Designer Wooden Door 3",
        woodBn: "গামার কাঠ", woodEn: "Gamar Wood"
    },
    {
        id: 4, category: "Door", price: 5800,
        image: "https://drive.google.com/thumbnail?id=15OItJRWaOYxMpZJKVnuK3tJ79indZiID&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৪", nameEn: "Designer Wooden Door 4",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 5, category: "Door", price: 6000,
        image: "https://drive.google.com/thumbnail?id=1djUEa2ank_wv50DlVHR6rhqoDl_stRn_&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৫", nameEn: "Designer Wooden Door 5",
        woodBn: "মেহগনি কাঠ", woodEn: "Mahogany Wood"
    },
    {
        id: 6, category: "Door", price: 6200,
        image: "https://drive.google.com/thumbnail?id=1BQUje4A1aYagEPrRO1UWRYgn_UsEkcqw&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৬", nameEn: "Designer Wooden Door 6",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 7, category: "Door", price: 6500,
        image: "https://drive.google.com/thumbnail?id=1tE6hQn9A8yyIMXgUc2P7ULqiYPuvoTPJ&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৭", nameEn: "Designer Wooden Door 7",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 8, category: "Door", price: 6800,
        image: "https://drive.google.com/thumbnail?id=14XdL3l0mYhhf9tkpPmfQlrMdOjfsmZyY&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৮", nameEn: "Designer Wooden Door 8",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 9, category: "Door", price: 7000,
        image: "https://drive.google.com/thumbnail?id=1jNnAzISJu7coK61B3tUi1L3E8W448ixv&sz=w1000", 
        nameBn: "ডিজাইনার কাঠের দরজা ৯", nameEn: "Designer Wooden Door 9",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },

    // ---------------- PALANKA (PALONG) ----------------
    {
        id: 10, category: "Palong", price: 15000,
        image: "https://drive.google.com/thumbnail?id=1pR6oQbPUS8PT88vK-zKM7XoT-FPZi5Er&sz=w1000",
        nameBn: "ডিজাইনার পালঙ্ক ১", nameEn: "Designer Palong 1",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 11, category: "Palong", price: 16000,
        image: "https://drive.google.com/thumbnail?id=1AudFNbyo-Q7t6nJnQEe_AKnYbxA4x2gr&sz=w1000",
        nameBn: "ডিজাইনার পালঙ্ক ২", nameEn: "Designer Palong 2",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },
    {
        id: 12, category: "Palong", price: 17000,
        image: "https://drive.google.com/thumbnail?id=1J-8bvXPgPZX8dmRk8-ofjClUJXvhtjQC&sz=w1000",
        nameBn: "ডিজাইনার পালঙ্ক ৩", nameEn: "Designer Palong 3",
        woodBn: "মেহগনি কাঠ", woodEn: "Mahogany Wood"
    },
    {
        id: 13, category: "Palong", price: 18000,
        image: "https://drive.google.com/thumbnail?id=1TK4Et3bELEa_eSJP8NLRX8tv1_QqSOYo&sz=w1000",
        nameBn: "ডিজাইনার পালঙ্ক ৪", nameEn: "Designer Palong 4",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },

    // ---------------- CHAIR ----------------
    {
        id: 14, category: "Chair", price: 1200,
        image: "https://drive.google.com/thumbnail?id=14pet2OuZgUBJxaqpvH2seVVA0cNm-HRB&sz=w1000",
        nameBn: "কাঠের চেয়ার", nameEn: "Wooden Chair",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    },

    // ---------------- MANDIR ----------------
    {
        id: 15, category: "Mandir", price: 8000,
        image: "https://drive.google.com/thumbnail?id=1QFP06nPQj-2p7dtFYg1yU_dbJqhyz3Xd&sz=w1000",
        nameBn: "কাঠের মন্দির", nameEn: "Wooden Mandir",
        woodBn: "সেগুন কাঠ", woodEn: "Teak Wood"
    }
];

// ==========================================
// SYSTEM SETTINGS
// ==========================================
let currentLang = 'bn'; 
let activeCategory = 'All';

window.onload = function() {
    renderProducts();
};

// Toggle Language
function toggleLanguage() {
    currentLang = currentLang === 'bn' ? 'en' : 'bn';
    
    // Header & Footer UI Text
    document.getElementById('lang-btn').innerText = currentLang === 'bn' ? 'English' : 'বাংলা';
    document.getElementById('site-title').innerText = currentLang === 'bn' ? 'উত্তরা ফার্নিচার' : 'Uttara Furniture';
    document.getElementById('footer-title').innerText = currentLang === 'bn' ? 'উত্তরা ফার্নিচার' : 'Uttara Furniture';
    document.getElementById('f-owner').innerText = currentLang === 'bn' ? 'মালিক: সঞ্জয় বর্মন' : 'Owner: Sanjay Barman';
    document.getElementById('f-loc').innerText = currentLang === 'bn' ? 'অন্নপূর্ণা বাজার, পূর্ব মেদিনীপুর' : 'Annapurna Bajar, Purba Medinipur';

    // Category Nav Text
    let catBtns = document.getElementsByClassName('cat-btn');
    for(let i = 0; i < catBtns.length; i++) {
        catBtns[i].innerText = catBtns[i].getAttribute('data-' + currentLang);
    }

    renderProducts();
}

// Category Filter
function filterCategory(categoryName) {
    activeCategory = categoryName;

    let btns = document.getElementsByClassName('cat-btn');
    for(let i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active-cat');
    }
    event.target.classList.add('active-cat');

    renderProducts();
}

// Display Products
function renderProducts() {
    let container = document.getElementById('product-list');
    container.innerHTML = ''; 

    let waText = currentLang === 'bn' ? 'অর্ডার করুন' : 'Order Now';

    for (let i = 0; i < products.length; i++) {
        let p = products[i];
        if (activeCategory !== 'All' && p.category !== activeCategory) continue; 

        let pName = currentLang === 'bn' ? p.nameBn : p.nameEn;
        let pWood = currentLang === 'bn' ? p.woodBn : p.woodEn;

        // Note: Added onclick to the Image tag to open the large popup
        let cardHTML = `
            <div class="bg-white rounded-lg shadow border border-gray-200 p-2 flex flex-col justify-between">
                
                <!-- Product Image (Clickable for Popup) -->
                <div class="relative w-full h-40 bg-gray-100 rounded overflow-hidden cursor-pointer" onclick="openImageModal('${p.image}')">
                    <img src="${p.image}" alt="Product" class="w-full h-full object-cover">
                    <div class="absolute bottom-1 right-1 bg-black bg-opacity-60 text-white p-1 rounded-full text-xs shadow">
                        <i class="fa-solid fa-expand"></i>
                    </div>
                </div>
                
                <!-- Product Details -->
                <div class="mt-2">
                    <h3 class="text-[15px] font-bold text-gray-800 leading-tight h-10 overflow-hidden">${pName}</h3>
                    
                    <!-- Wood Type Display -->
                    <p class="text-[13px] text-gray-600 font-semibold mt-1">
                        <i class="fa-solid fa-tree text-green-600"></i> ${pWood}
                    </p>
                    
                    <div class="text-lg font-bold text-red-600 mt-1 mb-2">₹${p.price}</div>
                </div>

                <!-- WhatsApp Order Button -->
                <button class="w-full bg-[#25D366] hover:bg-green-600 text-white font-bold py-2 rounded flex justify-center items-center gap-2 transition" onclick="sendToWhatsApp('${pName}', ${p.price})">
                    <i class="fa-brands fa-whatsapp text-lg"></i> <span class="text-[14px]">${waText}</span>
                </button>
            </div>
        `;
        
        container.innerHTML += cardHTML;
    }
}

// ------------------------------------------
// IMAGE POPUP LOGIC
// ------------------------------------------
function openImageModal(imgSrc) {
    document.getElementById('modal-image').src = imgSrc;
    let modal = document.getElementById('image-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex'); // Uses flexbox to center it
}

function closeImageModal() {
    let modal = document.getElementById('image-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ------------------------------------------
// WHATSAPP ORDER LOGIC
// ------------------------------------------
function sendToWhatsApp(productName, price) {
    let phone = "919382486760"; 
    let message = currentLang === 'bn' 
        ? `নমস্কার উত্তরা ফার্নিচার,\nআমি এটি অর্ডার করতে চাই:\n\n*${productName}*\nদাম: ₹${price}`
        : `Hello Uttara Furniture,\nI want to order this:\n\n*${productName}*\nPrice: ₹${price}`;

    let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank'); 
}