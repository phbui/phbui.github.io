// The register of looks, in the order of the button. The first one is the default. A new look is one subclass of Style and one line here.
import { SodiumPrint } from './sodium.js';
import { ChalkNoon } from './chalk.js';
import { WalnutSurvey } from './walnut.js';
import { WhiteCard } from './white.js';

export const STYLES = [ChalkNoon, SodiumPrint, WalnutSurvey, WhiteCard];
export const styleClass = id => STYLES.find(S => S.id === id) ?? STYLES[0];
