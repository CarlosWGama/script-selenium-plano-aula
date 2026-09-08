# SCRIPT PARA INSERIR PLANOS DE AULA 

## Passos
1 - Baixe o script e instala as dependências

```
git clone git https://github.com/CarlosWGama/script-selenium-plano-aula.git .
npm install
```

2 - Adicione o Chrome nas variaveis de ambiente do seu SO.

3 - Rode o Chrome numa porta especifica, como a 9111

```shell
chrome.exe --remote-debugging-port=9111 --user-data-dir="C:/teste-profile-remover-depois"
```

4 - No novo browser que abriu, acesse a página dos planos de aula e já busque todos os planos de aula.

<img src="./doc/aulas.jpg"  />

5 - (Opcional) Caso precise adicionar alguma disciplina, adicione no arquivo modelos/index.js

```js
export const NOME_DISCIPLINA = [
    'A', // 1
    'B', // 2
    'C', // 3
    'D', // 4
    'E' // 5
]   
```
- O importe no arquivo script.js e adicione nas opções:

```js
console.log(`Disciplinas:
    1 - Laboratório de Programação (LP1)
    2 - Laboratório de Banco de Dados (LBD)
    3 - Laboratório de Programação IV (LP4)
    4 - Inteligência Artificial (IA)
    5 - Sistemas Multmidias (SM)
    6 - Mobile (LP6)
    7 - Padrões de Projetos (PP)
`)
const input = prompt('Digite o valor da disciplina: ')

//Aulas
let planos;
switch(input) {
    case '1':  planos = LP1; break;
    case '2':  planos = LBD; break;
    case '3':  planos = LP4; break;
    case '4':  planos = IA; break;
    case '5':  planos = SM; break;
    case '6':  planos = LP6; break;
    case '7':  planos = PP; break;
    default:
            console.log('Valor inválido');
            process.abort();
}
```

```js
import { LP1, BD, MOBILE, PP } from 'modelos'

const planos = LP1;
```


6 - (Passo opcional). Caso a porta do browser não seja a 9111, troque no arquivo do script.js

```js
options.debuggerAddress("127.0.0.1:9111")
```

7 - Execute o Script com o comando abaixo:

```shell
npm start
```