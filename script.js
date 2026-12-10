

import { By } from 'selenium-webdriver'  //ES Module
import { Options, Driver } from "selenium-webdriver/chrome.js";
import { LP1, LP4, PEC4, LBD, IA, SM, LP6, PP, MDS, GP2, TESI2, TESI1, PPI, GEO, GRC, GP1, ITC, GLEE, LIB, BC2, PSI, ING, BC1 } from './modelos/index.js'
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
        9 - DOL - Bases Cientificas I (BC1)
        10 - DOL - Inglês (ING)
        11 - DOL - Princípios de SI (PSI)
        12 - DOL - Bases Cientificas II (BC2)
        13 - DOL - Libras (LIB)
        14 - DOL - Gestão, Liderança, Empreenddorismo e Empregabilidade (GLEE)
        15 - DOL - Inovação, Tecnologia e Criatividade (ITC)
        16 - DOL - Gestão de Projetos I (GP1)
        17 - DOL - Gerenciamento de Redes de Computadores (GRC)
        18 - DOL - Gestão Estratégica Organizacional (GEO)
        19 - DOL - Projetos de Pesquisas em Informática (PPI)
        20 - DOL - Tópicos Especiais em Sistemas de Informação I (TESI1)
        21 - DOL - Tópicos Especiais em Sistemas de Informação II (TESI2)
        22 - DOL - Gestão de Projetos II (GP2)
        23 - DOL - Metodologia de Desenvolvimento de Software (MDS)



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
        case '9':  planos = BC1; break;
        case '10':  planos = ING; break;
        case '11':  planos = PSI; break;
        case '12':  planos = BC2; break;
        case '13':  planos = LIB; break;
        case '14':  planos = GLEE; break;
        case '15':  planos = ITC; break;
        case '16':  planos = GP1; break;
        case '17':  planos = GRC; break;
        case '18':  planos = GEO; break;
        case '19':  planos = PPI; break;
        case '20':  planos = TESI1; break;
        case '21':  planos = TESI2; break;
        case '22':  planos = GP2; break;
        case '23':  planos = MDS; break;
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

        if (planos.length <= Math.floor(i/qtAulas)) {
            console.log("- ERRO: Não tem assunto suficiente para preencher todas aulas")
            break;
        }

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
