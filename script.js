function buscar() {
    var box = document.getElementById('box');
    box.innerHTML = "BUSCANDO...";

    fetch('https://valorant-api.com/v1/weapons/skins?language=pt-BR')
        .then(function(res) { return res.json(); })
        .then(function(json) {
            var skins = json.data;
            
            var skinsComFoto = skins.filter(s => s.displayIcon != null);
            
            var sorteio = Math.floor(Math.random() * skinsComFoto.length);
            var skin = skinsComFoto[sorteio];

            box.innerHTML = 
                "<b>ARMA:</b><br>" + skin.displayName + "<br>" +
                "<img src='" + skin.displayIcon + "'>";
        })
        .catch(function() {
            box.innerHTML = "ERRO DE CONEXÃO!";
        });
}