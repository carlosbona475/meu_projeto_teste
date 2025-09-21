const botaoCalcular = document.getElementById('calcular');
const resultadoDiv = document.getElementById('resultado');

function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Validação dos inputs
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.innerHTML = `<p style="color: red;">Por favor, insira valores válidos.</p>`;
        return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2); // Formata para 2 casas decimais

    let classificacao = '';
    let cor = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        cor = 'orange';
    } else if (imc < 24.9) {
        classificacao = 'Peso normal';
        cor = 'green';
    } else if (imc < 29.9) {
        classificacao = 'Sobrepeso';
        cor = 'orange';
    } else {
        classificacao = 'Obesidade';
        cor = 'red';
    }

    resultadoDiv.innerHTML = `
        <p>Seu IMC é: <strong>${imcFormatado}</strong></p>
        <p style="color: ${cor};">Classificação: <strong>${classificacao}</strong></p>
    `;
}

botaoCalcular.addEventListener('click', calcularIMC);