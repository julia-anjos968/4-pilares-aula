class NaveEspacial {
    // Atributos (default - automático)
    #estaVoando;

    //Métodos
    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }

    voar() {
        this.#estaVoando = true;
        return `${this.nome} está voando pelo espaço!`;
    }

    pousar() {
        this.#estaVoando = false;
    }

    receberInfo() {
        return this.#estaVoando ? 'Sim' : 'Não';
    }
}

// Criando classe NaveJedi
class NaveJedi extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} ativou o hiperespaco sob o comando do mestre ${this.mestre} !`;
    }
}

// Criando classe NaveSith
class NaveSith extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaco sob o comando do malvado e brabo Lorde ${this.mestre}!`;
    }
}

// Criando uma instância da classe NaveEspecial - Objeto
const minhaNave = new NaveEspacial('Millennium Falcon');
const minhaNaveJedi = new NaveJedi('X-Wing', 'Luke');
const minhaNaveSith = new NaveSith('Estrela da Morte', 'Darth Vader');

console.log(minhaNave.voar());
console.log(minhaNaveJedi.voar());
console.log(minhaNaveSith.voar());

console.log(minhaNave.voar());
console.log(minhaNaveJedi.ativarHiperespaco());
console.log(minhaNaveSith.ativarHiperespaco());
