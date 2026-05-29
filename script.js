let currentLang = "ka";

function goToOrder() {
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function changeLang(lang) {
    currentLang = lang;

    document.querySelectorAll("[data-ka]").forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });

    document.querySelectorAll("option[data-ka]").forEach(option => {
        option.textContent = option.getAttribute(`data-${lang}`);
    });
}

function toggleFaq(item) {
    item.classList.toggle("active");
}

function calculatePrice() {
    const price = document.getElementById("siteType").value;
    document.getElementById("price").textContent = price + "₾-დან";
}

function sendOrder() {
    const fullname = document.getElementById("fullname").value;
    const business = document.getElementById("business").value;
    const instagram = document.getElementById("instagram").value;
    const phone = document.getElementById("phone").value;
    const siteType = document.getElementById("siteType").options[document.getElementById("siteType").selectedIndex].text;
    const websiteLang = document.getElementById("websiteLang").value;
    const designText = document.getElementById("designText").value;
    const price = document.getElementById("price").textContent;

    if (!fullname || !business || !instagram || !phone) {
        alert("გთხოვთ შეავსოთ სახელი, ბიზნესი, Instagram და ნომერი.");
        return;
    }

    const message =
        `გამარჯობა, მინდა საიტის შეკვეთა.%0A%0A` +
        `სახელი და გვარი: ${fullname}%0A` +
        `ბიზნესის ტიპი: ${business}%0A` +
        `Instagram: ${instagram}%0A` +
        `ტელეფონი: ${phone}%0A%0A` +
        `საიტის ტიპი: ${siteType}%0A` +
        `საიტის ენა: ${websiteLang}%0A` +
        `სავარაუდო ფასი: ${price}%0A%0A` +
        `დიზაინის სურვილი: ${designText}`;

    window.open(`https://wa.me/995555122103?text=${message}`, "_blank");
}

calculatePrice();