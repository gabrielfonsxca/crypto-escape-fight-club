function criptografar(mensagem, chave) {
    mensagem = mensagem.toUpperCase();
    chave = chave.toUpperCase();

    let resultado = "";
    let indiceChave = 0;

    for (let i = 0; i < mensagem.length; i++) {

        const letra = mensagem[i];

        if (letra >= "A" && letra <= "Z") {
        //transforma letra em numero para a tabela Vigenère 
            const m = letra.charCodeAt(0) - 65;

            const k = chave.charCodeAt(
                indiceChave % chave.length
            ) - 65;

            const c = (m + k) % 26;
            // transforma numero em letra da tabela de Vigenère para a ASCII
            resultado += String.fromCharCode(c + 65);

            indiceChave++;

        } else {
            resultado += letra;
        }
    }

    return resultado;
}

function descriptografar(mensagem, chave) {
    mensagem = mensagem.toUpperCase();
    chave = chave.toUpperCase();

    let resultado = "";
    let indiceChave = 0;

    for (let i = 0; i < mensagem.length; i++) {

        const letra = mensagem[i];

        if (letra >= "A" && letra <= "Z") {

            const c = letra.charCodeAt(0) - 65;

            const k = chave.charCodeAt(
                indiceChave % chave.length
            ) - 65;

            const m = (c - k + 26) % 26;

            resultado += String.fromCharCode(m + 65);

            indiceChave++;

        } else {
            resultado += letra;
        }
    }

    return resultado;
}