function dobrar(arrayDeNumeros) {

    return arrayDeNumeros.map(numero => numero * 2);
  }
    
  const entrada = [1, 2, 3];
  const saida = dobrar(entrada);
  
  console.log("Entrada:", entrada);
  console.log("Saída esperada:", [2, 4, 6]);
  console.log("Saída obtida:", saida);