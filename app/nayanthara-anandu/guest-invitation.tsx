"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./invitation.module.css";

type Attendance = "attending" | "declined" | "maybe";
type Form = { guestName: string; phone: string; attendance: Attendance; adults: number; children: number; message: string };
const initial: Form = { guestName: "", phone: "", attendance: "attending", adults: 1, children: 0, message: "" };
const inviteUrl = "https://occazn.com/nayanthara-anandu";

export function GuestInvitation() {
  const [form, setForm] = useState<Form>(initial);
  const [opened, setOpened] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const [state, setState] = useState<"idle" | "saved">("idle");
  const [hasResponse, setHasResponse] = useState(false);
  useEffect(() => { if (opened) heading.current?.focus({ preventScroll: true }); }, [opened]);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasResponse(true); setState("saved");
  }
  const calendar = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Nayanthara & Anandu — Wedding (demonstration)") + "&dates=20270214/20270215&details=" + encodeURIComponent("Sample details: Muhurtham at 11:30 AM; reception at 6:00 PM onwards.") + "&location=" + encodeURIComponent("Kerala, India (fictional demonstration)");
  return <main className={styles.page}>
    {!opened && <section className={styles.cover} aria-label="Open the wedding invitation"><div className={styles.coverImage}/><div className={styles.coverCard}><span className={styles.coverOrnament} aria-hidden="true">✦</span><p>With the blessings of our families</p><h2>Nayanthara <i>&amp;</i> Anandu</h2><div className={styles.coverRule}/><p>Request the pleasure of your company</p><button type="button" onClick={() => setOpened(true)}>Open invitation <span aria-hidden="true">→</span></button><small>A fictional wedding invitation</small></div></section>}
    <div hidden={!opened}>
    <section className={styles.hero} aria-labelledby="couple"><img src="/invitations/nayanthara-anandu/couple.webp" alt="Illustrated fictional couple in Kerala wedding attire" /><div className={styles.heroShade}/><div className={styles.heroCopy}><p> A sacred beginning </p><h1 ref={heading} tabIndex={-1} id="couple">Nayanthara <i>&amp;</i> Anandu</h1><p>Sunday · 14 February 2027</p><a href="#celebration">Explore the invitation <span aria-hidden="true">↓</span></a></div></section>
    <div className={styles.demo}>Fictional demonstration · Details and venue are sample information</div>
    <section className={styles.blessing} aria-labelledby="blessing-title"><img src="/invitations/nayanthara-anandu/blessings.webp" alt="A traditional artistic representation of Lord Ganesha with flowers and brass lamps" loading="lazy"/><div><p className={styles.kicker}>Om Shree Ganeshaya Namah</p><h2 id="blessing-title">With divine blessings</h2><p>Two families come together to celebrate a new beginning. We would be delighted to share this joyful day with you.</p><span aria-hidden="true">✦</span></div></section>
    <section id="celebration" className={styles.details}><p className={styles.kicker}>Together with their families</p><h2>With love, we invite you</h2><p>Join us for a celebration of love, family and a beautiful new beginning.</p><div className={styles.rule}>✦</div><div className={styles.events}><div><span>The wedding</span><strong>Sunday, 14 February 2027</strong><p>Muhurtham · 11:30 AM</p></div><div><span>The reception</span><strong>Sunday, 14 February 2027</strong><p>6:00 PM onwards</p></div></div><div className={styles.venue}><span>Celebrating in</span><h3>Kerala, India</h3><p>Venue to be confirmed · fictional demonstration</p><div className={styles.links}><a href="https://maps.google.com/?q=Kerala%2C+India" target="_blank" rel="noopener noreferrer">Explore Kerala on Maps ↗</a><a href={calendar} target="_blank" rel="noopener noreferrer">Add to calendar ↗</a></div></div></section>
    <section id="rsvp" className={styles.response}><div className={styles.intro}><p className={styles.kicker}>A note from you</p><h2>Will you join us?</h2><p>See how guests could respond to your invitation.</p></div><form className={styles.form} onSubmit={submit}><p className={styles.demoNotice}>Demo only · Responses are not sent or saved. Please use fictional details.</p><label>Guest name<input required maxLength={100} autoComplete="off" value={form.guestName} onChange={e => setForm({ ...form, guestName: e.target.value })}/></label><label>Mobile number<input required type="tel" autoComplete="off" maxLength={25} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}/></label><fieldset><legend>Your response</legend><div className={styles.options}>{([["attending", "Joyfully attending"], ["declined", "Unable to attend"], ["maybe", "Not sure yet"]] as const).map(([value, label]) => <label key={value}><input type="radio" name="attendance" checked={form.attendance === value} onChange={() => setForm({...form, attendance: value})}/><span>{label}</span></label>)}</div></fieldset>{form.attendance === "attending" && <div className={styles.counts}><label>Adults<input type="number" min={1} max={20} required value={form.adults} onChange={e => setForm({...form, adults: Number(e.target.value)})}/></label><label>Children<input type="number" min={0} max={20} required value={form.children} onChange={e => setForm({...form, children: Number(e.target.value)})}/></label></div>}<label>Wishes for the couple <small>optional</small><textarea maxLength={500} rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})}/></label><button type="submit">{hasResponse ? "Try another response" : "Preview response"}</button>{state === "saved" && <p className={styles.success} role="status">Thank you! This is a preview; no response was sent or saved.</p>}</form><p className={styles.dashboardLink}><a href="/demo/rsvp-dashboard">Explore the sample organizer dashboard ↗</a></p></section>
    <footer className={styles.footer}><p>Two hearts. One sacred beginning.</p><a href={`https://wa.me/?text=${encodeURIComponent(`You're invited to Nayanthara & Anandu's celebration: ${inviteUrl}`)}`} target="_blank" rel="noopener noreferrer">Share invitation on WhatsApp ↗</a><p className={styles.tiny}>A fictional Occazn demonstration</p></footer>
    </div>
  </main>;
}
