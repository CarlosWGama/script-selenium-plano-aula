

import { By } from 'selenium-webdriver'  //ES Module
import { Options, Driver } from "selenium-webdriver/chrome.js";
import { LP1, LP4, PEC4, LBD, IA, SM, LP6, PP } from './modelos/index.js'
import  promptSync from 'prompt-sync';

//PASSOS
//PASSO 1 - RODE O SCRIPT
//chrome.exe --remote-debugging-port=9111 --user-data-dir="C:/teste-profile-remover-depois"
//msedge.exe --remote-debugging-port=9111 --user-data-dir="C:/teste-profile-remover-depois"

//PASSO 2 - ACESSE A PÁGINA QUE IRÁ RECEBER OS COMANDOS

async function teste() {

    // ============ Configurações ==================== ///
    const prompt = promptSync();

    console.log(`Disciplinas:
        1 - Laboratório de Programação (LP1)
        2 - Laboratório de Banco de Dados (LBD)
        3 - Práticas Extensionistas Curriculares IV (PEC4)
        4 - Laboratório de Programação IV (LP4)
        5 - Inteligência Artificial (IA)
        6 - Sistemas Multmidias (SM)
        7 - Mobile (LP6)
        8 - Padrões de Projetos (PP)
    `)
    const input = prompt('Digite o valor da disciplina: ')
    
    //Aulas
    let planos;
    switch(input) {
        case '1':  planos = LP1; break;
        case '2':  planos = LBD; break;
        case '3':  planos = PEC4; break;
        case '4':  planos = LP4; break;
        case '5':  planos = IA; break;
        case '6':  planos = SM; break;
        case '7':  planos = LP6; break;
        case '8':  planos = PP; break;
        default:
                console.log('Valor inválido');
                process.abort();
    }

    // --------------------------------------------------------------------------------------
    let aulaInicial = prompt('\nDigite o número da aula que deseja começar ou nada para começar na aula 1: ')
    aulaInicial = (!aulaInicial ? 0 : Number(aulaInicial) - 1);
        
    // --------------------------------------------------------------------------------------
    let qtAulas = prompt('\nA disciplina usa quantos horários por aula (2,3...)? (Caso não informe nada, o padrão será 2) ')
    qtAulas = (!qtAulas ? 2 : Number(qtAulas));
    

    // --------------------------------------------------------------------------------------
    // =================== SCRIPT AUTOMAÇÃO ======================= //
    //new Builder().forBrowser().build() = Cria uma conexão com o navegador
    console.log('CONECTANDO COM O BROWSER');
    const options = new Options();
    options.debuggerAddress("127.0.0.1:9111")
    const driver = Driver.createSession(options)
    console.log('BROWSER CONECTADO');
    
    // ============ CLICA NO BOTÃO DE EDITAR
    console.log('ABRINDO CAMPOS');
    //Abre o botão de fitlro
    let btnEditar = await driver.findElements(By.className('po-table-single-action po-clickable ng-star-inserted'));
    //console.log(btnEditar);
    console.log('TOTAL AULAS: ', btnEditar.length);
    for(let i = aulaInicial; i < btnEditar.length; i++) {
        await btnEditar[i].click();
        
        await driver.manage().setTimeouts({ implicit: 2000 });
        
        console.log(`ABRIU AULA ${i+1} - OK`)
        
        
        const campoPrevisto = await driver.findElement(By.xpath(`/html/body/app-root/ng-component/div/edu-lesson-plan/edu-lesson-plan-edit/po-modal/div/div[2]/div/div/div[2]/form/div[2]/div[1]/po-textarea/po-field-container/div/div[2]/textarea`));
        const campoRealizado = await driver.findElement(By.xpath(`/html/body/app-root/ng-component/div/edu-lesson-plan/edu-lesson-plan-edit/po-modal/div/div[2]/div/div/div[2]/form/div[2]/div[3]/po-textarea/po-field-container/div/div[2]/textarea`));
        await campoPrevisto.sendKeys(planos[Math.floor(i/qtAulas)])
        await campoRealizado.sendKeys(planos[Math.floor(i/qtAulas)])


        const btnSalvar = await driver.findElement(By.xpath(`/html/body/app-root/ng-component/div/edu-lesson-plan/edu-lesson-plan-edit/po-modal/div/div[2]/div/div/po-modal-footer/div/po-button[2]/button`));
        await btnSalvar.click();
        console.log(`AULA ${Math.floor(i/qtAulas)+1} - ${(i%qtAulas)+1} - OK`)
        await new Promise(resolve => setTimeout(resolve, 2000)); //Espera carregar a tela por 1 segundo (Se for pouco, aumentar)
        btnEditar = await driver.findElements(By.className('po-table-single-action po-clickable ng-star-inserted')); //Atualiza as infomrações dos botões
    }

    console.log(' --- FIM --- ')
    
}

teste();
