// =====================
// Q1
// =====================

function validateIdentity(CIN) {
    let isPrime = true;

    if (CIN <= 1) isPrime = false;

    for (let i = 2; i < CIN; i++) {
        if (CIN % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        return "Agent Approved: Identity pattern is untraceable.";
    } else {
        return "Rejected: Identity pattern shows external links.";
    }
}

const CIN = 91;
console.log(validateIdentity(CIN));


// =====================
// Q2
// =====================

function checkSecurityLevel(temporalCode) {
    if (temporalCode >= 10) {
        return "Security Level: Omega";
    } else {
        return "Security Level: Sigma";
    }
}

const temporalCode = 20240628;
console.log(checkSecurityLevel(temporalCode));


// =====================
// Q3
// =====================

function analyzeFluxEvents(transmission) {
    let count = 0;

    for (let i = 0; i < transmission.length; i++) {
        let char = transmission[i];

        if ((char >= 'a' && char <= 'z') ||
            (char >= 'A' && char <= 'Z') ||
            (char >= '0' && char <= '9')) {
            count++;
        }
    }

    if (count > 0) {
        return `Detected ${count} high-voltage anomalies in signal stream.`;
    } else {
        return "Stream stable: no dominant flux events recorded.";
    }
}

const transmission = "a7XZtGeo9Bc";
console.log(analyzeFluxEvents(transmission));
