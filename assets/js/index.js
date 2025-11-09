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
            total = inAmount.value / dolar[0].valor;
        }
        if(currSelect.value === "euro") {
            const euro = await getCurrency("euro");
            total = inAmount.value / euro[0].valor;
        }

        out.textContent = String(total);  
    }
}