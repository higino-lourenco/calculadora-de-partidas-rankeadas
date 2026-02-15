

function calculadoraPartidasRankeadas(quantiVitorias, quantiDerrotas){
    let saldoDeRank = quantiVitorias - quantiDerrotas;
    return saldoDeRank;
}

function rank(saldoDeRank){
    if(saldoDeRank <= 10)   return "Ferro";
    else if(saldoDeRank <= 20)   return "Bronze";
    else if(saldoDeRank <= 50)   return "Prata";
    else if(saldoDeRank <= 80)  return "Ouro";
    else if(saldoDeRank <= 90) return "Diamante";
    else if(saldoDeRank <= 100) return "Lendário";
    else    return "Imortal";
}

console.log(calculadoraPartidasRankeadas(500, 90));
console.log(rank(calculadoraPartidasRankeadas(500, 90)));


