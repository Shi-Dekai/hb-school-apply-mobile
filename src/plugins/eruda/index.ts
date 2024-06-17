import eruda from 'eruda';
import { getURLParams } from 'gupo-utils';

if (getURLParams('debug')) eruda.init();
