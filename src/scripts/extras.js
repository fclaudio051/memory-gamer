
  let time = 60; 
  const timerEl = document.getElementById("timer");

  function startCountdown() {
    const interval = setInterval(() => {
      time--; 
      timerEl.textContent = `Tempo: ${time}`;

      if (time <= 0) {
        clearInterval(interval);
        alert("⏰ O tempo acabou!");
      }
    }, 1000);
  }


  startCountdown();
