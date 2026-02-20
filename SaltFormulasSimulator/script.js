let MetalList = [
    "Sn(IV)","Co(II)","Co(III)","Pb(IV)","Cu(I)","Li","K","Na","Ba","Ca","Mg","Sr","Al","Cr","Fe(II)","Fe(III)","Ni(II)","Zn","Pb(II)","Cu(II)","Mn(II)","Sn(II)"];
let MetalView = [
    "Sn","Co","Co","Pb","Cu","Li","K","Na","Ba","Ca","Mg","Sr","Al","Cr","Fe","Fe","Ni","Zn","Pb","Cu","Mn","Sn"];
let AcidRadicalList = ["F","Cl","Br","I","S","(SO<sub>4</sub>)","(SO<sub>3</sub>)","(NO<sub>3</sub>)","(NO<sub>2</sub>)","(PO<sub>4</sub>)","(CO<sub>3</sub>)","(SiO<sub>3</sub>)"];
let Valency = {
    'Li': 1,
    'K': 1,
    'Na': 1, 
    'Ba': 2,
    'Ca': 2, 
    'Mg': 2,
    'Sr': 2,
    'Al' : 3, 
    'Cr': 3,
    'Fe(II)': 2,
    'Fe(III)': 3,
    'Ni(II)': 2,
    'Zn': 2,
    'Pb(II)': 2, 
    'Cu(II)': 2,
    'Mn(II)': 2,
    'Sn(II)': 2,
    'Sn(IV)': 4,
    'Co(II)': 2,
    'Co(III)': 3, 
    'Pb(IV)': 4,
    'Cu(I)': 1,
    '(PO<sub>4</sub>)': 3,
    '(SO<sub>4</sub>)': 2,
    '(SO<sub>3</sub>)': 2,
    'Cl': 1,
    'Br': 1,
    'I': 1,
    '(CO<sub>3</sub>)': 2,
    '(SiO<sub>3</sub>)': 2,
    '(NO<sub>2</sub>)': 1,
    '(NO<sub>3</sub>)': 1,
    'S': 2,
    'F': 1
  }
let Answer = document.getElementById("answer")
let AnswerBlock =  document.getElementById("answer_block")
let img_matal = document.getElementById("M")
let img_acidRadical = document.getElementById("KO")
let rot_ko = 360/24
let rot_m = 360/44
let DefoltRot_m = 4
let cycleNum = 1
let NumRevolutions = 4
let check_but = document.getElementById("check")
let OnumM = 0
let OnumKO = 0
let formula = ""
let numFalseAnswer = 0
let tutorialCheck = 0
let checkContinue = 0

function Start(){
    document.getElementById("check").innerText = "Проверить"
    checkContinue = 0
    let numKO = Math.floor(Math.random() * (11))
    let numM = Math.floor(Math.random() * (21))
    OnumKO =numKO
    OnumM =numM
    numFalseAnswer = 0
    AnswerBlock.style.opacity = 0
    setTimeout('Answer.innerHTML = "<h1>></h1><h1><</h1>"', 500)
    RotateWheel(numM, numKO)
    setTimeout(AddString, 2000, numKO, numM)
    cycleNum++
    setTimeout("AnswerBlock.style.opacity = 1", 2100)
}

function RotateWheel(m , ko){
    img_acidRadical.style.transform = 'translate(20%) rotate('+(((rot_ko*2)*(ko))+rot_ko + 360*NumRevolutions*cycleNum)+'deg)'
    img_matal.style.transform = 'translate(-60%) rotate('+(((rot_m*2)*(m)) + rot_m + 360*NumRevolutions*cycleNum)+'deg)'
}

//by Anisimov Artem (Chesak)

function AddString(numKO,numM){
    Answer.innerHTML = "<h1>></h1><p id='answer_block' style='text-align: center;'>"+MetalView[numM]+"<input type='text' class='input' maxlength='1' id = 'res_m' autocomplete='off'>"+ AcidRadicalList[numKO] +"<input type='text' class='input' maxlength='1' id = 'res_ko' autocomplete='off'>"+"</p><h1><</h1>"
    formula = MetalView[numM]+"<input type='text' class='input' maxlength='1' id = 'res_m' autocomplete='off'>"+ AcidRadicalList[numKO] +"<input type='text' class='input' maxlength='1' id = 'res_ko' autocomplete='off'>"
    AnswerBlock =  document.getElementById("answer_block")
    AnswerBlock.style.opacity = 0
}
function ReturnFalse(numM,numKO){
    AnswerBlock.innerHTML = formula +  "<p>Неверно</p>"
    if (numFalseAnswer >= 3){
        AnswerBlock.innerHTML = formula +  "<p style='color: #911e20 ; font-size: 50px'>"+MetalView[numM]+ " -> "+"+"+Valency[MetalList[numM]]+", "+AcidRadicalList[numKO]+" -> "+ Valency[AcidRadicalList[numKO]]+"-" +"</p>"
    }
    document.getElementById("res_ko").style.color =  "#722400"
    document.getElementById("res_ko").style.borderBottom = "#722400 5px solid"
    document.getElementById("res_m").style.color =  "#722400"
    document.getElementById("res_m").style.borderBottom = "#722400 5px solid"
    AnswerBlock.style.color = "#722400"
    numFalseAnswer ++
}
function ReturnTrue(numM,numKO, vM, vKO){
    AnswerBlock.innerHTML = MetalView[numM]+"<sub>"+vM+"</sub>"+AcidRadicalList[numKO]+"<sub>"+vKO+"</sub>"+"<p> Верно</p>"
    AnswerBlock.style.color = "#176400"
    numFalseAnswer = 0
    document.getElementById("check").innerText = "Продолжить"
    checkContinue = 1
}
function Checking(numM,numKO){
    if (checkContinue == 1){
        Start()
        return
    }
    let resKO = document.getElementById("res_ko").value
    let resM = document.getElementById("res_m").value
    let valM = Valency[MetalList[numM]]
    let valKO = Valency[AcidRadicalList[numKO]]
    if (valM == valKO){
        if (resM == resKO){
            ReturnTrue(numM,numKO, "", "")
        }
        else{
            ReturnFalse(numM,numKO)
        }
    }else if (valM%valKO == 0){
        if (resM == "" && resKO == String(valM/valKO)){
            ReturnTrue(numM,numKO,"", valM/valKO)
        }
        else{
            ReturnFalse(numM,numKO)
        }
    }else if (valKO%valM == 0){
        if (resKO == "" && resM == String(valKO/valM)){
            ReturnTrue(numM,numKO, valKO/valM, "")
        }
        else{
            ReturnFalse(numM,numKO)
        }
    }else if (valKO%valM != 0){
        if (resKO == String(valM) && resM == String(valKO)){
            ReturnTrue(numM,numKO, valKO, valM)
        }
        else{
            ReturnFalse(numM,numKO)
        }
    }
}

function Tutorial(){
    let TutorialBlock = document.getElementById("tutorial_block")
    if (tutorialCheck == 0){
        console.log(TutorialBlock.style.opacity)
        TutorialBlock.style.visibility = "visible"
        TutorialBlock.style.opacity = 1
        tutorialCheck = 1
    }
    else{       
        TutorialBlock.style.opacity = 0
        setTimeout(() => TutorialBlock.style.visibility = "hidden", 300)
        tutorialCheck = 0
        console.log(TutorialBlock.style.opacity, false)
    }
}