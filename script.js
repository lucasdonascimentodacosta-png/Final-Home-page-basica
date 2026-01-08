/* ===============================
   DADOS DO DASHBOARD
================================ */
const dadosDashboard = {
    dia: {
        acessos: [20, 35, 40, 30],
        status: [3, 1, 6]
    },
    semana: {
        acessos: [120, 190, 300, 250, 220, 310, 280],
        status: [12, 7, 19]
    },
    mes: {
        acessos: [900, 850, 1000, 1100],
        status: [45, 18, 62]
    }
};

/* ===============================
   RELÓGIO + DATA
================================ */
function atualizarTempo() {
    const agora = new Date();

    const h = String(agora.getHours()).padStart(2, '0');
    const m = String(agora.getMinutes()).padStart(2, '0');
    const s = String(agora.getSeconds()).padStart(2, '0');

    const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const meses = [
        "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
        "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"
    ];

    document.getElementById("relogio").innerText = `${h}:${m}:${s}`;
    document.getElementById("data").innerText =
        `${dias[agora.getDay()]}, ${agora.getDate()} de ${meses[agora.getMonth()]}`;
}

setInterval(atualizarTempo, 1000);
atualizarTempo();

/* ===============================
   CLIMA
================================ */
const apiKey = "API_KEY";
const cidade = "Vitoria,BR";

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiKey}&units=metric&lang=pt_br`)
    .then(res => res.json())
    .then(dados => {
        document.getElementById("clima").innerText =
            `${dados.name}: ${Math.round(dados.main.temp)}°C`;
    })
    .catch(() => {
        document.getElementById("clima").innerText = "Clima indisponível";
    });

/* ===============================
   GRÁFICOS DINÂMICOS
================================ */
let graficoLinha;
let graficoBarra;

function criarGraficos(periodo) {
    const dados = dadosDashboard[periodo];

    if (graficoLinha) graficoLinha.destroy();
    if (graficoBarra) graficoBarra.destroy();

    graficoLinha = new Chart(document.getElementById('graficoLinha'), {
        type: 'line',
        data: {
            labels: dados.acessos.map((_, i) => `P${i + 1}`),
            datasets: [{
                label: 'Acessos',
                data: dados.acessos,
                borderColor: '#38bdf8',
                backgroundColor: 'rgba(56,189,248,.2)',
                fill: true,
                tension: 0.4
            }]
        }
    });

    graficoBarra = new Chart(document.getElementById('graficoBarra'), {
        type: 'bar',
        data: {
            labels: ['Ativo', 'Pendente', 'Concluído'],
            datasets: [{
                data: dados.status,
                backgroundColor: ['#38bdf8', '#facc15', '#22c55e']
            }]
        }
    });
}

/* ===============================
   FILTROS (BOTÕES)
================================ */
function atualizarDashboard(periodo) {
    criarGraficos(periodo);
}

/* ===============================
   TEMA DARK / LIGHT
================================ */
function toggleTema() {
    document.body.classList.toggle("dark");
}

/* ===============================
   INICIALIZAÇÃO
================================ */
criarGraficos('semana');

/* ===============================
   LOGIN FAKE
================================ */
function login() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "123") {
        document.getElementById("login").style.display = "none";
    } else {
        alert("Usuário ou senha inválidos");
    }
}
