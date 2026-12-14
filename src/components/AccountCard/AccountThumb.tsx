import { NoelseMark } from '../../icons/NoelseMark';
import { Pig } from '../../icons/Pig';
import { MoneyBag } from '../../icons/MoneyBag';
import { Tpe } from '../../icons/Tpe';
import { Card } from '../../icons/Card';
import { Bank } from '../../icons/Bank';

export type AccountType = 'main' | 'mainRegistered' | 'project' | 'limited' | 'pos' | 'posVirtual' | 'online' | 'agreg' | 'all';

/** Round account logo shared by AccountCard and PanelAccount (Figma `NoelseThumb` and friends). */
export const AccountThumb = ({ type, pro = false }: { type: AccountType; pro?: boolean }) => {
  const icon = {
    main: <NoelseMark />, mainRegistered: <NoelseMark />, limited: <NoelseMark />,
    project: pro ? <MoneyBag /> : <Pig />,
    pos: <Tpe />, posVirtual: <Tpe />, online: <Card />, agreg: <Bank />, all: <Bank />,
  }[type];
  const noelse = type === 'main' || type === 'mainRegistered' || type === 'limited';
  return (
    <span className="account-thumb" aria-hidden="true">
      {icon}
      {pro && noelse && <span className="account-thumb__pro">Pro</span>}
    </span>
  );
};
