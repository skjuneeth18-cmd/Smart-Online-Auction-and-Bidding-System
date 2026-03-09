// LOGIN FUNCTION
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("auctionPage").style.display = "block";
    } else {
        alert("Invalid login details");
    }
}

// LOGOUT FUNCTION
function logout() {
    document.getElementById("auctionPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

let highestBid = 500;
let auctionTime = 60;
let auctionActive = true;

const highestBidSpan = document.getElementById("highestBid");
const timeLeftSpan = document.getElementById("timeLeft");
const bidHistoryDiv = document.getElementById("bidHistory");

// PLACE BID
function placeBid() {
    if (!auctionActive) {
        alert("Auction ended!");
        return;
    }

    let bidAmount = parseInt(document.getElementById("bidAmount").value);

    if (isNaN(bidAmount)) {
        alert("Enter valid amount");
        return;
    }

    if (bidAmount > highestBid) {
        highestBid = bidAmount;
        highestBidSpan.innerText = highestBid;

        let entry = document.createElement("p");
        entry.textContent = "New Bid: $" + bidAmount;
        bidHistoryDiv.prepend(entry);
    } else {
        alert("Bid must be higher than current highest bid!");
    }
}

// TIMER
let timer = setInterval(function() {
    if (auctionTime > 0) {
        auctionTime--;
        timeLeftSpan.innerText = auctionTime;
    } else {
        clearInterval(timer);
        auctionActive = false;
        alert("Auction Ended! Winning Bid: $" + highestBid);
    }
}, 1000); 