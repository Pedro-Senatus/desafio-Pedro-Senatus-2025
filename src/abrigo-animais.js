class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    const brinquedosConhecidos = new Set(['RATO', 'BOLA', 'LASER', 'NOVELO', 'CAIXA', 'SKATE']);

    const brinquedosP1 = brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase());
    const brinquedosP2 = brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase());
    const ordemAnimaisArr = ordemAnimais.split(',').map(a => a.trim());
    const animaisAdotados = { 'pessoa 1': 0, 'pessoa 2': 0 };

    // Validações
    if (new Set(brinquedosP1).size !== brinquedosP1.length || new Set(brinquedosP2).size !== brinquedosP2.length) {
      return { erro: 'Brinquedo inválido', lista: false };
    }
    if ([...brinquedosP1, ...brinquedosP2].some(b => !brinquedosConhecidos.has(b))) {
      return { erro: 'Brinquedo inválido', lista: false };
    }
    if (new Set(ordemAnimaisArr).size !== ordemAnimaisArr.length) {
      return { erro: 'Animal inválido', lista: false };
    }
    for (const animalNome of ordemAnimaisArr) {
      if (!animais[animalNome]) {
        return { erro: 'Animal inválido', lista: false };
      }
    }

    const aptoParaAdocao = (brinquedosPessoa, animal) => {
      if (animal.tipo === 'jabuti') {
        return brinquedosPessoa.some(b => animal.brinquedos.includes(b)) && ordemAnimaisArr.length > 1;
      }
      
      const brinquedosAnimal = animal.brinquedos;
      const brinquedosPessoaSet = new Set(brinquedosPessoa);

      if (animal.tipo === 'gato') {
        const brinquedosComuns = brinquedosPessoa.filter(b => brinquedosAnimal.includes(b));
        return brinquedosComuns.length === brinquedosAnimal.length && brinquedosComuns.every((b, i) => b === brinquedosAnimal[i]);
      }

      let brinquedoIndex = 0;
      for (const brinquedo of brinquedosPessoa) {
        if (brinquedoIndex < brinquedosAnimal.length && brinquedo === brinquedosAnimal[brinquedoIndex]) {
          brinquedoIndex++;
        }
      }
      return brinquedoIndex === brinquedosAnimal.length;
    };

    const resultados = ordemAnimaisArr.reduce((acc, animalNome) => {
      const animal = animais[animalNome];
      let pessoa = 'abrigo';

      const p1Apta = aptoParaAdocao(brinquedosP1, animal);
      const p2Apta = aptoParaAdocao(brinquedosP2, animal);

      if (p1Apta && p2Apta) {
        pessoa = 'abrigo';
      } else if (p1Apta && animaisAdotados['pessoa 1'] < 3) {
        pessoa = 'pessoa 1';
        animaisAdotados['pessoa 1']++;
      } else if (p2Apta && animaisAdotados['pessoa 2'] < 3) {
        pessoa = 'pessoa 2';
        animaisAdotados['pessoa 2']++;
      }

      acc.push(`${animalNome} - ${pessoa}`);
      return acc;
    }, []).sort();

    return {
      lista: resultados,
      erro: false
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };