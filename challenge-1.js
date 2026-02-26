let firstName = "Morgan"


let age = 26


let annualIncome = 21000


let creditScore = 750


let isCitizen = true


let hasCriminalRecord = false

// standard Account Qualifications

if (age >= 18 && isCitizen === true && hasCriminalRecord === false) {
    console.log("Account Approved")
} else if (age < 18 || isCitizen === true || hasCriminalRecord === true){
    console.log("Account Denied")
}
let accountApproved = true

// Premium Qualification

if (annualIncome > 100000 && creditScore >= 720 && accountApproved === true) {
    console.log("Premium Approved")
} else if (annualIncome < 100000 || creditScore < 720 || accountApproved === false) {
    console.log("Standard Account Only")
}

// Risk Flag

if (creditScore < 600 || annualIncome < 25000) {
    console.log("Flag for Review")
} else if (creditScore >= 600 || annualIncome >= 25000) {
    console.log("No Risk Flags")
}

// Strect Goals
if (creditScore < 550) {
    console.log("High")
} else if (creditScore > 550 && creditScore < 650) {
    console.log("Medium")
} else if (creditScore > 550){
    console.log("Low")
}