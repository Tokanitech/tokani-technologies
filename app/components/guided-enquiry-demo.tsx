"use client";
import { useReducer, useRef } from "react";
import { demoReducer, initialDemo, examples, sampleContact, stages, type DemoAction } from "../lib/guided-enquiry-demo";
import styles from "./guided-enquiry-demo.module.css";
export default function GuidedEnquiryDemo() {
  const [state, dispatch] = useReducer(demoReducer, initialDemo);
  const heading = useRef<HTMLHeadingElement>(null);
  const example = examples[state.selection];
  function move(action: DemoAction) {
    dispatch(action);
    heading.current?.focus();
  }
  const summary = [["Service", example.title], ...example.details, ...sampleContact];
  return (
    <div className={styles.demo} aria-label="Guided enquiry demonstration" data-testid="guided-demo">
      <p className="eyebrow">Interactive example · Fictional information only</p>
      <ol className={styles.progress} aria-label="Demonstration progress">
        {stages.map((name,index)=><li key={name} aria-current={index===state.stage?"step":undefined} data-active={index===state.stage}><span>{index+1}</span>{name}</li>)}
      </ol>
      <h3 ref={heading} tabIndex={-1} aria-live="polite">{["Choose a service","Plan your request","Connect with the business","Review your request","See the two communications"][state.stage]}</h3>
      {state.stage===0 ? <><p>Choose an example. The questions change to fit the service.</p><div className={styles.options} role="group" aria-label="Choose a sample service">{examples.map((item,index)=><button type="button" key={item.title} aria-pressed={index===state.selection} onClick={()=>dispatch({type:"select",index})}>{item.title}</button>)}</div><p>{example.context}</p></> :
      state.stage===1 ? <><p>{example.context}</p><p>Here are sample answers to the questions this business might ask.</p><dl className={styles.details}>{example.details.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></> :
      state.stage===2 ? <><p>The real enquiry would collect the customer’s contact details. This demo uses fixed examples.</p><dl className={styles.details}>{sampleContact.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></> :
      state.stage===3 ? <><p>Review the information before sending. Use Back to change the sample service.</p><dl className={styles.details}>{summary.map(([label,value],i)=><div key={i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p>This is a request for follow-up, not a confirmed booking or quotation.</p></> :
      <><p role="status">Demonstration complete. No enquiry or email was sent.</p><div className={styles.messages}><article><p className="eyebrow">Business notification · Sample</p><h4>New enquiry: {example.title}</h4><dl className={styles.details}>{summary.map(([label,value],i)=><div key={i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p>The team can review the request and reply directly.</p></article><article><p className="eyebrow">Customer acknowledgement · Sample</p><h4>Thank you, Sample.</h4><p>We have received your request for {example.title.toLowerCase()}. Our team will review the details and contact you.</p><dl className={styles.details}>{summary.map(([label,value],i)=><div key={i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p>Reply if you need to make a correction. Arrangements and pricing are subject to confirmation.</p></article></div></>}
      <div className={styles.actions}>
        {state.stage>0 && state.stage<4 && <button className={styles.secondary} type="button" onClick={()=>move({type:"back"})}>Back</button>}
        {state.stage<4 ? <button className="button" type="button" onClick={()=>move({type:"next"})}>{state.stage===3?"Show sample emails":"Continue"}</button> : <button className="button" type="button" onClick={()=>move({type:"reset"})}>Restart demonstration</button>}
      </div>
      <p className={styles.note}>This is a local, fictional demonstration. It does not submit an enquiry, send email, ask for personal details or save demo answers. Normal website analytics may apply.</p>
    </div>
  );
}
