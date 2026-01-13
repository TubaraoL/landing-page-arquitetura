var setaDireita = window.document.getElementById("seta-direita")
var casaum = window.document.getElementById("casaum")
var casadois = window.document.getElementById("casadois")
var casatres = window.document.getElementById("casatres")
var setaEsquerda = window.document.getElementById("seta-esquerda")

function RolarParaDireita() {
    casaum.style = "display:none"
    casatres.style = "display:flex"
    setaDireita.style = "display:none"
    setaEsquerda.style = "display:flex; margin-top:65px"
}

function RolarParaEsquerda () {
    casaum.style = "display: flex"
    casatres.style = "display: none"
    setaDireita.style = "display: flex; margin-top:55px"
    setaEsquerda.style = "display:none"
}