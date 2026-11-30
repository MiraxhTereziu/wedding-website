function copyIBAN() {
  const ibanText = document.getElementById('iban-text').innerText.trim();
  navigator.clipboard.writeText(ibanText).then(() => {
    const feedback = document.getElementById('copy-feedback');
    const copyText = document.getElementById('copy-text');

    copyText.innerText = 'Copiato!';
    feedback.classList.remove('opacity-0');

    setTimeout(() => {
      copyText.innerText = 'Copia Iban';
      feedback.classList.add('opacity-0');
    }, 2500);
  }).catch(() => {
    alert('IBAN: ' + ibanText);
  });
}

function filterAccommodations(category) {
  const cards = document.querySelectorAll('.hotel-card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => {
    btn.classList.remove('bg-[#445332]', 'text-white', 'border-[#445332]');
    btn.classList.add('bg-transparent', 'text-[#445332]', 'border-[#445332]/30');
  });

  const activeBtn = document.getElementById('btn-' + category);
  if (activeBtn) {
    activeBtn.classList.remove('bg-transparent', 'text-[#445332]', 'border-[#445332]/30');
    activeBtn.classList.add('bg-[#445332]', 'text-white', 'border-[#445332]');
  }

  cards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}
