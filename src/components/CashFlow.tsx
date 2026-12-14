import { cashFlow } from '../content';
import { StageIcon } from './StageIcon';

export function CashFlow() {
  return (
    <div className="cash-flow">
      <h2>Una jornada en ventanilla</h2>
      <ol>
        {cashFlow.map(({ title, description, icon }) => (
          <li key={title}>
            <StageIcon name={icon} />
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
