import Overlay from "./Overlay";
import IconLightbulb from "../icons/IconLightbulb";
import '../styles/NewsScreen.css';

function NewsScreen() {
  return (
    <Overlay title="Novidades" icon={<IconLightbulb />} content={<>
      <h5><b>Nova versão do jogo e 5 anos de Letreco</b></h5>
      <span className="news-date">07 de janeiro de 2027</span>

      <p className="mt-3">
        O Letreco fez 5 anos de idade! 07 de janeiro de 2022 foi a primeira palavra da história do jogo e agora, em 2027, temos um novo marco alcançado. <b>Boas-vindas ao novo Letreco!</b>
      </p>
      <p>
        Temos uma nova marca e novo visual, além de funcionalidades pedidas pela comunidade por anos. Agora você pode ativar o modo escuro nativo, mudar letras no meio das palavras e importar/exportar seu progresso entre dispositivos.
      </p>
    </>} />
  )
}

export default NewsScreen;