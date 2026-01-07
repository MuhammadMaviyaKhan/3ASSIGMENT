        function checkNumber() {
            let num = parseInt(document.getElementById("number").value);
            let result = document.getElementById("result");

            if (isNaN(num)) {
                result.innerHTML = "❌ Please enter a valid number";
                return;
            }

            // Odd or Even
            let oddEven = (num % 2 === 0) ? "Even" : "Odd";

            // Prime Check
            let isPrime = true;
            if (num <= 1) {
                isPrime = false;
            } else {
                for (let i = 2; i <= Math.sqrt(num); i++) {
                    if (num % i === 0) {
                        isPrime = false;
                        break;
                    }
                }
            }

            let primeText = isPrime ? "Prime" : "Not Prime";

            result.innerHTML = `
                Number is <span style="color:#4caf50">${oddEven}</span><br>
                Number is <span style="color:#2196f3">${primeText}</span>
            `;
        }