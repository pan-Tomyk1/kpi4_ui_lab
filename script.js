function openTab(tabName) {
      const contents = document.querySelectorAll('.tab-content');
      const tabs = document.querySelectorAll('.tab');
      contents.forEach(c => c.style.display = 'none');
      tabs.forEach(t => t.classList.remove('active'));
      document.getElementById(tabName).style.display = 'block';
      document.querySelector(`[data-tab='${tabName}']`).classList.add('active');
    }