function analisarSolo(){

    const umidadeAr = document.getElementById("umidadeAr").value;
    const temperatura = document.getElementById("temperatura").value;
    const solo = document.getElementById("solo").value;
const cultura =
document.getElementById("cultura").value;
    if(
    cultura === "" ||
    umidadeAr === "" ||
    temperatura === "" ||
    solo === ""
){
        alert("Preencha todos os campos.");
        return;
    }

    const leitura = Number(solo);

    let status = "";
    let recomendacao = "";
    let progresso = 0;

    if(leitura >= 200 && leitura <= 300){

        status = "💧 SOLO ENCHARCADO";

        recomendacao =
        "Excesso de água detectado. Evite irrigação e monitore a drenagem da área.";

        progresso = 20;

    }

    else if(leitura >= 301 && leitura <= 399){

        status = "🌿 SOLO MUITO ÚMIDO";

        recomendacao =
        "Solo com alta disponibilidade hídrica. Irrigação não recomendada neste momento.";

        progresso = 40;

    }

    else if(leitura >= 400 && leitura <= 600){

        status = "✅ SOLO IDEAL";

        recomendacao =
        "Condição ideal para a maioria das culturas.";

        progresso = 70;

    }

    else if(leitura >= 601 && leitura <= 799){

        status = "⚠️ SOLO SECO";

        recomendacao =
        "Acompanhe a umidade e considere irrigação preventiva.";

        progresso = 85;

    }

    else if(leitura >= 800){

        status = "🔴 SOLO CRÍTICO";

        recomendacao =
        "Baixa disponibilidade de água. Irrigação recomendada imediatamente.";

        progresso = 100;

    }

    if(Number(temperatura) > 35){

        recomendacao +=
        " Temperatura elevada aumenta a evaporação da água do solo.";
    }

    if(Number(umidadeAr) < 40){

        recomendacao +=
        " Baixa umidade do ar favorece o estresse hídrico.";
    }
switch(cultura){

    case "soja":
        recomendacao +=
        " A soja necessita de disponibilidade hídrica estável principalmente durante florescimento e enchimento de grãos.";
    break;

    case "milho":
        recomendacao +=
        " O milho é bastante sensível à falta de água durante o florescimento.";
    break;

    case "trigo":
        recomendacao +=
        " O trigo apresenta melhor desempenho em solos bem drenados e com umidade equilibrada.";
    break;

    case "aveia":
        recomendacao +=
        " A aveia adapta-se bem a temperaturas mais baixas, porém requer monitoramento da umidade.";
    break;

    case "tabaco":
        recomendacao +=
        " O tabaco necessita controle rigoroso da umidade para garantir qualidade das folhas.";
    break;

    case "cana":
        recomendacao +=
        " A cana-de-açúcar possui elevada demanda hídrica durante períodos de crescimento ativo.";
    break;
}
    document.getElementById("status").innerText = status;

    document.getElementById("sensorValor").innerText = leitura;

    document.getElementById("tempValor").innerText =
    temperatura + "°C";

    document.getElementById("arValor").innerText =
    umidadeAr + "%";

    document.getElementById("textoRecomendacao").innerText =
    recomendacao;

    document.getElementById("barraSolo").style.width =
    progresso + "%";
}