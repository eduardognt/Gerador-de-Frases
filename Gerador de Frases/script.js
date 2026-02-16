var frases = [
    "A vida é como andar de bicicleta. Para manter o equilíbrio, você precisa se mover.",
    "A mente que se abre a uma nova ideia jamais voltará ao seu tamanho original.",
    "Não é que eu seja inteligente, é que eu fico com os problemas por mais tempo.",
    "Lembre-se que as pessoas podem tirar tudo de você, menos o seu conhecimento.",
    "A criatividade é a inteligência se divertindo.",
    "O importante é não deixar de questionar.",
    "A experiência mais bela que podemos ter é o misterioso.",
    "A ciência sem a religião é manca, a religião sem a ciência é cega.",
    "O mundo não está ameaçado pelas pessoas más, e sim por aquelas que permitem a maldade.",
]

novaFrase();

function novaFrase(){
    var fraseRandom = Math.floor(Math.random() * (frases.length));
    document.getElementById('campoFrases').innerHTML = frases[fraseRandom];
}