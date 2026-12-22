import { OverlayScreenProps } from "../models";
import Overlay from "./Overlay";
import '../styles/SettingsScreen.css';
import { StatisticsView } from "./StatisticsView";
import Button from "./Button";
import IconBarChart from "../icons/IconBarChart";

export function StatisticsScreen({
  handleCloseScreen,
}: OverlayScreenProps) {

  return <Overlay title="Estatísticas" icon={<IconBarChart />} content={
    <div className="content">
      <StatisticsView />
    </div>
  }/>
};