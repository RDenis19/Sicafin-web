import { cashFlow } from '../content';
import { StageIcon } from './StageIcon';

export function CashFlow() {
  return (
    <div className="cash-flow">
      <div className="flow-heading">
        <p className="eyebrow">Recorrido del producto</p>
        <h2>Una jornada en ventanilla</h2>
      </div>
      <ol>
        {cashFlow.map(({ title, description, icon }, index) => (
          <li key={title}>
            <span className="icon-tile"><StageIcon name={icon} /></span>
            <div><h3>{title}</h3><p>{description}</p></div>
            <span className="flow-number" aria-hidden="true">0{index + 1}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
