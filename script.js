async function buscarTempo() {
  //1.Pergar nome da cidade que o usuário digitou
  const nomeCidade = document.getElementById("cidade").value;
  //2.Sua chave que você pegou no site (cole a sua entre as sapas)
  const chave = "b0f648f0c84434085a83b9889df1ed68";
  //3.O endereço da "cozinha"(API)onde vamos pedir os dados
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${chave}&units=metric&lang=pt_br`;
  try {
    //4.Ir buscar os dados (o 'await' diz para o JS esperar a resposta da internet)
    const resposta = await fetch(url);
    const dados = await resposta.json();
    //5.Mostrar os dados na tela
    if (dados.cod === 200) {
      document.getElementById("resultado").innerHTML =
        "Município: " +
        dados.name +
        "<br>" +
        "Temperatura: " +
        dados.main.temp +
        "°C<br>" +
        "Céu: " +
        dados.weather[0].description +
        "<br>" +
        "Umidade do ar: " +
        dados.main.humidity +
        "%";
    } else {
      document.getElementById("resultado").innerHTML =
        "Essa cidade não existe.";
    }
  } catch (error) {
    document.getElementById("resultado").innerHTML =
      "Algo deu errado!Problemas no servirdor,favor contactar o suporte.";
  }
}
