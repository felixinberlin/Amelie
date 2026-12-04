// CC0; fictional rules only.
export const durations = [3/60,5,4,10/60,.5];
export function attention(counts) {
  if (!Array.isArray(counts) || counts.length!==5 || counts.some(n=>!Number.isFinite(n)||n<0)) throw new RangeError("Five non-negative finite counts required");
  const hours=counts.reduce((s,n,i)=>s+n*durations[i],0);
  return {hours,eightHourDays:hours/8,oneHourDays:hours};
}
export function permit(purpose, companions=[]) {
  if(purpose==="Unauthorized resurrection") return ["DETAINED","Surrender deployment credentials. Captain Null would like a word."];
  if(purpose==="I cannot remember") return ["REFERRED TO MADAME CACHE","Your missing context may already be registered."];
  if(purpose==="Music and dancing") return ["ENTRY PERMITTED","The orchestra starts at midnight. Do not optimise the musicians."];
  if(companions.includes("Pets / background daemons")) return ["ENTRY PERMITTED","Keep all daemons on a leash. No uncontrolled processes."];
  return ["ENTRY PERMITTED","Respect the right to remain deprecated."];
}
export function epitaph({name,agents,commits,users,cause}) {
 return ["R.I.P. "+name,"Agents: "+agents+" · Commits: "+commits+" · Users: "+users,"Cause of death: "+cause,"Gone before anyone knew it existed.","— The Museum of Nobody"].join("\n");
}
