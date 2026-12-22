import GuessLetterView from "./GuessLetterView";
import Overlay from "./Overlay";
import '../styles/HowToPlayScreen.css';
import Button from "./Button";
import { getRandomInt } from "../utils";
import { GuessLetterState, OverlayScreenProps } from "../models";
import { useContext } from "react";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";
import IconQuestionMark from "../icons/IconQuestionMark";
import Icon from "./Icon";
import IconStarSix from "../icons/IconStarSix";
import IconNoAccents from "../icons/IconNoAccents";
import IconChangeCircle from "../icons/IconChangeCircle";

function GuessExample(props: {word: string, exampleState: GuessLetterState}) {
  const randomExample = getRandomInt(0, 5);

  return <div className="d-flex">
    {
      props.word.split('').map((letter, index) => (
        <GuessLetterView
          key={letter + '-' + props.exampleState + index.toString()}
          letter={letter}
          state={index === randomExample ? props.exampleState : 'disabled'}
          marginRight={index !== 4}
        ></GuessLetterView>
      ))
    }
  </div>
}

function HowToPlayScreen(props: OverlayScreenProps) {
  const [{isColorblindModeActive: colorblind}] = useContext(GlobalSettingsContext);

  return (
    <Overlay title="Como jogar" icon={<IconQuestionMark />} content={
      <div className="content">
        <p>Todos os dias, uma nova palavra aparecerá no Letreco para você adivinhar.</p>

        <div className="icon-list">
          <Icon size={28} icon={<IconStarSix />} />
          <p>Você terá <b>6 tentativas</b>. Cada uma delas deve ser uma palavra que exista.</p>
        </div>

        <div className="icon-list">
          <Icon size={28} icon={<IconNoAccents />} />
          <p>Acentos e cedilha são ignorados, tanto nas tentativas, quanto na resposta.</p>
        </div>

        <div className="icon-list">
          <Icon size={28} icon={<IconChangeCircle />} />
          <p>Após chutar, as letras mudarão para indicar o quão perto você está da resposta.</p>
        </div>

        <br />

        <h5><b>O que cada cor significa?</b></h5><br />

        <p className="text-center">Se uma letra ficar {colorblind ? 'redonda' : 'verde'}, ela está presente na palavra e na posição correta.</p>
        <div className="d-flex justify-content-center align-items-center mb-4">
          <GuessExample word='CERTO' exampleState='right' />
        </div>

        <p className="text-center">Se uma letra ficar {colorblind ? 'pontilhada' : 'amarela'}, ela está presente na palavra, mas na posição errada.</p>
        <div className="d-flex justify-content-center align-items-center mb-4">
          <GuessExample word='QUASE' exampleState='displaced' />
        </div>

        <p className="text-center">Se uma letra ficar {colorblind ? 'desta cor' : 'vermelha'}, ela NÃO está na palavra.</p>
        <div className="d-flex justify-content-center align-items-center mb-4">
          <GuessExample word='FALHA' exampleState='wrong' />
        </div>
      </div>
    } />
  )
}

export default HowToPlayScreen;