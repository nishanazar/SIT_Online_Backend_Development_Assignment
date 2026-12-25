async function checkout(type) {
    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ type })
        });

        const data = await response.json();

        if (data.url) {
            window.location.href = data.url;
        } else {
            alert(data.error);
        }

    } catch (error) {
        alert('Something went wrong');
    }
}

const params = new URLSearchParams(window.location.search);
const sessionId = params.get('session_id');
const statusBox = document.getElementById('status');

if (params.get('cancelled')) {
    statusBox.innerHTML = '❌ Payment Cancelled';
}

if (sessionId) {
    fetch('/api/session/' + sessionId)
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                statusBox.textContent = data.error;
                return;
            }

            statusBox.innerHTML = `
                <strong>Payment Status:</strong> ${data.paymentStatus}<br>
                <strong>Amount:</strong> $${data.amount}<br>
                <strong>Currency:</strong> ${data.currency}<br>
                <strong>Session ID:</strong> ${data.sessionId}<br>
                <strong>Subscription ID:</strong> ${data.subscriptionId || 'N/A'}<br>
                <strong>Subscription Status:</strong> ${data.subscriptionStatus || 'N/A'}
            `;
        });
}