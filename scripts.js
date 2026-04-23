// criando a classe 
class Parquimetro {
    calcular(valor){
        if(valor < 1){
            return  {
                mensagem: "Valor insuficiente",
                tempo: 0,
                troco: 0
            }
        }else if(valor >=1 && valor < 1.75){
            return {
                mensagem: "Tempo: 30 minutos",
                tempo: 30,
                troco: valor - 1
            }
        }else if(valor >= 1.75 && valor < 3){
            return {
                mensagem: "Tempo: 60 minutos",
                tempo: 60,
                troco: valor - 1.75
            }
        }else{
            return{
                mensagem: "Tempo: 120 minutos",
                tempo: 120,
                troco: valor - 3
            }
        }
    }
}

function calcularParquimetro(){
    let valor = Number(document.getElementById("valor").value);
    console.log("valor:", valor)
    let parquimetro = new Parquimetro(); //criando objeto
    let retorno = parquimetro.calcular(valor); //criando metodo
    console.log("retorno:", retorno)
    let resultado = document.getElementById("resultado");
    console.log("div resultado:", resultado)
    /*para usar as informações salvas dentro de retorno, coloca o . (ponto) ex: retorno.troco
    //  retorno = objeto
        retorno.mensagem = pega o texto
        retorno. troco = pega o valor

        innerHTML mostra na tela
    */
    resultado.innerHTML = `${retorno.mensagem} <br> Troco: R$ ${retorno.troco.toFixed(2)}`;
}
