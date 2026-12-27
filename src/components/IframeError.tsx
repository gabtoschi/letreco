import '../styles/IframeError.css';

function IframeError() {
  return (
    <div className="iframe">
      <h5><b>Cuidado! Este site é fake!</b></h5>

      <p>Você está acessando um <b>site falso</b> que está tentando usar o Letreco para roubar seus dados pessoais e mostrar anúncios indevidos. Nós, do Letreco oficial, não autorizamos este uso do jogo.</p>

      <p>Acesse o jogo oficial em <a target="_blank" rel="noreferrer" href="https://letr.eco.br">letr.eco.br</a>! Recuse imitações.</p>
    </div>
  );
}

export default IframeError;