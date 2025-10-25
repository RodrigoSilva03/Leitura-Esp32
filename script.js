async function atualizarDistancia() {
  try {
    // 🔽 COLOQUE A URL DO SEU ESP32 AQUI
    // Exemplo: http://192.168.0.10/distancia
    const resposta = await fetch("http:// 10.0.0.86"); 
    
    const dados = await resposta.json();
    document.getElementById("distancia").innerText = dados.distancia + " cm";
  } catch (erro) {
    document.getElementById("distancia").innerText = "Erro ao conectar";
  }
}

// Atualiza a cada 1 segundo
setInterval(atualizarDistancia, 1000);
