import { useId } from "react";

export function Signal() {
  return <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round">
    <path d="M3.3 16a9.6 9.6 0 1 1 17.4 0M6.3 15a6.5 6.5 0 1 1 11.4 0"/>
    <circle cx="12" cy="12" r="2.9" fill="currentColor" stroke="none"/>
    <path d="M12 17v4"/>
  </svg>;
}

type Kind = "complete" | "essential" | "custom";

function Cover({kind}: {kind:Kind}) {
  if(kind==="custom") return <>
    <path stroke="#1f737d" strokeWidth="4" d="M11 15h23"/>
    <g stroke="#306573" strokeWidth="2.4">
      {[22,40,29].map((x,i)=><g key={x}>
        <path d={"M12 "+(33+13*i)+"h38"}/>
        <circle fill="#00b8b2" stroke="#126577" cx={x} cy={33+13*i} r="4.3"/>
      </g>)}
    </g>
  </>;
  return <>
    {kind==="complete"? <g fill="#18777e">
      <rect x="11" y="13" width="22" height="4" rx=".7"/>
      <path d="M13 68v-9h6v9zm10 0V53h6v15zm10 0V47h6v21zm10 0V50h6v18Z"/>
    </g>:<>
      <path stroke="#1e7078" strokeWidth="4" d="M11 15h22"/>
      <g transform="translate(43 59)" fill="none" stroke="#146d76" strokeWidth="2.2">
        <circle r="10.5"/><path d="m-5 0 4 4 7-8" strokeWidth="3"/>
      </g>
    </>}
    <path stroke="#7296a5" strokeWidth="2.5" d="M11 27h38 M11 34h30 M11 41h34"/>
  </>;
}

type Point = [number, number];
const files: Record<Kind, { sheets: Point[]; tabs: Point[] }> = {
  complete:{sheets:[[36,65],[36,60],[36,55],[36,50],[36,45],[36,40]],tabs:[[87,64],[102,51],[116,39]]},
  essential:{sheets:[[36,59],[36,55]],tabs:[[106,66]]},
  custom:{sheets:[[51,57],[35,51],[19,45]],tabs:[[124,67],[105,62],[86,57]]},
};

// Same parallel projection on each sheet. The surrounding button provides the name.
export function DeskArt({kind}: {kind:Kind}) {
  const id="desk"+useId().replace(/[^a-zA-Z0-9]/g, "");
  const paint=(name:string)=>"url(#"+id+name+")";
  const {sheets,tabs}=files[kind];
  return <svg viewBox="0 0 168 104" aria-hidden="true" focusable="false" fill="none" strokeLinejoin="round">
    <defs>
      <linearGradient id={id+"top"} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#f8fbf8"/><stop offset="1" stopColor="#c1d9e3"/>
      </linearGradient>
      <linearGradient id={id+"base"} x2=".82" y2=".6">
        <stop stopColor="#173a52"/><stop offset="1" stopColor="#5792a2"/>
      </linearGradient>
      <linearGradient id={id+"cut"}>
        <stop stopColor="#819eb3"/><stop offset=".46" stopColor="#cbdde1"/>
        <stop offset=".47" stopColor="#598196"/><stop offset="1" stopColor="#84adb8"/>
      </linearGradient>
    </defs>
    <g stroke="#47c8c8" opacity=".34" strokeWidth=".9">
      <ellipse cx="84" cy="61" rx="75" ry="35" strokeDasharray="62 6 94 18 42 13"/>
      <ellipse cx="84" cy="61" rx="64" ry="30"/>
      <path d="M4 61h14M150 61h14"/>
    </g>
    <g fill="#38dfd6"><circle cx="20" cy="61" r="1.9"/><circle cx="148" cy="61" r="1.9"/></g>
    <ellipse cx="84" cy="65" rx="49" ry="18" fill="#020b16" opacity=".66"/>
    {sheets.map(([x,y],i)=>{
      const top = i===sheets.length-1;
      return <g key={y} transform={"translate("+x+" "+y+")"}>
        <path d="M0 0 50-23 95-1 44 24Z" transform="translate(0 3)" fill="#284c62" stroke="#7ea9bb" strokeWidth="1"/>
        <path d="M0 0 44 22 95-2V1L44 25 0 3Z" fill={paint("cut")} stroke="#2b4d60" strokeWidth=".8"/>
        <g transform="matrix(.71 .355 -.63 .295 50 -23)">
          <path d="M0 0H63V80H0Z" fill={paint(top?"top":"base")} stroke="#e5f5f6" strokeWidth="1.5"/>
          <path d="M4 0V80" stroke="#91b5bd" strokeWidth="1.5"/>
          {top && <Cover kind={kind}/>}
        </g>
      </g>;
    })}
    {tabs.map(([x,y],i)=><g key={x} transform={"translate("+x+" "+y+")"}>
      <path d="M0 0 11 -5 16 -2.5 5 3Z" fill={i===1?(kind==="custom"?"#a4dbe3":"#94d7df"):"#3adbd0"} stroke="#bcebe5" strokeWidth=".7"/>
      <path d="M5 3 16 -2.5v3L5 6Z" fill="#087475"/>
    </g>)}
  </svg>;
}
