

import { By } from 'selenium-webdriver'  //ES Module
import { Options, Driver } from "selenium-webdriver/chrome.js";
import { LP1, LP4, LBD, IA, SM, LP6, PP } from './modelos/index.js'

//PASSOS
//PASSO 1 - RODE O SCRIPT
//chrome.exe --remote-debugging-port=9111 --user-data-dir="C:/teste-profile-remover-depois"
//msedge.exe --remote-debugging-port=9111 --user-data-dir="C:/teste-profile-remover-depois"

//PASSO 2 - ACESSE A PÁGINA QUE IRÁ RECEBER OS COMANDOS

async function teste() {

    // ============ Configurações ==================== ///
    //Aulas
    const planos = LP1;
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
    console.log(btnEditar);
    console.log('TOTAL AULAS: ', btnEditar.length);
    for(let i = 0; i < btnEditar.length; i++) {
        console.log('A');
        console.log(btnEditar[i]);
        await btnEditar[i].click();
        
        await driver.manage().setTimeouts({ implicit: 2000 });
        
        console.log(`ABRIU AULA ${i+1} - OK`)
        
        
        const campoPrevisto = await driver.findElement(By.xpath(`/html/body/app-root/ng-component/div/edu-lesson-plan/edu-lesson-plan-edit/po-modal/div/div[2]/div/div/div[2]/form/div[2]/div[1]/po-textarea/po-field-container/div/div[2]/textarea`));
        const campoRealizado = await driver.findElement(By.xpath(`/html/body/app-root/ng-component/div/edu-lesson-plan/edu-lesson-plan-edit/po-modal/div/div[2]/div/div/div[2]/form/div[2]/div[3]/po-textarea/po-field-container/div/div[2]/textarea`));
        await campoPrevisto.sendKeys(planos[Math.floor(i/2)])
        await campoRealizado.sendKeys(planos[Math.floor(i/2)])


        const btnSalvar = await driver.findElement(By.xpath(`/html/body/app-root/ng-component/div/edu-lesson-plan/edu-lesson-plan-edit/po-modal/div/div[2]/div/div/po-modal-footer/div/po-button[2]/button`));
        await btnSalvar.click();
        console.log(`AULA ${Math.floor(i/2)+1} - ${(i%2)+1} - OK`)
        await new Promise(resolve => setTimeout(resolve, 1000)); //Espera carregar a tela por 1 segundo (Se for pouco, aumentar)
        btnEditar = await driver.findElements(By.className('po-table-single-action po-clickable ng-star-inserted')); //Atualiza as infomrações dos botões
    }

    console.log(' --- FIM --- ')
    
}

teste();
