var submitBtn = document.getElementById("submitBtn");
var stdNameInput = document.getElementById("studentName");
var fNameInput = document.getElementById("fatherName");
var rollNumInput = document.getElementById("rollNumInput");
var pstMarksInput = document.getElementById("pstInput");
var sindhiMarksInput = document.getElementById("sindhiInput");
var engMarksInput = document.getElementById("englishInput");
var phyMarksInput = document.getElementById("physicsInput");
var chemMarksInput = document.getElementById("chemistryInput");
var csMarksInput = document.getElementById("csInput");
var mathMarksInput = document.getElementById("mathInput");

var stdName = "";
var fName = "";
var rollNum = 0;
var pstMarks = 0;
var chemMarks = 0;
var sindhiMarks = 0;
var engMarks = 0;
var phyMarks = 0;
var csMarks = 0;
var mathMarks = 0;

submitBtn.addEventListener("click", () => {
    stdName = stdNameInput.value;
    fName = fNameInput.value;
    rollNum = +rollNumInput.value;
    pstMarks = +pstMarksInput.value;
    sindhiMarks = +sindhiMarksInput.value;
    engMarks = +engMarksInput.value;
    phyMarks = +phyMarksInput.value;
    chemMarks = +chemMarksInput.value;
    csMarks = +csMarksInput.value;
    mathMarks = +mathMarksInput.value;

    // Validation from your prompt-based code
    if (isNaN(stdName) === false || stdName === "" || isNaN(fName) === false || fName === "" || isNaN(rollNum) || rollNum <= 0 || isNaN(pstMarks) || pstMarks < 0 || pstMarks > 100 || isNaN(sindhiMarks) || sindhiMarks < 0 || sindhiMarks > 100 || isNaN(engMarks) || engMarks < 0 || engMarks > 100 || isNaN(phyMarks) || phyMarks < 0 || phyMarks > 100 || isNaN(chemMarks) || chemMarks < 0 || chemMarks > 100 || isNaN(csMarks) || csMarks < 0 || csMarks > 100 || isNaN(mathMarks) || mathMarks < 0 || mathMarks > 100) {
        alert("plz enter correct data");
        
    }
    else{
    // Hide form and show result
    document.querySelector(".form").classList.add("hide");
    document.querySelector(".main").classList.remove("hide");

    // Calculate marks and percentage
    var obtMarks = pstMarks + engMarks + sindhiMarks + phyMarks + chemMarks + csMarks + mathMarks;
    var totalMarks = 700;
    var percentage = (obtMarks / totalMarks) * 100;

    
    var pstStatus = pstMarks >= 50 ? "PASS" : "FAIL";
    var sindhiStatus = sindhiMarks >= 50 ? "PASS" : "FAIL";
    var engStatus = engMarks >= 50 ? "PASS" : "FAIL";
    var phyStatus = phyMarks >= 50 ? "PASS" : "FAIL";
    var chemStatus = chemMarks >= 50 ? "PASS" : "FAIL";
    var csStatus = csMarks >= 50 ? "PASS" : "FAIL";
    var mathStatus = mathMarks >= 50 ? "PASS" : "FAIL";

  
    var mainStatus =
        pstStatus === "PASS" &&
        sindhiStatus === "PASS" &&
        engStatus === "PASS" &&
        phyStatus === "PASS" &&
        chemStatus === "PASS" &&
        csStatus === "PASS" &&
        mathStatus === "PASS"
            ? "PASS"
            : "FAIL";

    // Update DOM
    document.getElementById("rollNumTd").innerText = rollNum;
    document.getElementById("stdNameTd").innerText = stdName;
    document.getElementById("FNameTd").innerText = fName;

    document.getElementById("pst-td").innerText = pstMarks;
    document.getElementById("sindhi-td").innerText = sindhiMarks;
    document.getElementById("eng-td").innerText = engMarks;
    document.getElementById("phy-td").innerText = phyMarks;
    document.getElementById("chem-td").innerText = chemMarks;
    document.getElementById("CS-td").innerText = csMarks;
    document.getElementById("math-td").innerText = mathMarks;

    document.getElementById("pst-status").innerText = pstStatus;
    document.getElementById("sindhi-status").innerText = sindhiStatus;
    document.getElementById("eng-status").innerText = engStatus;
    document.getElementById("phy-status").innerText = phyStatus;
    document.getElementById("chem-status").innerText = chemStatus;
    document.getElementById("CS-status").innerText = csStatus;
    document.getElementById("math-status").innerText = mathStatus;

    document.getElementById("obt-marks").innerText = obtMarks;
    document.getElementById("main-status").innerText = mainStatus;
    document.getElementById("percentage-td").innerText = `${Math.floor(percentage)}%`;
    }
    

    
});