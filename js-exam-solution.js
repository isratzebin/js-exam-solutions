function validateIdentity(CIN) {
    let isPrime = true;
    if (CIN <= 1) isPrime = false;
    for (let i = 2; i <= Math.sqrt(CIN); i++) {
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

const CIN = 17; // 17 is Prime ✓
console.log(validateIdentity(CIN))

function analyzeFluxEvents(transmission) {
    let count = 0;
    for (let i = 0; i < transmission.length; i++) {
        let char = transmission[i];
        if (char >= 'A' && char <= 'Z') { // শুধু Uppercase
            count++;
        }
    }
    if (count > 0) {
        return `Detected ${count} high-voltage anomalies in signal stream.`;
    } else {
        return "Stream stable: no dominant flux events recorded.";
    }
}

const transmission = "a7XZtGeo9Bc"; // X, Z, G, B, C = uppercase
console.log(analyzeFluxEvents(transmission));


function checkSecurityLevel(temporalCode) {
    const digits = String(temporalCode).length;
    if (digits >= 8) {
        return "Security Level: Omega";
    } else {
        return "Security Level: Sigma";
    }
}

const temporalCode = 20240628; // 8 digits → Omega
console.log(checkSecurityLevel(temporalCode));

}
}

const transmission = "a7XZtGeo9Bc";
console.log(analyzeFluxEvents(transmission));
