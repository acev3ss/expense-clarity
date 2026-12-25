import { startApp } from './app';
import './styles.css';

startApp(
  document.querySelector('main')!,
  document.querySelector<HTMLInputElement>('#month')!,
  document.querySelector<HTMLElement>('#error')!,
);
