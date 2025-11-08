getCurrency();

async function getCurrency() {
    const res = await fetch("https://findic.cl/api");
    const data = await res.json();
    return data;
}