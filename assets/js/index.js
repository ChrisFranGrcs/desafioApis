let usdFormat = new Intl.NumberFormat(
    "en-US",
    {style: "currency",
    currency: "USD"}
);
const euroFormat = new Intl.NumberFormat(
    "es-Es",
    {   style: "currency",
        currency: "EUR"
    }
);

const btn = document.querySelector(".btn");
btn.addEventListener("click",render);

/* Devuelve una lista con el valor de los 10 ultimas dias */
async function getCurrency(currency) {
    const res = await fetch(`https://findic.cl/api/${currency}`);
    const data = await res.json();
    return data.serie.slice(0,10);
}

async function render() {
    const inAmount = document.querySelector(".amount");
    const currSelect = document.querySelector(".currSelect");
    const out = document.querySelector(".out");
    let total = 0;

    if( !isNaN(inAmount.value) && inAmount.value > 0) {
        if(currSelect.value === "dolar") {
            const dolar = await getCurrency("dolar");
            total = usdFormat.format(inAmount.value / dolar[0].valor);
            makeChart(dolar);
        }
        if(currSelect.value === "euro") {
            const euro = await getCurrency("euro");
            total = euroFormat.format(inAmount.value / euro[0].valor);
            makeChart(euro);
        }

        out.textContent = String(total);  
    }
}

function makeChart(currList) {
    const page = document.querySelector(".chart");
    if (page.childNodes.length != 0) {
        page.removeChild(page.firstChild);
    }
    const cv = document.createElement("canvas");
    cv.classList="chart--light";
    page.appendChild(cv);

    const config = {
        type: "line",
        data: {
            labels: currList.map(row => row.fecha),
            datasets: [
                {
                    label: "Valor los ultimos 10 dias",
                    data: currList.map(row => row.valor)
                }
            ]
        }
    }
    const currChart = new Chart(cv, config);
    console.log(currChart.id);

}