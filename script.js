function calculateLoan() {
    let amount = document.getElementById("amount").value;
    let interest = document.getElementById("interest").value;

    if (amount < 1000 || amount > 100000) {
        alert("Loan amount must be between 1,000 and 100,000 KES");
        return;
    }

    let total = amount * (1 + (interest / 100));
    document.getElementById("repayment").innerText = 
        "KES " + total.toLocaleString();
}

document.getElementById("loanForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("popup").style.display = "flex";
});

function closePopup() {
    document.getElementById("popup").style.display = "none";
}