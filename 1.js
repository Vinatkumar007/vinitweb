<script>
  (function() {
    // Contact form WhatsApp prefill
    const form = document.getElementById('whatsappForm');
    if(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('cName').value.trim();
        const phone = document.getElementById('cPhone').value.trim();
        const msg = document.getElementById('cMessage').value.trim();
        
        let waMessage = `Name: ${name || 'Not provided'}, Phone: ${phone || 'Not provided'}, Requirement: ${msg || 'Not specified'}`;
        const encoded = encodeURIComponent(waMessage);
        const waLink = `https://wa.me/919911496658?text=${encoded}`;
        window.open(waLink, '_blank');
      });
    }

    // Smooth scroll for anchor links (optional)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if(href === "#" || href === "") return;
        const target = document.querySelector(href);
        if(target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  })();
</script>