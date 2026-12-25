import Overlay from "./Overlay";
import '../styles/SettingsScreen.css';
import { OverlayScreenProps } from "../models";
import Button from "./Button";
import { useContext, useState } from "react";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";
import { Statistics, StatisticsContext } from "../hooks/useStatistics";
import { decodeExportedStatistics, exportStatistics } from "../utils/backup.util";
import IconSettings from "../icons/IconSettings";
import Switch from "./Switch";
import IconUpload from "../icons/IconUpload";
import Icon from "./Icon";
import IconContentCopy from "../icons/IconContentCopy";
import IconDownload from "../icons/IconDownload";
import IconChevronRight from "../icons/IconChevronRight";
import { StatisticsView } from "./StatisticsView";

function SettingsScreen({
  handleCloseScreen,
}: OverlayScreenProps) {
  const [{
    isColorblindModeActive,
  }, setGlobalSettings] = useContext(GlobalSettingsContext);
  const [statistics, setStatistics] = useContext(StatisticsContext);

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [hasExported, setHasExported] = useState(false);

  const [isImportOpen, setIsImportOpen] = useState(false);
  const [importValue, setImportValue] = useState<string>('');
  const [importDraft, setImportDraft] = useState<Statistics | null>(null);
  const [hasImported, setHasImported] = useState(false);

  const [showError, setShowError] = useState(false);

  const toggleReset = () => {
    setImportValue('');
    setImportDraft(null);
    setHasExported(false);
    setHasImported(false);
    setShowError(false);
  }

  const toggleExport = () => {
    setIsExportOpen(!isExportOpen);
    setIsImportOpen(false);
    toggleReset();
  }

  const toggleImport = () => {
    setIsImportOpen(!isImportOpen);
    setIsExportOpen(false);
    toggleReset();
  }

  const getActiveString = (isActive: boolean): string =>
    (isActive ? 'ligado' : 'desligado');

  const exportData = () => {
    const exportMsg = exportStatistics(statistics);
    console.log(exportMsg);
    navigator.clipboard.writeText(exportMsg);

    setHasExported(true);
    setIsExportOpen(false);

    setTimeout(() => setHasExported(false), 5000);
  }

  const importData = (importMsg: string) => {
    setShowError(false);
    const statistics = decodeExportedStatistics(importMsg);

    if (!statistics) {
      setImportValue('');
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    setImportDraft(statistics);
  }

  const confirmImport = () => {
    if (importDraft) setStatistics(importDraft);
    setHasImported(true);
    setIsImportOpen(false);
    setImportValue('');
    setImportDraft(null);
    setTimeout(() => setHasImported(false), 5000);
  }

  return <Overlay title="Configurações" icon={<IconSettings />} content={
    <div className="content">
      <h5><b>Modos de cor</b></h5>

      <div className="d-flex align-items-center justify-content-between mb-2">
        <span>Modo escuro {getActiveString(isColorblindModeActive)}</span>
        <Switch
          state={isColorblindModeActive}
          onClick={() => {setGlobalSettings({ isColorblindModeActive: !isColorblindModeActive })}}
        />
      </div>

      <div className="d-flex align-items-center justify-content-between mb-4">
        <span>Modo daltônico {getActiveString(isColorblindModeActive)}</span>
        <Switch
          state={isColorblindModeActive}
          onClick={() => {setGlobalSettings({ isColorblindModeActive: !isColorblindModeActive })}}
        />
      </div>

      <h5><b>Exportar e importar progresso</b></h5>
      <p>Salve seu progresso em uma mensagem para recuperar no futuro ou em outro dispositivo.</p>

      <div className="d-flex align-items-center justify-content-between mt-4 mb-2">
        <span>Exportar progresso</span>
        <div
          onClick={toggleExport}
          className={`backup-toggle ${isExportOpen ? 'on' : ''}`}
        >
          <Icon icon={<IconUpload />} />
        </div>
      </div>

      {isExportOpen && <div className="d-flex justify-content-center">
        <Button
          className="bold-btn"
          label="Copiar informações"
          onClick={exportData}
          icon={<IconContentCopy />}
        />
      </div>}

      <div className="d-flex align-items-center justify-content-between mt-4 mb-2">
        <span>Importar progresso</span>
        <div
          onClick={toggleImport}
          className={`backup-toggle ${isImportOpen ? 'on' : ''}`}
        >
          <Icon icon={<IconDownload />} />
        </div>
      </div>

      {isImportOpen && !importDraft && <div>
        <textarea
          className="w-100 import-input"
          name="importValue"
          placeholder="Cole a cópia de segurança aqui"
          value={importValue}
          onChange={e => setImportValue(e.target.value)}
        />

        <div className="d-flex justify-content-center mt-2">
          <Button
            className="bold-btn"
            label="Importar"
            onClick={() => importData(importValue)}
            icon={<IconChevronRight />}
          />
        </div>
      </div>}

      {!hasImported && importDraft && <div>
        <p className="mt-3 text-center"><b>Deseja importar estes dados?</b></p>

        <StatisticsView
          externalStats={importDraft}
          hideDistribution={true}
          hideCountdown={true}
        />

        <div className="d-flex justify-content-center mt-2">
          <Button
            className="bold-btn"
            label="Sim, importar"
            onClick={confirmImport}
            icon={<IconChevronRight />}
          />
        </div>
      </div>}

      {hasExported && <div className="feedback success">
        <p><b>Conteúdo copiado para a área de transferência</b></p>
        <span>Salve-o em um bloco de notas ou outro local seguro spanra copiar depois</span>
      </div>}

      {hasImported && <div className="feedback success">
        <p><b>Dados importados com sucesso</b></p>
        <span>Seu progresso importado agora está disponível nesse dispositivo</span>
      </div>}

      {showError && <div className="feedback failure">
        <span><b>Algo deu errado, tente novamente</b></span>
      </div>}
    </div>
  } />
}

export default SettingsScreen;