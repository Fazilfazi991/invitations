"use client";

import { useMemo, useState } from "react";
import { Download, Search, ArrowUpRight, Users, Check, X, Clock, Heart, CalendarDays } from "lucide-react";
import styles from "./dashboard.module.css";

type Status = "attending" | "declined" | "maybe";
type Guest = { id: number; name: string; phone: string; status: Status; adults: number; children: number; wish: string; submitted: string };
const guests: Guest[] = [
  {id:1,name:"Anjali Menon",phone:"+91 90000 10001",status:"attending",adults:2,children:1,wish:"Wishing you a lifetime of happiness together!",submitted:"2027-01-22T10:45:00+05:30"},
  {id:2,name:"Arun Nair",phone:"+91 90000 10002",status:"attending",adults:2,children:0,wish:"Can't wait to celebrate with you both.",submitted:"2027-01-21T15:20:00+05:30"},
  {id:3,name:"Meera Krishnan",phone:"+91 90000 10003",status:"maybe",adults:0,children:0,wish:"Sending lots of love!",submitted:"2027-01-20T09:15:00+05:30"},
  {id:4,name:"Rahul Varma",phone:"+91 90000 10004",status:"attending",adults:3,children:2,wish:"Congratulations on your beautiful beginning.",submitted:"2027-01-19T18:10:00+05:30"},
  {id:5,name:"Devika Pillai",phone:"+91 90000 10005",status:"declined",adults:0,children:0,wish:"Sorry to miss it. So happy for you!",submitted:"2027-01-18T12:30:00+05:30"},
  {id:6,name:"Vivek Kumar",phone:"+91 90000 10006",status:"attending",adults:2,children:1,wish:"Looking forward to the celebrations.",submitted:"2027-01-17T14:00:00+05:30"},
  {id:7,name:"Priya Thomas",phone:"+91 90000 10007",status:"maybe",adults:0,children:0,wish:"Warmest wishes to you both.",submitted:"2027-01-16T11:30:00+05:30"},
  {id:8,name:"Kiran Mathew",phone:"+91 90000 10008",status:"attending",adults:1,children:0,wish:"Congratulations!",submitted:"2027-01-15T13:20:00+05:30"},
];
const labels: Record<Status,string> = {attending:"Attending",declined:"Not attending",maybe:"Not sure"};
const dateFormat = new Intl.DateTimeFormat("en-IN", {dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata"});
function csvCell(value: string | number) { let text=String(value); if (/^[\s\t\r\n]*[=+\-@]/.test(text)) text="'"+text; return `"${text.replaceAll('"','""')}"`; }

export function DemoDashboard() {
  const [query,setQuery]=useState(""); const [filter,setFilter]=useState<"all"|Status>("all");
  const attending=guests.filter(g=>g.status==="attending");
  const adults=attending.reduce((sum,g)=>sum+g.adults,0); const children=attending.reduce((sum,g)=>sum+g.children,0);
  const counts={attending:attending.length, declined:guests.filter(g=>g.status==="declined").length, maybe:guests.filter(g=>g.status==="maybe").length};
  const visible=useMemo(()=>guests.filter(g=>(filter==="all" || g.status===filter) && `${g.name} ${g.phone}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())),[filter,query]);
  function download(){const rows=[["Guest","Mobile","Response","Adults","Children","Wishes","Submitted"],...guests.map(g=>[g.name,g.phone,labels[g.status],g.adults,g.children,g.wish,dateFormat.format(new Date(g.submitted))])]; const url=URL.createObjectURL(new Blob(["\ufeff"+rows.map(row=>row.map(csvCell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"})); const a=document.createElement("a");a.href=url;a.download="occazn-fictional-rsvp-demo.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  return <main className={styles.page}>
    <header className={styles.header}><a href="/" className={styles.brand}>occazn<span>.</span></a><div className={styles.headerRight}><span className={styles.demoBadge}>DEMONSTRATION</span><a href="/" className={styles.home}>Explore Occazn <ArrowUpRight size={15}/></a></div></header>
    <div className={styles.demoNotice}><strong>Sample dashboard</strong><span>All names, contact details and responses shown here are fictional. No information is saved.</span></div>
    <div className={styles.container}>
      <div className={styles.intro}><div><p className={styles.eyebrow}>YOUR CELEBRATION · GUEST RESPONSES</p><h1>Nayanthara <em>&amp;</em> Anandu</h1><p className={styles.subtitle}><CalendarDays size={16}/> Sunday, 14 February 2027 <span>·</span> Kerala, India</p></div><button className={styles.export} onClick={download}><Download size={16}/> Export guest list</button></div>
      <section aria-labelledby="overview-heading"><div className={styles.sectionHeader}><div><p className={styles.eyebrow}>AT A GLANCE</p><h2 id="overview-heading">The guest picture</h2></div><span>Sample responses</span></div>
        <div className={styles.metrics}><Metric label="Total responses" value={guests.length} note="Individual replies" icon={<Users size={18}/>} /><Metric label="Attending" value={counts.attending} note="Confirmed replies" icon={<Check size={18}/>} /><Metric label="Not attending" value={counts.declined} note="Declined replies" icon={<X size={18}/>} /><Metric label="Not sure" value={counts.maybe} note="Awaiting a decision" icon={<Clock size={18}/>} /></div>
        <div className={styles.summaryRow}><div className={styles.attendance}><div><p className={styles.eyebrow}>PLANNING FOR</p><h3>{adults+children} <span>expected guests</span></h3><p>From {counts.attending} attending responses</p></div><div className={styles.split}><div><strong>{adults}</strong><span>Adults</span></div><div><strong>{children}</strong><span>Children</span></div></div></div>
          <div className={styles.breakdown}><div className={styles.breakdownHead}><h3>Response breakdown</h3><span>{guests.length} replies</span></div><div className={styles.bar} role="img" aria-label={`${counts.attending} attending, ${counts.declined} not attending, ${counts.maybe} not sure`}><i style={{width:`${counts.attending/guests.length*100}%`}}/><i style={{width:`${counts.declined/guests.length*100}%`}}/><i style={{width:`${counts.maybe/guests.length*100}%`}}/></div><div className={styles.legend}><span><i/> Attending <b>{counts.attending}</b></span><span><i/> Not attending <b>{counts.declined}</b></span><span><i/> Not sure <b>{counts.maybe}</b></span></div></div></div>
      </section>
      <section className={styles.responses} aria-labelledby="responses-heading"><div className={styles.sectionHeader}><div><p className={styles.eyebrow}>YOUR GUEST LIST</p><h2 id="responses-heading">Every reply, in one place</h2></div><span>{visible.length} shown</span></div>
        <div className={styles.toolbar}><div className={styles.filters} role="group" aria-label="Filter responses">{(["all","attending","declined","maybe"] as const).map(item=><button key={item} type="button" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item==="all"?"All replies":labels[item]}</button>)}</div><label className={styles.search}><Search size={16}/><span className="sr-only">Search by guest name or mobile number</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name or number" /></label></div>
        <div className={styles.list}>{visible.length ? visible.map(g=><article className={styles.guest} key={g.id}><div className={styles.identity}><span className={styles.avatar}>{g.name.split(" ").map(n=>n[0]).join("")}</span><div><h3>{g.name}</h3><p>{g.phone}</p></div></div><div className={styles.reply}><span className={styles.status} data-status={g.status}>{labels[g.status]}</span><span>{g.status==="attending"?`${g.adults} adults · ${g.children} children`:"—"}</span></div><p className={styles.wish}><Heart size={14}/>{g.wish}</p><time dateTime={g.submitted}>{dateFormat.format(new Date(g.submitted))}</time></article>) : <div className={styles.empty}>No responses match your search.</div>}</div>
      </section><p className={styles.footnote}>This interactive preview uses fictional data and is separate from real wedding responses.</p>
    </div></main>;
}
function Metric({label,value,note,icon}:{label:string;value:number;note:string;icon:React.ReactNode}) {return <div className={styles.metric}><div className={styles.metricTop}><span>{label}</span>{icon}</div><strong>{value}</strong><small>{note}</small></div>}
