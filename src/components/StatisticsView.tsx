import { useContext, useEffect, useState } from "react";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";
import { GuessDistributionKeys, Statistics, StatisticsContext } from "../hooks/useStatistics";
import '../styles/StatisticsView.css';
import Icon from "./Icon";
import IconToday from "../icons/IconToday";
import IconTrophy from "../icons/IconTrophy";
import IconReplay from "../icons/IconReplay";
import IconStarReplay from "../icons/IconStarReplay";

export interface StatisticsViewProps {
  externalStats?: Statistics;
  hideDistribution?: boolean;
  hideCountdown?: boolean;
}

const COUNTDOWN_SECOND = 1000;
const DISTRIBUTION_FIXED_WIDTH = 12;
const DISTRIBUTION_VARIABLE_WIDTH = 100 - DISTRIBUTION_FIXED_WIDTH;

const getCountdownString = () => {
  const todayDate = new Date();

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  tomorrowDate.setHours(0, 0, 0, 0);

  const offsetInMs = tomorrowDate.getTime() - todayDate.getTime();

  const offsetInSeconds = Math.floor(offsetInMs / 1000);
  const seconds = (offsetInSeconds % 60).toString().padStart(2, '0');

  const offsetInMinutes = Math.floor(offsetInSeconds / 60);
  const minutes = (offsetInMinutes % 60).toString().padStart(2, '0');

  const offsetInHours = Math.floor(offsetInMinutes / 60);
  const hours = offsetInHours.toString().padStart(2, '0');

  return `${hours}:${minutes}:${seconds}`;
}

export function StatisticsView(props: StatisticsViewProps) {
  const [{isColorblindModeActive}] = useContext(GlobalSettingsContext);

  const globalStats = useContext(StatisticsContext)[0];
  const stats = props.externalStats || globalStats;
  const { distribution, currentStreak, maxStreak } = stats;

  const [countdown, setCountdown] = useState<string>(getCountdownString());

  const distributionKeys = Object.keys(distribution).filter(key => key !== 'X') as GuessDistributionKeys[];
  const distributionValues = Object.values(distribution) as number[];

  const maxDistribution = Math.max(...distributionValues);

  const allGames = distributionValues.reduce((prev, cur) => prev + cur);
  const wonGames = allGames - distribution.X;

  const wonPercentage = allGames !== 0 ? (wonGames / allGames) * 100 : 0;
  const wonPercentageStr =
    Number.isSafeInteger(wonPercentage)
      ? `${wonPercentage}%`
      : `${wonPercentage.toFixed(1).replace('.', ',')}%`

  const getVariableWidth = (distributionValue: number) => {
    return (distributionValue / maxDistribution) * DISTRIBUTION_VARIABLE_WIDTH;
  }

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setCountdown(getCountdownString());
    }, COUNTDOWN_SECOND);

    return () => clearInterval(countdownInterval);
  })

  return (
    <div className="statistics-view">

      <div className="statistics-row">
        <div className="statistics-item">
          <span className="statistics-value"><Icon icon={<IconToday />}/> <h4>{ allGames }</h4></span>
          <span>Letrecos jogados</span>
        </div>

        <div className="statistics-item">
          <span className="statistics-value"><Icon icon={<IconTrophy />}/> <h4>{ wonPercentageStr }</h4></span>
          <span>de vitória no jogo</span>
        </div>
      </div>

      <div className="statistics-row">
        <div className="statistics-item">
          <span className="statistics-value"><Icon icon={<IconReplay />}/> <h4>{ currentStreak }</h4></span>
          <span>sequência atual</span>
        </div>

        <div className="statistics-item">
          <span className="statistics-value"><Icon icon={<IconStarReplay />}/> <h4>{ maxStreak }</h4></span>
          <span>maior sequência</span>
        </div>
      </div>

      {!props.hideDistribution && <div className="w-100 h-100">
        <h5 className="mt-4"><b>Distribuição das tentativas por partida</b></h5>
        <p>Quantas vezes você usou cada quantidade de tentativas para acertar a palavra do dia desde que você começou a jogar o Letreco.</p>

        <div className="graph">
          {
            distributionKeys.map((key) => (
              <div
                key={key}
                className='d-flex'
              >
                <span className="graph-num me-1">{key}</span>
                <div
                  className={
                    'h-100 px-2 graph-bar d-flex justify-content-end'
                    + (isColorblindModeActive ? ' colorblind' : '')
                  }
                  style={{
                    width: `${DISTRIBUTION_FIXED_WIDTH + getVariableWidth(distribution[key])}%`,
                  }}
                >
                  <span>{distribution[key]}</span>
                </div>
              </div>
            ))
          }
        </div>
      </div>}

      {!props.hideCountdown && <div className="d-flex text-center flex-column justify-content-center">
        <span>O próximo Letreco começa em</span>
        <h4>{ countdown }</h4>
      </div>}
    </div>
  );
};