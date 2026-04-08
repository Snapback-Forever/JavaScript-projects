// Global variables
let price = 19.50;
let cid = [
    ["PENNY", 1.01],
    ["NICKEL", 2.05],
    ["DIME", 3.1],
    ["QUARTER", 4.25],
    ["ONE", 90],
    ["FIVE", 55],
    ["TEN", 20],
    ["TWENTY", 60],
    ["ONE HUNDRED", 100]
];

// Currency values
const currencyValues = {
    "PENNY": 0.01,
    "NICKEL": 0.05,
    "DIME": 0.10,
    "QUARTER": 0.25,
    "ONE": 1.00,
    "FIVE": 5.00,
    "TEN": 10.00,
    "TWENTY": 20.00,
    "ONE HUNDRED": 100.00
};

// Get DOM elements
const cashInput = document.getElementById('cash');
const purchaseBtn = document.getElementById('purchase-btn');
const changeDueDiv = document.getElementById('change-due');

// Function to round to two decimal places
function roundToTwoDecimals(num) {
    return Math.round(num * 100) / 100;
}

// Cash register function
function checkCashRegister(price, cash, cid) {
    // Calculate total change due
    const changeDue = roundToTwoDecimals(cash - price);
    
    // Calculate total cash in drawer
    const totalCashInDrawer = roundToTwoDecimals(
        cid.reduce((sum, currency) => sum + currency[1], 0)
    );

    // If cash provided is less than price
    if (cash < price) {
        alert("Customer does not have enough money to purchase the item");
        return null;
    }

    // If cash is exactly the price
    if (cash === price) {
        changeDueDiv.textContent = "No change due - customer paid with exact cash";
        return null;
    }

    // If total cash in drawer is less than change due
    if (totalCashInDrawer < changeDue) {
        changeDueDiv.textContent = "Status: INSUFFICIENT_FUNDS";
        return null;
    }

    // If total cash in drawer exactly matches change due
    if (totalCashInDrawer === changeDue) {
        changeDueDiv.textContent = `Status: CLOSED ${cid.map(c => `${c[0]}: $${c[1]}`).join(' ')}`;
        return null;
    }

    // Sort currency from highest to lowest
    const sortedCurrency = cid.slice().sort((a, b) => 
        currencyValues[b[0]] - currencyValues[a[0]]
    );

    let remainingChange = changeDue;
    const changeToReturn = [];

    // Iterate through sorted currency
    for (let [currencyName, currencyAmount] of sortedCurrency) {
        const currencyValue = currencyValues[currencyName];
        let currencyToReturn = 0;

        // Calculate how much of this currency can be used
        while (remainingChange >= currencyValue && currencyAmount > 0) {
            remainingChange = roundToTwoDecimals(remainingChange - currencyValue);
            currencyAmount = roundToTwoDecimals(currencyAmount - currencyValue);
            currencyToReturn = roundToTwoDecimals(currencyToReturn + currencyValue);
        }

        // Add to change if any currency was used
        if (currencyToReturn > 0) {
            changeToReturn.push([currencyName, currencyToReturn]);
        }

        // If no more change is due, break
        if (remainingChange === 0) break;
    }

    // Check if exact change could be made
    if (remainingChange > 0) {
        changeDueDiv.textContent = "Status: INSUFFICIENT_FUNDS";
        return null;
    }

    // Format and display change
    const changeString = changeToReturn
        .map(change => `${change[0]}: $${change[1].toFixed(2)}`)
        .join(' ');
    
    changeDueDiv.textContent = `Status: OPEN ${changeString}`;
    return null;
}

// Event listener for purchase button
purchaseBtn.addEventListener('click', () => {
    const cash = parseFloat(cashInput.value);
    checkCashRegister(price, cash, cid);
});