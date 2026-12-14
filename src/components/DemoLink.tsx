import { whatsappNumber } from '../content';

const message = 'Hola, me gustaría solicitar una demo en vivo de SICAFIN para mi entidad.';

export function DemoLink({ className = 'button' }: { className?: string }) {
  return (
    <a className={className} href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}>
      Solicitar demo en vivo <span aria-hidden="true">↗</span>
    </a>
  );
}
