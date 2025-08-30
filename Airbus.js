// ================== MAPA DE ASSENTOS ==================
const selectedSeats = [];

function selectSeat(seat) {
    if (seat.classList.contains("occupied")) return;

    if (seat.classList.contains("selected")) {
        seat.classList.remove("selected");
        const index = selectedSeats.indexOf(seat);
        if (index > -1) selectedSeats.splice(index, 1);
    } else {
        seat.classList.add("selected");
        selectedSeats.push(seat);
    }

    updateReservationSummary();
}

// ================== ATUALIZAÇÃO DO RESUMO ==================
function updateReservationSummary() {
    const seatNumbers = selectedSeats.map((seat, i) => `Assento ${i + 1}`).join(", ");
    const reservationSummary = document.querySelector(".reservation-summary");

    if (reservationSummary) {
        reservationSummary.innerHTML = `
            <h2>Resumo da Reserva</h2>
            <p><strong>Voo escolhido:</strong> Origem/Destino, horários</p>
            <p><strong>Classe selecionada:</strong> Econômica</p>
            <p><strong>Assento(s) escolhido(s):</strong> ${seatNumbers || "Nenhum"}</p>
            <p><strong>Valor total:</strong> R$ 500,00</p>
        `;
    }
}

// ================== FORMULÁRIO DE PASSAGEIRO ==================
const passengerForm = document.querySelector(".passenger-data form");
if (passengerForm) {
    passengerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // Validação simples
        const name = this.querySelector('input[placeholder="Nome completo"]').value.trim();
        const documentInput = this.querySelector('input[placeholder*="Documento"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const phone = this.querySelector('input[type="tel"]').value.trim();
        const terms = this.querySelector('input[type="checkbox"]').checked;

        if (!name || !documentInput || !email || !phone) {
            alert("Preencha todos os campos obrigatórios!");
            return;
        }
        if (!terms) {
            alert("Aceite os termos e condições para continuar.");
            return;
        }

        // Simula envio do formulário
        alert("Dados do passageiro enviados com sucesso!");
        document.querySelector(".confirmation").scrollIntoView({ behavior: "smooth" });
    });
}

// ================== BOTÃO DE CONFIRMAÇÃO ==================
const confirmButton = document.querySelector(".confirmation button");
if (confirmButton) {
    confirmButton.addEventListener("click", () => {
        window.print();
    });
}

// ================== FORMULÁRIO DE BUSCA DE VOOS ==================
const flightSearchForm = document.querySelector(".flight-search form");
if (flightSearchForm) {
    flightSearchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Busca realizada! Mostrando resultados de voos...");
        document.querySelector(".flight-results").scrollIntoView({ behavior: "smooth" });
    });
}

// ================== FAQ TOGGLE ==================
const faqItems = document.querySelectorAll(".faq details");
faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
        faqItems.forEach(other => {
            if (other !== item) other.removeAttribute("open");
        });
    });
});
