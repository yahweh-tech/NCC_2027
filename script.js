function sendMail(){
    let parms = {
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,
        subject : document.getElementById("subject").value,
        message : document.getElementById("message").value
    }
    emailjs.send("service_ftueotm","template_jjxuwep",parms).then(alert("Email Sent !!"))
}

// Live Countdown Timer to February 10, 2027
document.addEventListener('DOMContentLoaded', function () {
    const targetDate = new Date('February 10, 2027 23:59:59').getTime();

    function update() {
        const currentTime = new Date().getTime();
        const diff = targetDate - currentTime;

        if (diff <= 0) {
            const dEl = document.getElementById('cdDays');
            const hEl = document.getElementById('cdHours');
            const mEl = document.getElementById('cdMins');
            const sEl = document.getElementById('cdSecs');
            if (dEl && hEl && mEl && sEl) {
                dEl.textContent = '00';
                hEl.textContent = '00';
                mEl.textContent = '00';
                sEl.textContent = '00';
            }
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        const dEl = document.getElementById('cdDays');
        const hEl = document.getElementById('cdHours');
        const mEl = document.getElementById('cdMins');
        const sEl = document.getElementById('cdSecs');

        if (dEl && hEl && mEl && sEl) {
            dEl.textContent = String(days).padStart(2, '0');
            hEl.textContent = String(hours).padStart(2, '0');
            mEl.textContent = String(mins).padStart(2, '0');
            sEl.textContent = String(secs).padStart(2, '0');
        }
    }

    setInterval(update, 1000);
    update();
});

/* Scroll Progress Bar */
window.addEventListener('scroll', function() {
  var progressBar = document.getElementById('ncc-scroll-progress');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'ncc-scroll-progress';
    document.body.prepend(progressBar);
  }
  var winScroll = document.documentElement.scrollTop || document.body.scrollTop;
  var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  var scrolled = (winScroll / height) * 100;
  progressBar.style.width = scrolled + '%';
});

/* Reliable FAQ Accordion Toggle */
window.addEventListener('load', function () {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
        const newItem = item.cloneNode(true);
        item.parentNode.replaceChild(newItem, item);
        
        newItem.addEventListener('click', function (e) {
            e.stopPropagation();
            this.classList.toggle('faq-active');
        });
    });
});
