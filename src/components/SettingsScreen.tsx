import Overlay from "./Overlay";
import '../styles/SettingsScreen.css';
import { OverlayScreenProps } from "../models";
import Button from "./Button";
import { useContext, useState } from "react";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";
import { Statistics, StatisticsContext } from "../hooks/useStatistics";
import { decodeExportedStatistics, exportStatistics } from "../utils/backup.util";

function SettingsScreen({
  handleCloseScreen,
}: OverlayScreenProps) {
  const [{
    isColorblindModeActive,
  }, setGlobalSettings] = useContext(GlobalSettingsContext);
  const [statistics, setStatistics] = useContext(StatisticsContext);

  const [hasExported, setHasExported] = useState(false);
  const [hasImported, setHasImported] = useState(false);
  const [importValue, setImportValue] = useState<string>('');
  const [importDraft, setImportDraft] = useState<Statistics | null>(null);

  const getActiveString = (isActive: boolean): string =>
    (isActive ? 'ATIVADO' : 'DESATIVADO');
  const getActiveButtonLabel = (isActive: boolean): string =>
    (isActive ? 'DESATIVAR' : 'ATIVAR');
  const getExportLabel = (): string =>
    (hasExported ? 'Copiado para a área de transferência.' : 'Clique aqui para EXPORTAR seus dados.');

  const getWins = (statistics: Statistics) => {
    const d = statistics.distribution;
    return d['1'] + d['2'] + d['3'] + d['4'] + d['5'] + d['6'];
  }

  const exportData = () => {
    const exportMsg = exportStatistics(statistics);
    console.log(exportMsg);
    navigator.clipboard.writeText(exportMsg);
    setHasExported(true);
  }

  const importData = (importMsg: string) => {
    const statistics = decodeExportedStatistics(importMsg);

    if (!statistics) {
      setImportValue('Erro ao importar dados.');
      return;
    }

    setImportDraft(statistics);
  }

  const cancelImport = () => {
    setImportValue('');
    setImportDraft(null);
  }

  const confirmImport = () => {
    if (importDraft) setStatistics(importDraft);
    setHasImported(true);
  }

  return <Overlay content={
    <div className="content text-center">
      <h3>Modo daltônico</h3>
      <p>Altera as cores das dicas. O modo está <b>{getActiveString(isColorblindModeActive)}</b>.</p>
      <Button
        label={getActiveButtonLabel(isColorblindModeActive)}
        onClick={() => {setGlobalSettings({ isColorblindModeActive: !isColorblindModeActive })}}
      />

      <hr/>

      <h3>Cópia de segurança do Letreco</h3>
      <p>Salve seu progresso em uma mensagem para recuperar no futuro ou em outro dispositivo.</p>

      {!hasImported && !importDraft && <div className="d-flex align-items-center justify-content-around gap-3">
        <div>
          <Button
            label={getExportLabel()}
            onClick={exportData}
          />
        </div>

        <div className="flex-fill">
          <textarea
            className="w-100"
            name="importValue"
            placeholder="Cole aqui sua cópia de segurança..."
            value={importValue}
            onChange={e => setImportValue(e.target.value)}
          />
          <Button
            label="...e clique aqui para IMPORTAR seus dados."
            onClick={() => importData(importValue)}
          />
        </div>
      </div>}

      {!hasImported && importDraft && <div>
        <h5>Deseja importar estes dados?</h5>
        <div className="d-flex align-items-center justify-content-center gap-3">
          <p><b>Sequência atual:</b> {importDraft.currentStreak}</p>
          <p><b>Maior sequência:</b> {importDraft.maxStreak}</p>
          <p><b>Partidas vencidas:</b> {getWins(importDraft)}</p>
        </div>

        <div className="d-flex align-items-center justify-content-center gap-3">
          <Button label="Cancelar" onClick={cancelImport} />
          <Button label="CONFIRMAR" onClick={confirmImport} />
        </div>
      </div>}

      {hasImported && <p>Seus dados foram importados com sucesso!</p>}

      <hr/>

      <div className="d-flex align-items-center justify-content-center">
        <Button
          onClick={handleCloseScreen}
          label='FECHAR'
        />
      </div>
    </div>
  } />
}

export default SettingsScreen;