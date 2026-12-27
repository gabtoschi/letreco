import Overlay from "./Overlay";
import IconInfo from "../icons/IconInfo";
import Button from "./Button";
import IconInstagram from "../icons/IconInstagram";
import { INSTAGRAM_URL } from "../utils";
import '../styles/AboutScreen.css';
import { useContext } from "react";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";

function AboutScreen() {
  const {isDarkModeActive} = useContext(GlobalSettingsContext)[0];

  return (
    <Overlay title="Sobre o jogo" icon={<IconInfo />} content={<div className="about-screen">
      <p>O <b>Letreco</b> é uma versão não-oficial em língua portuguesa do <a target="_blank" rel="noreferrer" href="https://www.nytimes.com/games/wordle">Wordle</a>, jogo viral que hoje faz parte do The New York Times. O Letreco é <b>100% gratuito</b>, não teve nem terá anúncios e foi feito totalmente por humanos, <b>sem o uso de IA generativa</b>.</p>

      <p>Criado em 2022 pelo game designer e programador <a target="_blank" rel="noreferrer" href="https://gabtoschi.com/pt">Gabriel Toschi</a>, começou apenas como uma brincadeira entre amigos até se tornar um dos jogos diários mais conhecidos do Brasil.</p>

      <Button
        className='mb-2 about-btn'
        icon={<IconInstagram />}
        onClick={() => window.open(INSTAGRAM_URL, '_blank')}
        label={'Siga no Instagram'}
      />

      <h5 className='mt-4'><b>Créditos</b></h5>
      <ul>
        <li><a target="_blank" rel="noreferrer" href="https://gabtoschi.com/pt">Gabriel Toschi</a>: criação e programação</li>
        <li><a target="_blank" rel="noreferrer" href="https://pt-br.libreoffice.org/">LibreOffice / VERO</a>: banco de palavras em português</li>
        <li><a target="_blank" rel="noreferrer" href="https://www.nytimes.com/games/wordle">Wordle</a>: design original de regras</li>
        <li><a target="_blank" rel="noreferrer" href="https://www.behance.net/andrefelipedsgn">André Felipe</a>: marca e identidade visual</li>
        <li><a target="_blank" rel="noreferrer" href="https://laritoschi.github.io/portfolio/">Larissa Toschi</a>: design de experiência e interface (UX/UI)</li>
      </ul>

      <div className="d-flex justify-content-center">
        <img className="human-made" alt='Feito por Humanos' src={`/letreco/humanmade${isDarkModeActive ? '-dark' : ''}.png`} />
      </div>
    </div>} />
  )
}

export default AboutScreen;