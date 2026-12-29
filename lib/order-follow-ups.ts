import data from '../course/practice/order-follow-ups.json' with {type:'json'};

/**
 * One brand-new sentence that follows a sentence-building step whose sentence
 * the learner has just been shown. It mixes the lesson's new words with words
 * from earlier units, so the learner shows they can write more than an echo.
 * It lives inside the same lesson step, so saved progress and step counts stay
 * exactly as they were. validation/practice-additions.test.mjs checks that each
 * sentence uses only words learned by that step.
 */
export type OrderFollowUp={stepId:string;text:string;pinyin:string;meaning:string;tokens:string[];acceptedTokenOrders?:string[][]};
export const orderFollowUps=data as OrderFollowUp[];
const byStep=new Map(orderFollowUps.map(entry=>[entry.stepId,entry]));
export function orderFollowUpForStep(stepId:string):OrderFollowUp|undefined{return byStep.get(stepId)}
