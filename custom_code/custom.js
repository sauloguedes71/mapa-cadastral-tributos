(function () {
    var camada = lyr_TodasasQuadras_1;

    function normSetor(s) {
        var m = String(s || '').match(/(\d+)/);
        return m ? m[1].padStart(2, '0') : null;
    }

    function normQuadra(q) {
        var t = String(q || '').trim().toUpperCase();
        return /^\d+$/.test(t) ? t.padStart(3, '0') : t;
    }

    function irParaQuadra(setor, quadra) {
        var s = normSetor(setor);
        var q = normQuadra(quadra);
        if (!s || !q) return false;

        var feicao = camada.getSource().getFeatures().find(function (f) {
            return normSetor(f.get('layer')) === s && normQuadra(f.get('Name')) === q;
        });

        if (!feicao) {
            alert('Quadra ' + q + ' não encontrada no Setor ' + s + '.');
            return false;
        }

        map.getView().fit(feicao.getGeometry().getExtent(), {
            padding: [80, 80, 80, 80],
            duration: 600,
            maxZoom: 19
        });
        return true;
    }

    var inputSetor = document.getElementById('busca-setor');
    var inputQuadra = document.getElementById('busca-quadra');
    var botao = document.getElementById('btn-busca');

    function buscar() {
        if (irParaQuadra(inputSetor.value, inputQuadra.value)) {
            history.replaceState(null, '',
                '#setor=' + encodeURIComponent(normSetor(inputSetor.value)) +
                '&quadra=' + encodeURIComponent(normQuadra(inputQuadra.value)));
        }
    }

    botao.addEventListener('click', buscar);
    [inputSetor, inputQuadra].forEach(function (el) {
        el.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') buscar();
        });
    });

    var params = new URLSearchParams(location.hash.slice(1));
    if (params.get('setor') && params.get('quadra')) {
        inputSetor.value = params.get('setor');
        inputQuadra.value = params.get('quadra');
        setTimeout(function () {
            irParaQuadra(inputSetor.value, inputQuadra.value);
        }, 300);
    }
})();