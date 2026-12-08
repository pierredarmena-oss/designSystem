import { useState } from 'react';
import { Button } from '../../components/Button/Button';
import { TextField } from '../../components/TextField/TextField';
import { ArrowLeft, Backspace, FlagFR, Headset, NoelseLogo, StatusBarArt } from './parts/icons';
import phoneHome from './assets/phone-home.png';
import '../../tokens.css';
import './SignIn.css';

/* ------------------------------------------------------------------ */
/* Petites pièces propres à ce parcours (pas encore dans le design system) */
/* ------------------------------------------------------------------ */

const StatusBar = () => (
  <div className="si-statusbar" aria-hidden="true"><StatusBarArt /></div>
);

const HomeBar = () => <div className="si-homebar" aria-hidden="true" />;

/** Onglets Particulier / Professionnel (Figma : TabBlue). */
const AccountTabs = ({ value, onChange }: { value: 'particular' | 'pro'; onChange: (v: 'particular' | 'pro') => void }) => (
  <div className="si-tabs" role="group" aria-label="Type de compte">
    <button type="button" className="si-tab" aria-pressed={value === 'particular'} onClick={() => onChange('particular')}>Particulier</button>
    <button type="button" className="si-tab" aria-pressed={value === 'pro'} onClick={() => onChange('pro')}>Professionnel</button>
  </div>
);

/** Points de pagination du carrousel (Figma : slider). */
const PageDots = ({ count, active }: { count: number; active: number }) => (
  <div className="si-dots" aria-label={`Page ${active + 1} sur ${count}`} role="img">
    {Array.from({ length: count }, (_, i) => <span key={i} aria-current={i === active} />)}
  </div>
);

const KEYS: [string, string][] = [
  ['1', '​'], ['2', 'A B C'], ['3', 'D E F'],
  ['4', 'G H I'], ['5', 'J K L'], ['6', 'M N O'],
  ['7', 'P Q R S'], ['8', 'T U V'], ['9', 'W X Y Z'],
];

/** Clavier numérique iOS (maquette). Les touches gardent le focus dans le champ. */
const NumericKeyboard = ({ suggestion, onDigit, onDelete, onSuggestion }: {
  suggestion: string;
  onDigit: (d: string) => void;
  onDelete: () => void;
  onSuggestion: () => void;
}) => {
  // Empêche le clic sur une touche de faire perdre le focus au champ (comme un vrai clavier).
  const keep = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className="si-keyboard">
      <button type="button" className="si-suggestion" onMouseDown={keep} onClick={onSuggestion}>{suggestion}</button>
      <div className="si-keys">
        {KEYS.map(([n, letters]) => (
          <button key={n} type="button" className="si-key" aria-label={n} onMouseDown={keep} onClick={() => onDigit(n)}>
            <span className="si-key-number">{n}</span>
            <span className="si-key-letters" aria-hidden="true">{letters}</span>
          </button>
        ))}
        <span />
        <button type="button" className="si-key si-key--zero" aria-label="0" onMouseDown={keep} onClick={() => onDigit('0')}>
          <span className="si-key-number">0</span>
        </button>
        <button type="button" className="si-key si-key--plain" aria-label="Effacer" onMouseDown={keep} onClick={onDelete}>
          <Backspace />
        </button>
      </div>
      <div className="si-keyboard-home" aria-hidden="true" />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Écran 1 : Onboarding                                                */
/* ------------------------------------------------------------------ */

export interface OnboardingScreenProps {
  /** Bouton « Connexion » : ouvre l'écran de saisie du téléphone. */
  onLogin?: () => void;
  /** Bouton « Inscription » (hors de ce parcours). */
  onSignUp?: () => void;
}

export const OnboardingScreen = ({ onLogin, onSignUp }: OnboardingScreenProps) => {
  const [account, setAccount] = useState<'particular' | 'pro'>('particular');
  return (
    <div className="si-phone">
      <StatusBar />
      <div className="si-onb-top">
        <NoelseLogo />
        <AccountTabs value={account} onChange={setAccount} />
      </div>
      <div className="si-onb-image">
        <img src={phoneHome} alt="Aperçu de l'application Noelse : compte principal à 2 250 €" width={360} height={360} />
        <div className="si-onb-message">
          <h1><span className="si-brand">1 compte + RIB : </span>payez bien moins cher que votre banque traditionnelle</h1>
          <p><b>18 €/mois = </b>moyenne des frais bancaires en France (source <a href="https://www.panorabanques.com">Panorabanques.com</a>)</p>
        </div>
      </div>
      <PageDots count={6} active={0} />
      <div className="si-onb-bottom">
        <div className="si-onb-buttons">
          <div><Button label="Connexion" style="secondary" fullWidth onClick={onLogin} /></div>
          <div><Button label="Inscription" fullWidth onClick={onSignUp} /></div>
        </div>
        <HomeBar />
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Écrans 2 et 3 : saisie du numéro de téléphone                       */
/* ------------------------------------------------------------------ */

/** 0613880165 -> "06 13 88 01 65" */
const formatPhone = (digits: string) => digits.replace(/(\d{2})(?=\d)/g, '$1 ');
const SUGGESTION = '0613880165';

export interface PhoneScreenProps {
  /** Numéro déjà saisi (chiffres seulement). Vide = écran 2 de Figma, 10 chiffres = écran 3. */
  defaultPhone?: string;
  /** Met le curseur dans le champ à l'ouverture (comme dans Figma). */
  autoFocus?: boolean;
  onBack?: () => void;
  onSupport?: () => void;
  onFaq?: () => void;
  /** « Se connecter », appelé avec le numéro (10 chiffres). */
  onSubmit?: (phone: string) => void;
}

export const PhoneScreen = ({ defaultPhone = '', autoFocus = true, onBack, onSupport, onFaq, onSubmit }: PhoneScreenProps) => {
  const [phone, setPhone] = useState(defaultPhone.replace(/\D/g, '').slice(0, 10));
  const valid = /^0\d{9}$/.test(phone);
  const update = (value: string) => setPhone(value.replace(/\D/g, '').slice(0, 10));

  return (
    <div className="si-phone">
      <div className="si-header">
        <StatusBar />
        <div className="si-header-bar">
          <button type="button" className="si-icon-btn" aria-label="Retour" onClick={onBack}><ArrowLeft /></button>
          <button type="button" className="si-icon-btn si-icon-btn--interactive" aria-label="Service client" onClick={onSupport}><Headset /></button>
        </div>
        <h1 className="si-title">Saisissez votre <span className="si-brand">numéro de téléphone</span></h1>
      </div>
      <div className="si-timeline" aria-hidden="true" />
      <div className="si-content">
        <div className="si-phonefield">
          <button type="button" className="si-country" aria-label="Pays : France (+33)"><FlagFR /></button>
          <TextField
            label="Téléphone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            autoFocus={autoFocus}
            value={formatPhone(phone)}
            onChange={(e) => update(e.target.value)}
          />
        </div>
      </div>
      <div className="si-actions">
        <Button label="Se connecter" fullWidth disabled={!valid} onClick={() => onSubmit?.(phone)} />
        <div className="si-actions-links">
          <div><Button label="Service client" style="text" onClick={onSupport} /></div>
          <div><Button label="FAQ" style="text" onClick={onFaq} /></div>
        </div>
      </div>
      <NumericKeyboard
        suggestion={formatPhone(SUGGESTION)}
        onDigit={(d) => update(phone + d)}
        onDelete={() => update(phone.slice(0, -1))}
        onSuggestion={() => update(SUGGESTION)}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Le parcours complet, navigable                                       */
/* ------------------------------------------------------------------ */

export interface SignInFlowProps {
  onSubmit?: (phone: string) => void;
  onSignUp?: () => void;
  onSupport?: () => void;
  onFaq?: () => void;
}

export const SignInFlow = ({ onSubmit, onSignUp, onSupport, onFaq }: SignInFlowProps) => {
  const [step, setStep] = useState<'onboarding' | 'phone'>('onboarding');
  return step === 'onboarding'
    ? <OnboardingScreen onLogin={() => setStep('phone')} onSignUp={onSignUp} />
    : <PhoneScreen onBack={() => setStep('onboarding')} onSubmit={onSubmit} onSupport={onSupport} onFaq={onFaq} />;
};
