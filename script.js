// Hazel's Bakehouse - script.js
// Every block first checks that its element exists, because not every page has every section.

// 1. Mobile menu toggle (Module 7.3)
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// 2. Dark / light mode switch (Module 7.3)
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "Light mode";
    } else {
        themeToggle.textContent = "Dark mode";
    }
});

// 3. Testimonial slider with setInterval and % (Modules 6.5, 7.5)
const notes = [
    { text: "\"Same taste as my childhood Christmas. I cried a little.\"", name: "Anita, Vaishali Nagar" },
    { text: "\"The pistachio croissant is the reason I'm late to college.\"", name: "Rohan, student" },
    { text: "\"Ordered 40 gift boxes for our office. Ready on time, every one perfect.\"", name: "Mr. Sharma, Civil Lines" },
    { text: "\"Hazel told me my mixing was 'not bad'. Best compliment of my life.\"", name: "Priya, Cake Mixing Day 2025" }
];
let noteIndex = 0;
const noteText = document.getElementById("note-text");
const noteName = document.getElementById("note-name");

function showNote(index) {
    noteText.textContent = notes[index].text;
    noteName.textContent = notes[index].name;
}

if (noteText !== null) {
    // change the note every 5 seconds; % wraps back to 0 after the last note
    setInterval(function () {
        noteIndex = (noteIndex + 1) % notes.length;
        showNote(noteIndex);
    }, 5000);

    document.getElementById("next-note").addEventListener("click", function () {
        noteIndex = (noteIndex + 1) % notes.length;
        showNote(noteIndex);
    });

    document.getElementById("prev-note").addEventListener("click", function () {
        noteIndex = (noteIndex - 1 + notes.length) % notes.length;
        showNote(noteIndex);
    });
}

// 4. Gallery lightbox using event delegation and createElement (Modules 7.3, 7.4)
const gallery = document.getElementById("gallery");

if (gallery !== null) {
    gallery.addEventListener("click", function (e) {
        if (e.target.classList.contains("gallery-img")) {
            const box = document.createElement("div");
            box.classList.add("lightbox");
            const bigImg = document.createElement("img");
            bigImg.setAttribute("src", e.target.getAttribute("src"));
            bigImg.setAttribute("alt", e.target.getAttribute("alt"));
            box.appendChild(bigImg);
            document.body.append(box);
            // clicking anywhere on the dark box closes it
            box.addEventListener("click", function () {
                box.remove();
            });
        }
    });
}

// 5. Menu filter buttons using event delegation (Modules 7.2, 7.4)
const filterBar = document.getElementById("filter-bar");

if (filterBar !== null) {
    const cards = document.querySelectorAll(".product-card");
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterBar.addEventListener("click", function (e) {
        const chosen = e.target.getAttribute("data-category");
        if (chosen === null) {
            return; // the click was on the bar, not on a button
        }
        for (const button of filterButtons) {
            button.classList.remove("active");
        }
        e.target.classList.add("active");
        for (const card of cards) {
            if (chosen === "all" || card.getAttribute("data-category") === chosen) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}

// 6. Pre-order total calculator + WhatsApp message (Modules 6.2, 6.4, 7.3)
const calcBtn = document.getElementById("calc-btn");

if (calcBtn !== null) {
    calcBtn.addEventListener("click", function () {
        const radios = document.getElementsByName("product");
        let price = 0;
        let productName = "";
        for (const radio of radios) {
            if (radio.checked) {
                price = parseInt(radio.value);
                productName = radio.getAttribute("data-name");
            }
        }
        let qty = parseInt(document.getElementById("order-qty").value);
        if (!(qty >= 1)) {
            qty = 1; // stops empty or negative numbers
            document.getElementById("order-qty").value = 1;
        }
        const total = price * qty;
        const name = document.getElementById("order-name").value.trim();
        const day = document.getElementById("order-day").value.trim();
        document.getElementById("order-total").textContent = `Total: ₹${total}`;

        // build a ready-made WhatsApp message so ordering is one tap
        const message = `Hi Hazel's Bakehouse! I'm ${name}. I'd like ${qty} x ${productName} (₹${total}) for pickup on ${day}.`;
        document.getElementById("order-whatsapp").setAttribute("href", `https://wa.me/918107888695?text=${message}`);
        document.getElementById("order-message").textContent = "Total updated. Your WhatsApp message is ready.";
    });
}

// 7. Cake Mixing Day ticket calculator
const mixCalcBtn = document.getElementById("mix-calc-btn");

if (mixCalcBtn !== null) {
    mixCalcBtn.addEventListener("click", function () {
        let people = parseInt(document.getElementById("mix-people").value);
        if (!(people >= 1)) {
            people = 1;
            document.getElementById("mix-people").value = 1;
        }
        const total = people * 299;
        const name = document.getElementById("mix-name").value.trim();
        document.getElementById("mix-total").textContent = `Total: ₹${total}`;
        const message = `Hi! I'm ${name}. Please book ${people} spot(s) for Cake Mixing Day on 14 December (₹${total}).`;
        document.getElementById("mix-whatsapp").setAttribute("href", `https://wa.me/918107888695?text=${message}`);
    });
}

// 8. Friendly message when a form is sent (Module 7.4 submit event)
const contactForm = document.getElementById("contact-form");

if (contactForm !== null) {
    contactForm.addEventListener("submit", function () {
        document.getElementById("contact-message").textContent = "Opening your email app to send the message...";
    });
}

const orderForm = document.getElementById("order-form");

if (orderForm !== null) {
    orderForm.addEventListener("submit", function () {
        document.getElementById("order-message").textContent = "Opening your email app to send your pre-order...";
    });
}
