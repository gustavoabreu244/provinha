function somarArray(array) {
    let soma = 0;

    for (let i = 0; i < array.length; i++) {
        soma += array[i];
    }
    
    return soma;
}
  
  const entrada = [2, 4, 6];
  const saida = somarArray(entrada);
  
  console.log('Entrada:', entrada); 
  console.log('Saída esperada: 12');
  console.log('Saída da função:', saida); 