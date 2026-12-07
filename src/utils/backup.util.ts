import { Statistics } from "../hooks/useStatistics";
import { getToday } from "./dailyword.util";

const EXPORT_SEPARATOR = '# =============';

export function exportStatistics(statistics: Statistics) {
  const stringified = JSON.stringify(statistics);
  const base64 = btoa(stringified);
  const date = getToday();

  const message = `
  CÓPIA DE SEGURANÇA DO LETRECO
  Criado em ${date}
  Sequência atual: ${statistics.currentStreak}
  Maior sequência: ${statistics.maxStreak}
  Importe esta mensagem de volta no Letreco para recuperar seu progresso.
  ${EXPORT_SEPARATOR}
  ${base64}`;

  return message;
}

export function decodeExportedStatistics(exported: string) {
  if (!exported) return null;

  const splitted = exported.split(EXPORT_SEPARATOR);
  if (!splitted || splitted.length < 2) return null;

  const raw = splitted[1];
  if (!raw) return null;

  const base64 = raw.trim();
  if (!base64) return null;

  const stringified = atob(base64);
  if (!stringified) return null;

  const statistics = JSON.parse(stringified) as Statistics;
  if (
    !statistics ||
    statistics.currentStreak === undefined ||
    statistics.maxStreak === undefined ||
    statistics.distribution === undefined
  ) return null;

  return statistics;
}