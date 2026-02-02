function initiatePayment(method, amount, ref) {
    return new Promise((resolve) => {
        const modal = document.createElement('div');
        modal.className = 'glass-panel';
        modal.style.position = 'fixed';
        modal.style.top = '50%';
        modal.style.left = '50%';
        modal.style.transform = 'translate(-50%, -50%)';
        modal.style.padding = '2rem';
        modal.style.zIndex = '1000';
        modal.style.textAlign = 'center';
        modal.style.maxWidth = '400px';

        const config = method === 'mpesa'
            ? { color: '#4CAF50', name: 'M-Pesa', icon: '📲' }
            : { color: '#E63946', name: 'Airtel Money', icon: '🔴' };

        modal.innerHTML = `
            <h3 style="color: ${config.color}">${config.icon} ${config.name} Payment</h3>
            <p>Initializing STK Push for KES ${amount}...</p>
            <p style="font-size:0.9rem; color: #aaa;">Ref: ${ref}</p>
            <div style="margin: 1rem 0; width: 100%; height: 4px; background: #333; overflow: hidden; border-radius: 2px;">
                <div style="width: 100%; height: 100%; background: ${config.color}; animation: loading 2s infinite translateX(-100%);"></div>
            </div>
            <style>@keyframes loading { 100% { transform: translateX(100%); } }</style>
        `;

        document.body.appendChild(modal);

        // Overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.background = 'rgba(0,0,0,0.8)';
        overlay.style.zIndex = '999';
        document.body.appendChild(overlay);

        setTimeout(() => {
            modal.innerHTML = `
                <h3 style="color: ${config.color}">Payment Successful!</h3>
                <p>Transaction confirmed.</p>
                <button class="btn btn-secondary" onclick="this.closest('div').remove(); document.querySelector('.overlay-remove-hook').remove();">Close</button>
            `;
            overlay.classList.add('overlay-remove-hook');

            setTimeout(() => {
                modal.remove();
                overlay.remove();
                resolve(true);
            }, 1000);

        }, 3000);
    });
}
