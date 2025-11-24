
document.addEventListener("DOMContentLoaded", function() { 
    const articles = document.querySelectorAll("article");

    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.85;
        articles.forEach(article => {
            const articleTop = article.getBoundingClientRect().top;
            if (articleTop < triggerBottom) {
                article.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});

// Data proyek
const projectData = {
    "Customer Analytics Dashboard": {
        img: "image/contoh-project.png",
        desc: "Dashboard interaktif untuk memprediksi kebiasaan customer."
    },
    "Customer Churn Prediction": {
        img: "image/contoh-project.png",
        desc: "Model machine learning untuk memprediksi pelanggan yang berpotensi berhenti berlangganan."
    },
    "Distribusi Customer": {
        img: "image/contoh-project.png",
        desc: "Distibusi Customer berdasarkan wilayah dan target."
    }
};

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalDesc = document.getElementById("modal-description");
const closeBtn = document.querySelector(".close-btn");

// Event klik pada setiap item project
document.querySelectorAll("#projects ul li").forEach(item => {
    item.addEventListener("click", () => {
        const title = item.textContent;
        modalTitle.textContent = title;
        modalImage.src = projectData[title].img;
        modalDesc.textContent = projectData[title].desc;
        modal.style.display = "flex";
    });
});

// Tutup modal
closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});
